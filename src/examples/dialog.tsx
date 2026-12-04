import * as React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';
import type { PluginDialogRenderProps } from '@paracosm/plugin';

export default function PageInfo({ data, onClose }: PluginDialogRenderProps) {
  const { name } = data as { name: string };
  return (
    <Dialog open onClose={onClose}>
      <DialogTitle>Example Page Information</DialogTitle>
      <DialogContent>
        <Typography>{name}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
