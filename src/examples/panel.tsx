import * as React from 'react';
import { Alert, Button, Stack, Typography } from '@mui/material';
import type { PluginToolRenderProps } from '@paracosm/plugin';

/** Rendered inside the left panel, with permission-checked browser operations. */
export default function Inspector({ api, context, onClose }: PluginToolRenderProps) {
  const [message, setMessage] = React.useState('Choose a page, then inspect it.');
  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2">Example Inspector</Typography>
      <Typography variant="body2">World: {context.world?.name ?? 'World'}</Typography>
      <Alert severity="info">{message}</Alert>
      <Button
        disabled={context.pageId === undefined}
        onClick={() => {
          void api
            .getPage()
            .then((page) => setMessage(`${page.name}: ${page.content.length} blocks`))
            .catch((error) => setMessage(String(error)));
        }}
      >
        Inspect current page
      </Button>
      <Button onClick={onClose}>Close inspector</Button>
    </Stack>
  );
}
