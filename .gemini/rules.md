# Project Component Rules

## Mandatory Reusable Components

When building UI features in this project, you **MUST** use the following reusable components instead of raw MUI or HTML equivalents. Do not create ad-hoc alternatives.

### 1. AppButton (`@/components/AppButton`)

- **Use for**: Every button in the application.
- **Do NOT** use raw MUI `<Button>` or HTML `<button>` directly.
- Supports `loading`, `disabled`, `startIcon`, `endIcon`, and all MUI `ButtonProps`.

```tsx
import AppButton from '@/components/AppButton';

<AppButton label="Save" variant="contained" loading={isSaving} onClick={handleSave} />
```

### 2. DataTable (`@/components/DataTable`)

- **Use for**: Every tabular data display.
- **Do NOT** use raw MUI `<Table>` components or HTML `<table>` directly.
- Supports typed `columns` config, `rows` data, built-in `pagination`, `loading` skeletons, `onRowClick`, and custom cell `render` functions.

```tsx
import DataTable, { Column } from '@/components/DataTable';

const columns: Column<User>[] = [
  { key: 'name', headerLabel: 'Name' },
  { key: 'email', headerLabel: 'Email' },
];

<DataTable columns={columns} rows={users} loading={isLoading} />
```

### 3. DialogService (`@/components/DialogService`)

- **Use for**: All confirmation dialogs, alert dialogs, and modal popups.
- **Do NOT** use raw MUI `<Dialog>` or `window.confirm()` / `window.alert()`.
- Use the `useDialog()` hook to open dialogs imperatively — no manual open/close state needed.

```tsx
import { useDialog } from '@/components/DialogService';

const { showDialog } = useDialog();

showDialog({
  title: 'Confirm Delete',
  content: 'Are you sure?',
  confirmText: 'Delete',
  cancelText: 'Cancel',
  onConfirm: () => deleteItem(),
});
```

### 4. API Client (`@/services/apiClient`)

- **Use for**: All HTTP API calls.
- **Do NOT** use raw `fetch()`, raw `axios`, or any other HTTP library directly.
- The client has built-in request interceptor (auto-attaches auth token) and response interceptor (handles 401, normalises errors).

```tsx
import apiClient from '@/services/apiClient';

const users = await apiClient.get<User[]>('/users');
await apiClient.post('/users', { name: 'Alice' });
```

### 5. useApi Hook (`@/hooks/useApi`)

- **Use for**: Calling APIs from React components with automatic loading/error/data state.
- **Do NOT** manually manage `useState` for loading/error when making API calls.

```tsx
import { useApi } from '@/hooks/useApi';

const { data, loading, error, execute } = useApi<User[]>();

// Trigger on mount
useEffect(() => { execute('/users'); }, [execute]);

// Or on button click
<AppButton label="Load" loading={loading} onClick={() => execute('/users')} />
```

## General Rules

- Always import components from `@/components` or `@/components/index`.
- Always import API utilities from `@/services/apiClient` and `@/hooks/useApi`.
- MUI's `ThemeRegistry` and `DialogProvider` are already set up in `layout.tsx` — do not add them again.
- If a component needs extension, **extend the existing reusable component** rather than creating a new one from scratch. Open a discussion if major changes are needed.
