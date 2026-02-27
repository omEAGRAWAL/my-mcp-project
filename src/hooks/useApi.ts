'use client';

import { useState, useCallback } from 'react';
import apiClient, { ApiError } from '@/services/apiClient';

type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';

interface UseApiOptions {
    /** HTTP method (default: 'get') */
    method?: HttpMethod;
}

interface UseApiReturn<T> {
    /** Response data (null until a successful call) */
    data: T | null;
    /** Error object (null if no error) */
    error: ApiError | null;
    /** True while the request is in-flight */
    loading: boolean;
    /** Manually trigger the API call */
    execute: (url: string, body?: unknown) => Promise<T | null>;
    /** Reset state back to initial values */
    reset: () => void;
}

/**
 * React hook for calling the API client from components.
 * Manages loading, data, and error state automatically.
 *
 * @example
 * ```tsx
 * const { data: users, loading, error, execute } = useApi<User[]>();
 *
 * // Trigger on button click
 * <AppButton label="Load Users" loading={loading} onClick={() => execute('/users')} />
 *
 * // Or trigger on mount
 * useEffect(() => { execute('/users'); }, [execute]);
 * ```
 */
export function useApi<T = unknown>(
    options: UseApiOptions = {}
): UseApiReturn<T> {
    const { method = 'get' } = options;

    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<ApiError | null>(null);
    const [loading, setLoading] = useState(false);

    const execute = useCallback(
        async (url: string, body?: unknown): Promise<T | null> => {
            setLoading(true);
            setError(null);

            try {
                let result: T;

                switch (method) {
                    case 'post':
                        result = await apiClient.post<T>(url, body);
                        break;
                    case 'put':
                        result = await apiClient.put<T>(url, body);
                        break;
                    case 'patch':
                        result = await apiClient.patch<T>(url, body);
                        break;
                    case 'delete':
                        result = await apiClient.delete<T>(url);
                        break;
                    case 'get':
                    default:
                        result = await apiClient.get<T>(
                            url,
                            body as Record<string, unknown> | undefined
                        );
                        break;
                }

                setData(result);
                return result;
            } catch (err) {
                const apiError = err as ApiError;
                setError(apiError);
                return null;
            } finally {
                setLoading(false);
            }
        },
        [method]
    );

    const reset = useCallback(() => {
        setData(null);
        setError(null);
        setLoading(false);
    }, []);

    return { data, error, loading, execute, reset };
}
