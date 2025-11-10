import React from 'react';
import {
  Box,
  Button,
  Typography,
  Stack,
  Chip,
  Tooltip,
  useTheme,
  alpha,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Switch,
  FormControlLabel
} from '@mui/material';
import {
  TrendingUp,
  PlayArrow,
  Stop,
  Clear,
  Download,
  ExpandMore,
  Visibility
} from '@mui/icons-material';
import { formatDistance } from '../Utils/mapUtils';

/**
 * ElevationControls component - Handles elevation profile functionality
 */
const ElevationControls = ({
  showElevation,
  isElevationMode,
  elevationPoints,
  elevationDistance,
  showElevationProfile,
  pointElevations,
  elevationStats,
  exportingData,
  onToggleElevation,
  onStartElevationMode,
  onStopElevationMode,
  onClearElevationData,
  onGetElevationData,
  onToggleElevationProfile,
  onExportElevationData,
  disabled = false
}) => {
  const theme = useTheme();

  return (
    <Box>
      <Accordion defaultExpanded={false}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle2" sx={{ 
            color: theme.palette.text.secondary,
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
            <TrendingUp sx={{ fontSize: '18px', color: '#FF9800' }} />
            Elevation Profile
          </Typography>
        </AccordionSummary>
        
        <AccordionDetails>
          <Stack spacing={2}>
            {/* Master Toggle */}
            <FormControlLabel
              control={
                <Switch
                  checked={showElevation}
                  onChange={(e) => onToggleElevation && onToggleElevation(e.target.checked)}
                  disabled={disabled}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#FF9800',
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#FF9800',
                    },
                  }}
                />
              }
              label={
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  Show Elevation Tools
                </Typography>
              }
            />

            {showElevation && (
              <>
                {/* Elevation Mode Controls */}
                <Box sx={{
                  pl: 2,
                  borderLeft: `3px solid ${alpha('#FF9800', 0.3)}`,
                  ml: 1
                }}>
                  <Stack spacing={2}>
                    <Typography variant="body2" sx={{ 
                      fontWeight: 'bold',
                      color: '#FF9800'
                    }}>
                      📈 Two-Point Elevation Analysis
                    </Typography>

                    <Stack direction="row" spacing={1}>
                      {!isElevationMode ? (
                        <Tooltip title="Select two points for elevation profile">
                          <Button
                            variant="contained"
                            startIcon={<PlayArrow />}
                            onClick={onStartElevationMode}
                            disabled={disabled}
                            sx={{
                              backgroundColor: '#FF9800',
                              '&:hover': {
                                backgroundColor: '#F57C00',
                              },
                              flex: 1
                            }}
                          >
                            Start
                          </Button>
                        </Tooltip>
                      ) : (
                        <Tooltip title="Stop elevation mode">
                          <Button
                            variant="contained"
                            startIcon={<Stop />}
                            onClick={onStopElevationMode}
                            sx={{
                              backgroundColor: '#f44336',
                              '&:hover': {
                                backgroundColor: '#d32f2f',
                              },
                              flex: 1
                            }}
                          >
                            Stop
                          </Button>
                        </Tooltip>
                      )}

                      <Tooltip title="Clear elevation data">
                        <Button
                          variant="outlined"
                          startIcon={<Clear />}
                          onClick={onClearElevationData}
                          disabled={disabled || elevationPoints.length === 0}
                          sx={{
                            borderColor: '#FF9800',
                            color: '#FF9800',
                            '&:hover': {
                              borderColor: '#F57C00',
                              backgroundColor: alpha('#FF9800', 0.1)
                            }
                          }}
                        >
                          Clear
                        </Button>
                      </Tooltip>
                    </Stack>

                    {/* Get Elevation Data Button */}
                    {elevationPoints.length === 2 && (
                      <Button
                        variant="contained"
                        startIcon={<TrendingUp />}
                        onClick={onGetElevationData}
                        disabled={disabled}
                        sx={{
                          backgroundColor: '#4CAF50',
                          '&:hover': {
                            backgroundColor: '#388E3C',
                          }
                        }}
                      >
                        Get Elevation Data
                      </Button>
                    )}
                  </Stack>
                </Box>

                {/* Status Display */}
                {isElevationMode && (
                  <Box sx={{
                    p: 2,
                    backgroundColor: alpha('#FF9800', 0.1),
                    borderRadius: 2,
                    border: `1px solid ${alpha('#FF9800', 0.3)}`,
                    mb: 2
                  }}>
                    <Typography variant="body2" sx={{ color: '#FF9800', fontWeight: 'bold' }}>
                      📊 Elevation Mode Active
                    </Typography>
                    <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                      Click two points on the map for elevation profile
                    </Typography>
                  </Box>
                )}

                {/* Elevation Points Summary */}
                {elevationPoints.length > 0 && (
                  <Box sx={{
                    p: 2,
                    backgroundColor: alpha('#FF9800', 0.05),
                    borderRadius: 2,
                    border: `1px solid ${alpha('#FF9800', 0.2)}`
                  }}>
                    <Stack spacing={1}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          Points Selected:
                        </Typography>
                        <Chip 
                          label={`${elevationPoints.length}/2`} 
                          size="small" 
                          sx={{
                            backgroundColor: elevationPoints.length === 2 ? '#4CAF50' : '#FF9800',
                            color: 'white'
                          }}
                        />
                      </Box>

                      {elevationDistance > 0 && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                            Distance:
                          </Typography>
                          <Chip 
                            label={formatDistance(elevationDistance)}
                            size="small"
                            sx={{
                              backgroundColor: '#2196F3',
                              color: 'white',
                              fontWeight: 'bold'
                            }}
                          />
                        </Box>
                      )}

                      {/* Point Elevations */}
                      {pointElevations.point1 !== null && (
                        <Box>
                          <Typography variant="caption" sx={{ 
                            color: theme.palette.text.secondary,
                            display: 'block'
                          }}>
                            Point 1 Elevation: {pointElevations.point1}m
                          </Typography>
                        </Box>
                      )}

                      {pointElevations.point2 !== null && (
                        <Box>
                          <Typography variant="caption" sx={{ 
                            color: theme.palette.text.secondary,
                            display: 'block'
                          }}>
                            Point 2 Elevation: {pointElevations.point2}m
                          </Typography>
                        </Box>
                      )}
                    </Stack>
                  </Box>
                )}

                {/* Elevation Profile Controls */}
                {showElevationProfile && (
                  <Box sx={{
                    p: 2,
                    backgroundColor: alpha('#4CAF50', 0.05),
                    borderRadius: 2,
                    border: `1px solid ${alpha('#4CAF50', 0.2)}`
                  }}>
                    <Stack spacing={2}>
                      <Typography variant="body2" sx={{ 
                        fontWeight: 'bold',
                        color: '#4CAF50',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1
                      }}>
                        📊 Profile Available
                      </Typography>

                      <Stack direction="row" spacing={1}>
                        <Tooltip title="Toggle elevation profile visibility">
                          <Button
                            variant="outlined"
                            startIcon={<Visibility />}
                            onClick={onToggleElevationProfile}
                            disabled={disabled}
                            size="small"
                            sx={{
                              borderColor: '#4CAF50',
                              color: '#4CAF50',
                              '&:hover': {
                                borderColor: '#388E3C',
                                backgroundColor: alpha('#4CAF50', 0.1)
                              },
                              flex: 1
                            }}
                          >
                            {showElevationProfile ? 'Hide' : 'Show'}
                          </Button>
                        </Tooltip>

                        <Tooltip title="Export elevation data">
                          <Button
                            variant="outlined"
                            startIcon={exportingData === 'elevation' ? (
                              <Box 
                                sx={{ 
                                  width: '16px', 
                                  height: '16px', 
                                  animation: 'spin 1s linear infinite',
                                  '&::before': {
                                    content: '"⟳"',
                                    display: 'block',
                                    fontSize: '16px'
                                  }
                                }} 
                              />
                            ) : (
                              <Download />
                            )}
                            onClick={onExportElevationData}
                            disabled={disabled || exportingData === 'elevation'}
                            size="small"
                            sx={{
                              borderColor: theme.palette.secondary.main,
                              color: theme.palette.secondary.main,
                              '&:hover': {
                                borderColor: theme.palette.secondary.dark,
                                backgroundColor: alpha(theme.palette.secondary.main, 0.1)
                              },
                              flex: 1
                            }}
                          >
                            Export
                          </Button>
                        </Tooltip>
                      </Stack>
                    </Stack>
                  </Box>
                )}

                {/* Elevation Statistics */}
                {elevationStats && (elevationStats.maxElevation > 0 || elevationStats.minElevation > 0) && (
                  <Box sx={{
                    p: 2,
                    backgroundColor: alpha('#2196F3', 0.05),
                    borderRadius: 2,
                    border: `1px solid ${alpha('#2196F3', 0.2)}`
                  }}>
                    <Typography variant="body2" sx={{ 
                      fontWeight: 'bold',
                      mb: 1,
                      color: '#2196F3'
                    }}>
                      📊 Elevation Statistics
                    </Typography>
                    
                    <Stack spacing={0.5}>
                      {elevationStats.maxElevation > 0 && (
                        <Typography variant="caption" sx={{ 
                          color: theme.palette.text.secondary,
                          fontSize: '11px'
                        }}>
                          Max: {elevationStats.maxElevation.toFixed(1)}m
                        </Typography>
                      )}
                      
                      {elevationStats.minElevation > 0 && (
                        <Typography variant="caption" sx={{ 
                          color: theme.palette.text.secondary,
                          fontSize: '11px'
                        }}>
                          Min: {elevationStats.minElevation.toFixed(1)}m
                        </Typography>
                      )}
                      
                      {elevationStats.avgElevation > 0 && (
                        <Typography variant="caption" sx={{ 
                          color: theme.palette.text.secondary,
                          fontSize: '11px'
                        }}>
                          Avg: {elevationStats.avgElevation.toFixed(1)}m
                        </Typography>
                      )}
                      
                      {elevationStats.totalElevationGain > 0 && (
                        <Typography variant="caption" sx={{ 
                          color: '#4CAF50',
                          fontSize: '11px'
                        }}>
                          Gain: +{elevationStats.totalElevationGain.toFixed(1)}m
                        </Typography>
                      )}
                      
                      {elevationStats.totalElevationLoss > 0 && (
                        <Typography variant="caption" sx={{ 
                          color: '#f44336',
                          fontSize: '11px'
                        }}>
                          Loss: -{elevationStats.totalElevationLoss.toFixed(1)}m
                        </Typography>
                      )}
                    </Stack>
                  </Box>
                )}
              </>
            )}
          </Stack>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default ElevationControls;
