import React from 'react';
import { Paper, ButtonGroup, IconButton, Tooltip, Box } from '@mui/material';
import {
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  MyLocation as MyLocationIcon,
  Fullscreen as FullscreenIcon,
  Home as HomeIcon,
} from '@mui/icons-material';

const MapControls = ({
  onZoomIn,
  onZoomOut,
  onMyLocation,
  onFullscreen,
  onHome,
  currentZoom = 12,
  minZoom = 1,
  maxZoom = 20,
  sx = {},
}) => {
  return (
    <Paper
      elevation={3}
      sx={{
        position: 'absolute',
        top: 16,
        right: 16,
        zIndex: 1000,
        borderRadius: 2,
        overflow: 'hidden',
        ...sx,
      }}
    >
      <ButtonGroup orientation="vertical">
        <Tooltip title="Zoom In">
          <span>
            <IconButton 
              onClick={onZoomIn}
              disabled={currentZoom >= maxZoom}
            >
              <ZoomInIcon />
            </IconButton>
          </span>
        </Tooltip>
        
        <Tooltip title="Zoom Out">
          <span>
            <IconButton 
              onClick={onZoomOut}
              disabled={currentZoom <= minZoom}
            >
              <ZoomOutIcon />
            </IconButton>
          </span>
        </Tooltip>
        
        <Box sx={{ borderTop: '1px solid rgba(0, 0, 0, 0.12)', my: 0.5 }} />
        
        <Tooltip title="My Location">
          <IconButton onClick={onMyLocation}>
            <MyLocationIcon />
          </IconButton>
        </Tooltip>
        
        <Tooltip title="Fullscreen">
          <IconButton onClick={onFullscreen}>
            <FullscreenIcon />
          </IconButton>
        </Tooltip>
        
        <Tooltip title="Home">
          <IconButton onClick={onHome}>
            <HomeIcon />
          </IconButton>
        </Tooltip>
      </ButtonGroup>
    </Paper>
  );
};

export default MapControls;
