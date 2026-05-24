'use client';

import React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { templates, type TemplateConfig } from '../data/templates';

interface Props {
  activeId: string;
  activePage: string;
  onSelectTemplate: (id: string) => void;
  onSelectPage: (path: string) => void;
}

export function TemplateSidebar({ activeId, activePage, onSelectTemplate, onSelectPage }: Props) {
  const active = templates.find(t => t.id === activeId) as TemplateConfig;

  return (
    <Box
      sx={{
        width: { xs: '100%', sm: 260 },
        height: { sm: '100vh' },
        borderRight: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        overflow: 'auto',
      }}
    >
      {/* Header */}
      <Box sx={{ px: 2, py: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="subtitle1" fontWeight={700}>
          Gonbi Templates
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {templates.length} templates
        </Typography>
      </Box>

      {/* Template list */}
      <List dense disablePadding sx={{ flex: 1 }}>
        {templates.map(t => (
          <React.Fragment key={t.id}>
            <ListItemButton
              selected={t.id === activeId}
              onClick={() => onSelectTemplate(t.id)}
              sx={{ px: 2, py: 1.5 }}
            >
              {/* Palette swatch */}
              <Box
                sx={{
                  width: 12, height: 12, borderRadius: '50%',
                  bgcolor: t.palette.primary, mr: 1.5, flexShrink: 0,
                  border: '2px solid',
                  borderColor: t.id === activeId ? 'primary.main' : 'transparent',
                }}
              />
              <ListItemText
                primary={t.name}
                secondary={t.industry}
                primaryTypographyProps={{ variant: 'body2', fontWeight: t.id === activeId ? 600 : 400 }}
                secondaryTypographyProps={{ variant: 'caption' }}
              />
            </ListItemButton>
          </React.Fragment>
        ))}
      </List>

      <Divider />

      {/* Page switcher for active template */}
      <Box sx={{ px: 2, pt: 2, pb: 1 }}>
        <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Pages
        </Typography>
      </Box>
      <List dense disablePadding sx={{ pb: 2 }}>
        {active.pages.map(page => (
          <ListItemButton
            key={page.path}
            selected={page.path === activePage}
            onClick={() => onSelectPage(page.path)}
            sx={{ px: 2, py: 0.75 }}
          >
            <ListItemText
              primary={page.label}
              primaryTypographyProps={{ variant: 'body2', fontWeight: page.path === activePage ? 600 : 400 }}
            />
          </ListItemButton>
        ))}
      </List>

      <Divider />

      {/* Fork CTA */}
      <Box sx={{ px: 2, py: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Use this template
          </Typography>
          <Tooltip title="Open on GitHub">
            <IconButton size="small" component="a" href={active.repoUrl} target="_blank" rel="noopener noreferrer">
              <OpenInNewIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
        <Chip
          label={`template-${activeId}`}
          size="small"
          variant="outlined"
          sx={{ fontFamily: 'monospace', fontSize: 11 }}
        />
      </Box>
    </Box>
  );
}
