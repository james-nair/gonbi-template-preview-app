'use client';

import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

interface Props {
  templateId: string;
  page: string;
}

// Placeholder shown until actual template repos are wired in as submodules
function PlaceholderFrame({ templateId, page }: Props) {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        gap: 2,
        p: 4,
      }}
    >
      <Typography variant="h5" color="text.secondary">
        template-{templateId}
      </Typography>
      <Typography variant="body1" color="text.disabled">
        {page === '/' ? 'Home' : page.replace('/', '')} page
      </Typography>
      <Typography variant="body2" color="text.disabled" sx={{ maxWidth: 420, textAlign: 'center', mt: 1 }}>
        Add the template repo as a git submodule and start its dev server to see the live preview here.
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center', mt: 2 }}>
        {[100, 80, 60, 40, 20].map(w => (
          <Skeleton key={w} variant="rounded" width={`${w}%`} height={20} />
        ))}
      </Box>
    </Box>
  );
}

export function TemplateFrame({ templateId, page }: Props) {
  const [loading, setLoading] = useState(true);

  // When template dev servers are running locally, point to their ports.
  // In production (GitHub Pages), each template's static export is served at /templates/<id>.
  const ports: Record<string, number> = {
    'agency':        3001,
    'saas':          3002,
    'portfolio':     3003,
    'corporate':     3004,
    'food-beverage': 3005,
    'services':      3006,
  };

  const devUrl = typeof window !== 'undefined' && window.location.hostname === 'localhost'
    ? `http://localhost:${ports[templateId]}${page}`
    : null;

  if (!devUrl) {
    return <PlaceholderFrame templateId={templateId} page={page} />;
  }

  return (
    <Box sx={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
      {loading && (
        <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
          <Skeleton variant="rounded" width="100%" height="100%" />
        </Box>
      )}
      <Box
        component="iframe"
        src={devUrl}
        onLoad={() => setLoading(false)}
        sx={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
        }}
        title={`template-${templateId} preview`}
      />
    </Box>
  );
}
