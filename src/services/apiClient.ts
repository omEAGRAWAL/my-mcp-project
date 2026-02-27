import axios, {
    AxiosInstance,
    AxiosResponse,
    InternalAxiosRequestConfig,
    AxiosError,
} from 'axios';

// ── Types ──────────────────────────────────────────────────────────────

export interface ApiError {
    message: string;
    status?: number;
    data?: unknown;
}

// ── Axios Instance ─────────────────────────────────────────────────────

const BASE_URL =
    typeof window !== 'undefined'
        ? (process.env.NEXT_PUBLIC_API_BASE_URL ?? '/api')
        : '/api';

const axiosInstance: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 30_000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// ── Request Interceptor ────────────────────────────────────────────────
// Attaches bearer token from localStorage (if available).

axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('auth_token');
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error: AxiosError) => Promise.reject(error)
);

// ── Response Interceptor ───────────────────────────────────────────────
// 1. Unwraps response.data automatically.
// 2. Handles 401 → clears token and optionally redirects.
// 3. Normalises errors into a consistent ApiError shape.

axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
        const apiError: ApiError = {
            message: 'An unexpected error occurred',
            status: error.response?.status,
            data: error.response?.data,
        };

        if (error.response) {
            const { status, data } = error.response;

            // Normalise message
            apiError.message =
                (data as Record<string, string>)?.message ??
                (data as Record<string, string>)?.error ??
                error.message;

            // 401 — clear stored token
            if (status === 401 && typeof window !== 'undefined') {
                localStorage.removeItem('auth_token');
                // Optional: redirect to login
                // window.location.href = '/login';
            }

            console.error(`[API ${status}]`, apiError.message);
        } else if (error.request) {
            apiError.message = 'Network error — no response received';
            console.error('[API Network]', apiError.message);
        } else {
            apiError.message = error.message;
            console.error('[API]', apiError.message);
        }

        return Promise.reject(apiError);
    }
);

// ── Typed Convenience Methods ──────────────────────────────────────────

const apiClient = {
    get: <T = unknown>(url: string, params?: Record<string, unknown>) =>
        axiosInstance.get<T>(url, { params }).then((r) => r.data),

    post: <T = unknown>(url: string, data?: unknown) =>
        axiosInstance.post<T>(url, data).then((r) => r.data),

    put: <T = unknown>(url: string, data?: unknown) =>
        axiosInstance.put<T>(url, data).then((r) => r.data),

    patch: <T = unknown>(url: string, data?: unknown) =>
        axiosInstance.patch<T>(url, data).then((r) => r.data),

    delete: <T = unknown>(url: string) =>
        axiosInstance.delete<T>(url).then((r) => r.data),

    /** Escape hatch — access the raw Axios instance */
    instance: axiosInstance,
};

export default apiClient;
