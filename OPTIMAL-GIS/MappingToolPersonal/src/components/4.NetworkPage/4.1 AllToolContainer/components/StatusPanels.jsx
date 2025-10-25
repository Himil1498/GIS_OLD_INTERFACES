import React from 'react';
import { Paper, Typography, Box, useTheme, alpha } from '@mui/material';
import { Navigation, Speed } from '@mui/icons-material';

const StatusPanels = ({
  currentCoords = { lat: 0, lng: 0, zoom: 12 },
  darkMode = false,
  sx = {},
}) => {
  const theme = useTheme();
  
  return (
    <>
      {/* Coordinates Panel */}
      <Paper
        elevation={2}
        sx={{
          position: 'absolute',
          bottom: 16,
          right: 16,
          p: 1.5,
          bgcolor: alpha(theme.palette.background.paper, 0.9),
          backdropFilter: 'blur(10px)',
          zIndex: 1000,
          ...sx,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Navigation color="primary" fontSize="small" />
          <Typography variant="body2" color="textSecondary">
            Position
          </Typography>
        </Box>
        <Box>
          <Typography variant="body2" fontFamily="monospace">
            Lat: {currentCoords.lat.toFixed(6)}°
          </Typography>
          <Typography variant="body2" fontFamily="monospace">
            Lng: {currentCoords.lng.toFixed(6)}°
          </Typography>
          <Typography variant="body2" fontFamily="monospace">
            Zoom: {currentCoords.zoom}
          </Typography>
        </Box>
      </Paper>

      {/* Scale Bar */}
      <Paper
        elevation={2}
        sx={{
          position: 'absolute',
          bottom: 80,
          right: 16,
          p: 1.5,
          bgcolor: alpha(theme.palette.background.paper, 0.9),
          backdropFilter: 'blur(10px)',
          zIndex: 1000,
          ...sx,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Speed color="primary" fontSize="small" />
          <Typography variant="body2" color="textSecondary">
            Scale
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 80,
              height: 4,
              bgcolor: 'primary.main',
              borderRadius: 1,
            }}
          />
          <Typography variant="caption">1 km</Typography>
        </Box>
      </Paper>
    </>
  );
};

export default StatusPanels;
