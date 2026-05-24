'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import { TemplateSidebar } from '../src/components/TemplateSidebar';
import { TemplateFrame } from '../src/components/TemplateFrame';
import { templates } from '../src/data/templates';

const previewTheme = createTheme({
  palette: { mode: 'light' },
  typography: { fontFamily: '"Inter", "Roboto", sans-serif' },
});

export default function PreviewPage() {
  const [activeId, setActiveId]     = useState(templates[0].id);
  const [activePage, setActivePage] = useState('/');

  function handleSelectTemplate(id: string) {
    setActiveId(id);
    setActivePage('/');
  }

  return (
    <ThemeProvider theme={previewTheme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <TemplateSidebar
          activeId={activeId}
          activePage={activePage}
          onSelectTemplate={handleSelectTemplate}
          onSelectPage={setActivePage}
        />
        <TemplateFrame templateId={activeId} page={activePage} />
      </Box>
    </ThemeProvider>
  );
}
