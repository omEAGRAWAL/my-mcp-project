'use client';

import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import SaveIcon from '@mui/icons-material/Save';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';

import AppButton from '@/components/AppButton';
import DataTable, { Column } from '@/components/DataTable';
import { useDialog } from '@/components/DialogService';

// ── Sample data for the table ─────────────────────────────────────────

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  [key: string]: unknown;
}

const sampleUsers: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'active' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'inactive' },
  { id: 4, name: 'Dan Brown', email: 'dan@example.com', role: 'Editor', status: 'active' },
  { id: 5, name: 'Eve Davis', email: 'eve@example.com', role: 'Admin', status: 'active' },
  { id: 6, name: 'Frank Miller', email: 'frank@example.com', role: 'Viewer', status: 'inactive' },
  { id: 7, name: 'Grace Lee', email: 'grace@example.com', role: 'Editor', status: 'active' },
  { id: 8, name: 'Henry Wilson', email: 'henry@example.com', role: 'Viewer', status: 'active' },
];

const columns: Column<User>[] = [
  { key: 'id', headerLabel: 'ID', align: 'center' },
  { key: 'name', headerLabel: 'Name' },
  { key: 'email', headerLabel: 'Email' },
  { key: 'role', headerLabel: 'Role' },
  {
    key: 'status',
    headerLabel: 'Status',
    align: 'center',
    render: (row) => (
      <Chip
        label={row.status}
        color={row.status === 'active' ? 'success' : 'default'}
        size="small"
        variant="outlined"
      />
    ),
  },
];

// ── Page Component ────────────────────────────────────────────────────

export default function HomePage() {
  const { showDialog } = useDialog();
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);

  const handleLoadingDemo = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const handleTableLoadingDemo = () => {
    setTableLoading(true);
    setTimeout(() => setTableLoading(false), 2000);
  };

  const handleAlertDialog = () => {
    showDialog({
      title: 'Alert',
      content: 'This is a simple alert dialog. Click OK to dismiss.',
      confirmText: 'OK',
    });
  };

  const handleConfirmDialog = () => {
    showDialog({
      title: 'Confirm Action',
      content: 'Are you sure you want to delete this item? This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      onConfirm: () => {
        console.log('Item deleted!');
      },
    });
  };

  const handleCustomDialog = () => {
    showDialog({
      title: 'Custom Content',
      contentNode: (
        <Box>
          <Typography gutterBottom>
            Dialogs can contain any React node as content.
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
            <Chip label="React" color="primary" />
            <Chip label="MUI" color="secondary" />
            <Chip label="Next.js" color="success" />
          </Stack>
        </Box>
      ),
      confirmText: 'Got it',
      cancelText: 'Close',
    });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight={700} gutterBottom>
        Reusable Components Demo
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Showcasing AppButton, DataTable, and DialogService components.
      </Typography>

      {/* ── Buttons ─────────────────────────────────────────── */}
      <Typography variant="h5" fontWeight={600} gutterBottom>
        AppButton
      </Typography>

      <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
        <AppButton label="Contained" variant="contained" />
        <AppButton label="Outlined" variant="outlined" />
        <AppButton label="Text" variant="text" />
        <AppButton label="Save" variant="contained" startIcon={<SaveIcon />} />
        <AppButton label="Delete" variant="outlined" color="error" startIcon={<DeleteIcon />} />
        <AppButton label="Send" variant="contained" color="secondary" endIcon={<SendIcon />} />
      </Stack>

      <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
        <AppButton
          label="Click for loading"
          variant="contained"
          loading={loading}
          onClick={handleLoadingDemo}
        />
        <AppButton label="Disabled" variant="contained" disabled />
      </Stack>

      <Divider sx={{ my: 4 }} />

      {/* ── DataTable ───────────────────────────────────────── */}
      <Typography variant="h5" fontWeight={600} gutterBottom>
        DataTable
      </Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <AppButton
          label="Toggle table loading"
          variant="outlined"
          size="small"
          onClick={handleTableLoadingDemo}
        />
      </Stack>

      <Box sx={{ mb: 4 }}>
        <DataTable
          columns={columns}
          rows={sampleUsers}
          loading={tableLoading}
          onRowClick={(row) => console.log('Row clicked:', row)}
        />
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* ── Dialog Service ──────────────────────────────────── */}
      <Typography variant="h5" fontWeight={600} gutterBottom>
        DialogService
      </Typography>

      <Stack direction="row" spacing={2}>
        <AppButton label="Alert Dialog" variant="contained" onClick={handleAlertDialog} />
        <AppButton label="Confirm Dialog" variant="outlined" color="error" onClick={handleConfirmDialog} />
        <AppButton label="Custom Content" variant="outlined" color="secondary" onClick={handleCustomDialog} />
      </Stack>
    </Container>
  );
}
