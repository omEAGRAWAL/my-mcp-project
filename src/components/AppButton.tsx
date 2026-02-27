'use client';

import React from 'react';
import Button, { ButtonProps } from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

export interface AppButtonProps extends Omit<ButtonProps, 'children'> {
    /** Text label displayed on the button */
    label: string;
    /** Show a loading spinner and disable the button */
    loading?: boolean;
}

/**
 * Reusable button component wrapping MUI Button.
 * Adds a built-in loading state with a CircularProgress spinner.
 *
 * @example
 * ```tsx
 * <AppButton label="Save" variant="contained" loading={isSaving} onClick={handleSave} />
 * ```
 */
const AppButton = React.forwardRef<HTMLButtonElement, AppButtonProps>(
    ({ label, loading = false, disabled, startIcon, ...rest }, ref) => {
        return (
            <Button
                ref={ref}
                disabled={disabled || loading}
                startIcon={
                    loading ? <CircularProgress size={20} color="inherit" /> : startIcon
                }
                {...rest}
            >
                {label}
            </Button>
        );
    }
);

AppButton.displayName = 'AppButton';

export default AppButton;
