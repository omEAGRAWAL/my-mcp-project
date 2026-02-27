'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

// ── Types ──────────────────────────────────────────────────────────────

export interface DialogOptions {
    /** Dialog title */
    title?: string;
    /** Text content (simple string). For custom content use `contentNode`. */
    content?: string;
    /** React node to render as dialog content (overrides `content`) */
    contentNode?: React.ReactNode;
    /** Label for the confirm button (default: "OK") */
    confirmText?: string;
    /** Label for the cancel button. If omitted the cancel button is hidden. */
    cancelText?: string;
    /** Callback fired when confirm is clicked */
    onConfirm?: () => void | Promise<void>;
    /** Callback fired when cancel / close is clicked */
    onCancel?: () => void;
    /** Maximum width of the dialog */
    maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** If true the dialog stretches to maxWidth */
    fullWidth?: boolean;
}

interface DialogContextValue {
    /** Open a dialog with the given options */
    showDialog: (options: DialogOptions) => void;
    /** Programmatically close the current dialog */
    closeDialog: () => void;
}

// ── Context ────────────────────────────────────────────────────────────

const DialogContext = createContext<DialogContextValue | undefined>(undefined);

/**
 * Hook to open / close dialogs imperatively from any component.
 *
 * @example
 * ```tsx
 * const { showDialog } = useDialog();
 *
 * showDialog({
 *   title: 'Confirm delete',
 *   content: 'Are you sure you want to delete this item?',
 *   confirmText: 'Delete',
 *   cancelText: 'Cancel',
 *   onConfirm: () => handleDelete(),
 * });
 * ```
 */
export function useDialog(): DialogContextValue {
    const ctx = useContext(DialogContext);
    if (!ctx) {
        throw new Error('useDialog must be used within a <DialogProvider>');
    }
    return ctx;
}

// ── Provider ───────────────────────────────────────────────────────────

interface DialogProviderProps {
    children: React.ReactNode;
}

export function DialogProvider({ children }: DialogProviderProps) {
    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState<DialogOptions>({});

    const showDialog = useCallback((opts: DialogOptions) => {
        setOptions(opts);
        setOpen(true);
    }, []);

    const closeDialog = useCallback(() => {
        setOpen(false);
    }, []);

    const handleConfirm = async () => {
        await options.onConfirm?.();
        closeDialog();
    };

    const handleCancel = () => {
        options.onCancel?.();
        closeDialog();
    };

    return (
        <DialogContext.Provider value={{ showDialog, closeDialog }}>
            {children}

            <Dialog
                open={open}
                onClose={handleCancel}
                maxWidth={options.maxWidth ?? 'sm'}
                fullWidth={options.fullWidth ?? true}
            >
                {options.title && (
                    <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {options.title}
                        <IconButton size="small" onClick={handleCancel} aria-label="close">
                            <CloseIcon fontSize="small" />
                        </IconButton>
                    </DialogTitle>
                )}

                <DialogContent dividers>
                    {options.contentNode ?? (
                        <Typography>{options.content}</Typography>
                    )}
                </DialogContent>

                <DialogActions>
                    {options.cancelText && (
                        <Button onClick={handleCancel} color="inherit">
                            {options.cancelText}
                        </Button>
                    )}
                    <Button
                        onClick={handleConfirm}
                        variant="contained"
                        autoFocus
                    >
                        {options.confirmText ?? 'OK'}
                    </Button>
                </DialogActions>
            </Dialog>
        </DialogContext.Provider>
    );
}
