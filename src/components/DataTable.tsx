'use client';

import React, { useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export interface Column<T> {
    /** Unique key matching a property on the row object */
    key: keyof T | string;
    /** Column header label */
    headerLabel: string;
    /** Cell alignment */
    align?: 'left' | 'center' | 'right';
    /** Optional custom render function for the cell */
    render?: (row: T, rowIndex: number) => React.ReactNode;
}

export interface DataTableProps<T extends Record<string, unknown>> {
    /** Column configuration */
    columns: Column<T>[];
    /** Row data */
    rows: T[];
    /** Show skeleton loading state */
    loading?: boolean;
    /** Number of skeleton rows to show when loading */
    skeletonRows?: number;
    /** Message to display when rows are empty */
    emptyMessage?: string;
    /** Callback when a row is clicked */
    onRowClick?: (row: T, index: number) => void;
    /** Available options for rows per page */
    rowsPerPageOptions?: number[];
    /** Whether to show pagination */
    showPagination?: boolean;
    /** Make the table dense */
    dense?: boolean;
}

/**
 * Generic, typed data table component built on MUI Table.
 *
 * @example
 * ```tsx
 * const columns: Column<User>[] = [
 *   { key: 'name', headerLabel: 'Name' },
 *   { key: 'email', headerLabel: 'Email' },
 *   { key: 'role', headerLabel: 'Role', render: (row) => <Chip label={row.role} /> },
 * ];
 *
 * <DataTable columns={columns} rows={users} loading={isLoading} onRowClick={handleRowClick} />
 * ```
 */
export default function DataTable<T extends Record<string, unknown>>({
    columns,
    rows,
    loading = false,
    skeletonRows = 5,
    emptyMessage = 'No data available',
    onRowClick,
    rowsPerPageOptions = [5, 10, 25],
    showPagination = true,
    dense = false,
}: DataTableProps<T>) {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(rowsPerPageOptions[0] ?? 5);

    const handleChangePage = (_event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const paginatedRows = showPagination
        ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
        : rows;

    const getCellValue = (row: T, key: keyof T | string): React.ReactNode => {
        const value = (row as Record<string, unknown>)[key as string];
        if (value === null || value === undefined) return '—';
        return String(value);
    };

    return (
        <Paper variant="outlined" sx={{ width: '100%', overflow: 'hidden' }}>
            <TableContainer>
                <Table size={dense ? 'small' : 'medium'}>
                    <TableHead>
                        <TableRow>
                            {columns.map((col) => (
                                <TableCell
                                    key={String(col.key)}
                                    align={col.align ?? 'left'}
                                    sx={{ fontWeight: 700 }}
                                >
                                    {col.headerLabel}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading
                            ? Array.from({ length: skeletonRows }).map((_, idx) => (
                                <TableRow key={`skeleton-${idx}`}>
                                    {columns.map((col) => (
                                        <TableCell key={String(col.key)}>
                                            <Skeleton variant="text" />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                            : paginatedRows.length === 0
                                ? (
                                    <TableRow>
                                        <TableCell colSpan={columns.length} align="center">
                                            <Box py={4}>
                                                <Typography color="text.secondary">
                                                    {emptyMessage}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                )
                                : paginatedRows.map((row, rowIndex) => (
                                    <TableRow
                                        key={rowIndex}
                                        hover
                                        onClick={() => onRowClick?.(row, rowIndex)}
                                        sx={{
                                            cursor: onRowClick ? 'pointer' : 'default',
                                        }}
                                    >
                                        {columns.map((col) => (
                                            <TableCell
                                                key={String(col.key)}
                                                align={col.align ?? 'left'}
                                            >
                                                {col.render
                                                    ? col.render(row, rowIndex)
                                                    : getCellValue(row, col.key)}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {showPagination && !loading && rows.length > 0 && (
                <TablePagination
                    component="div"
                    count={rows.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={rowsPerPageOptions}
                />
            )}
        </Paper>
    );
}
