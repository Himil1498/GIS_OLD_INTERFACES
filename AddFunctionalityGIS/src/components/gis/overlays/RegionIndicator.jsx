import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Box,
  Chip,
  IconButton,
  Collapse,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Divider,
  Tooltip,
  Button
} from '@mui/material';
import {
  ExpandLess,
  ExpandMore,
  LocationOn,
  Lock,
  LockOpen,
  Person,
  Public,
  Warning,
  CheckCircle,
  MyLocation
} from '@mui/icons-material';

/**
 * Region Indicator Component
 * Displays user's assigned regions, current location status, and access controls
 */
const RegionIndicator = ({
  currentUser,
  assignedRegionNames,
  activeRegion,
  isOutsideRegion,
  accessibleRegions = [],
  onFocusRegion = () => {},
  position = 'topRight',
  REGION_BOUNDARIES = {}
}) => {
  const [expanded, setExpanded] = useState(false);

  // Position styles
  const getPositionStyle = () => {
    const positions = {
      topLeft: { top: 16, left: 16 },
      topRight: { top: 16, right: 16 },
      bottomLeft: { bottom: 16, left: 16 },
      bottomRight: { bottom: 16, right: 16 }
    };
    return positions[position] || positions.topRight;
  };

  // Get status color and icon
  const getStatusInfo = () => {
    if (isOutsideRegion) {
      return {
        color: '#f44336',
        bgColor: 'rgba(244, 67, 54, 0.1)',
        icon: <Warning />,
        text: 'Outside Assigned Region'
      };
    }
    return {
      color: '#4caf50',
      bgColor: 'rgba(76, 175, 80, 0.1)',
      icon: <CheckCircle />,
      text: 'Within Assigned Region'
    };
  };

  const statusInfo = getStatusInfo();

  return (
    <Paper
      elevation={8}
      sx={{
        position: 'fixed',
        ...getPositionStyle(),
        minWidth: 250,
        maxWidth: 350,
        zIndex: 1000,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 2,
          backgroundColor: statusInfo.bgColor,
          borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              backgroundColor: statusInfo.color,
              fontSize: '14px'
            }}
          >
            {statusInfo.icon}
          </Avatar>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
              {currentUser?.name || 'User'}
            </Typography>
            <Typography 
              variant="caption" 
              sx={{ 
                color: statusInfo.color,
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: 0.5
              }}
            >
              {statusInfo.text}
            </Typography>
          </Box>
        </Box>
        
        <Tooltip title={expanded ? "Collapse" : "Expand Details"}>
          <IconButton size="small" onClick={() => setExpanded(!expanded)}>
            {expanded ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </Tooltip>
      </Box>

      {/* Current Status (Always Visible) */}
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Person fontSize="small" color="action" />
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            Role: {currentUser?.role || 'N/A'}
          </Typography>
        </Box>

        {activeRegion && REGION_BOUNDARIES[activeRegion] && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <LocationOn fontSize="small" color="primary" />
            <Typography variant="body2">
              Current: {REGION_BOUNDARIES[activeRegion].name}
            </Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Public fontSize="small" color="action" />
          <Typography variant="body2">
            Assigned: {assignedRegionNames || 'None'}
          </Typography>
        </Box>
      </Box>

      {/* Expanded Details */}
      <Collapse in={expanded}>
        <Divider />
        
        {/* Region List */}
        <Box sx={{ p: 1 }}>
          <Typography variant="subtitle2" sx={{ p: 1, fontWeight: 600, color: 'text.secondary' }}>
            Available Regions
          </Typography>
          
          {accessibleRegions.length === 0 ? (
            <Box sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                No regions assigned
              </Typography>
            </Box>
          ) : (
            <List dense sx={{ py: 0 }}>
              {accessibleRegions.map((region, index) => (
                <ListItem
                  key={region.key}
                  sx={{
                    borderRadius: 1,
                    mb: 0.5,
                    backgroundColor: activeRegion === region.key 
                      ? 'rgba(33, 150, 243, 0.1)' 
                      : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(0, 0, 0, 0.04)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    {activeRegion === region.key ? (
                      <LocationOn color="primary" fontSize="small" />
                    ) : (
                      <Public color="action" fontSize="small" />
                    )}
                  </ListItemIcon>
                  
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {region.name}
                        </Typography>
                        {activeRegion === region.key && (
                          <Chip 
                            label="Current" 
                            size="small" 
                            color="primary" 
                            variant="outlined"
                            sx={{ height: 20, fontSize: '0.7rem' }}
                          />
                        )}
                      </Box>
                    }
                    secondary={
                      <Typography variant="caption" color="text.secondary">
                        Lat: {region.center?.lat.toFixed(4)}, Lng: {region.center?.lng.toFixed(4)}
                      </Typography>
                    }
                  />
                  
                  {activeRegion !== region.key && (
                    <Tooltip title={`Focus on ${region.name}`}>
                      <IconButton
                        size="small"
                        onClick={() => onFocusRegion(region.key)}
                        sx={{ ml: 1 }}
                      >
                        <MyLocation fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                </ListItem>
              ))}
            </List>
          )}
        </Box>

        <Divider />

        {/* Permissions Summary */}
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
            Access Status
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            {isOutsideRegion ? (
              <Lock fontSize="small" sx={{ color: '#f44336' }} />
            ) : (
              <LockOpen fontSize="small" sx={{ color: '#4caf50' }} />
            )}
            <Typography 
              variant="body2" 
              sx={{ 
                color: isOutsideRegion ? '#f44336' : '#4caf50',
                fontWeight: 500 
              }}
            >
              {isOutsideRegion 
                ? 'Limited Access - Outside Region' 
                : 'Full Access - Within Region'
              }
            </Typography>
          </Box>
          
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
            {isOutsideRegion 
              ? 'Some features may be restricted outside your assigned regions.'
              : 'All features available within your assigned regions.'
            }
          </Typography>

          {/* Quick Actions */}
          {accessibleRegions.length > 0 && (
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {accessibleRegions.slice(0, 2).map((region) => (
                <Button
                  key={region.key}
                  size="small"
                  variant="outlined"
                  startIcon={<MyLocation />}
                  onClick={() => onFocusRegion(region.key)}
                  sx={{ 
                    fontSize: '0.75rem',
                    minHeight: 28,
                    flexShrink: 0
                  }}
                >
                  {region.name}
                </Button>
              ))}
            </Box>
          )}
        </Box>
      </Collapse>

      {/* Quick Status Bar (When Collapsed) */}
      {!expanded && (
        <Box
          sx={{
            p: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.02)',
            borderTop: '1px solid rgba(0, 0, 0, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            {accessibleRegions.length} region{accessibleRegions.length !== 1 ? 's' : ''} assigned
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: statusInfo.color,
              }}
            />
            <Typography variant="caption" sx={{ color: statusInfo.color, fontWeight: 500 }}>
              {isOutsideRegion ? 'Restricted' : 'Available'}
            </Typography>
          </Box>
        </Box>
      )}
    </Paper>
  );
};

export default RegionIndicator;
