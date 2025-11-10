import React from 'react';
import {
  Box,
  Button,
  Typography,
  Stack,
  Chip,
  Tooltip,
  useTheme,
  alpha
} from '@mui/material';
import {
  PlayArrow,
  Stop,
  Clear,
  Save,
  Edit,
  Cancel,
  CheckCircle,
  Crop,
  History
} from '@mui/icons-material';
import { formatArea, formatDistance } from '../Utils/mapUtils';

/**
 * PolygonControls component - Handles polygon drawing and editing controls
 */
const PolygonControls = ({
  isPolygonDrawing,
  polygonPoints,
  polygonArea,
  polygonPerimeter,
  loadedPolygonName,
  canEditLoadedPolygon,
  isEditingPolygon,
  onStartPolygonDrawing,
  onStopPolygonDrawing,
  onClearPolygonData,
  onOpenPolygonSaveDialog,
  onOpenPolygonHistoryDialog,
  onEnableEditLoadedPolygon,
  onSaveEditedPolygon,
  onCancelEditLoadedPolygon,
  disabled = false
}) => {
  const theme = useTheme();

  return (
    <Box>
      {/* Main Controls */}
      <Stack spacing={2} sx={{ mb: 2 }}>
        <Typography variant="subtitle2" sx={{ 
          color: theme.palette.text.secondary,
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}>
          <Crop sx={{ fontSize: '18px', color: '#4CAF50' }} />
          Polygon Area Measurement
        </Typography>

        <Stack direction="row" spacing={1}>
          {!isPolygonDrawing ? (
            <Tooltip title="Start drawing polygon">
              <Button
                variant="contained"
                startIcon={<PlayArrow />}
                onClick={onStartPolygonDrawing}
                disabled={disabled || isEditingPolygon}
                sx={{
                  backgroundColor: '#4CAF50',
                  '&:hover': {
                    backgroundColor: '#388E3C',
                  },
                  flex: 1
                }}
              >
                Start
              </Button>
            </Tooltip>
          ) : (
            <Tooltip title="Stop drawing polygon">
              <Button
                variant="contained"
                startIcon={<Stop />}
                onClick={onStopPolygonDrawing}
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

          <Tooltip title="Clear polygon data">
            <Button
              variant="outlined"
              startIcon={<Clear />}
              onClick={onClearPolygonData}
              disabled={disabled || (polygonPoints.length === 0 && !loadedPolygonName)}
              sx={{
                borderColor: '#4CAF50',
                color: '#4CAF50',
                '&:hover': {
                  borderColor: '#388E3C',
                  backgroundColor: alpha('#4CAF50', 0.1)
                }
              }}
            >
              Clear
            </Button>
          </Tooltip>
        </Stack>

        {/* Edit Controls for Loaded Polygon */}
        {loadedPolygonName && !isPolygonDrawing && (
          <Box sx={{
            p: 2,
            backgroundColor: alpha('#4CAF50', 0.05),
            borderRadius: 2,
            border: `1px solid ${alpha('#4CAF50', 0.2)}`
          }}>
            <Typography variant="body2" sx={{ 
              fontWeight: 'bold',
              mb: 1,
              color: '#4CAF50'
            }}>
              📐 Loaded: {loadedPolygonName}
            </Typography>

            {!isEditingPolygon ? (
              <Stack direction="row" spacing={1}>
                <Tooltip title="Enable editing for loaded polygon">
                  <Button
                    variant="outlined"
                    startIcon={<Edit />}
                    onClick={onEnableEditLoadedPolygon}
                    disabled={!canEditLoadedPolygon}
                    size="small"
                    sx={{
                      borderColor: '#FF9800',
                      color: '#FF9800',
                      '&:hover': {
                        borderColor: '#F57C00',
                        backgroundColor: alpha('#FF9800', 0.1)
                      },
                      flex: 1
                    }}
                  >
                    Edit
                  </Button>
                </Tooltip>
              </Stack>
            ) : (
              <Stack direction="row" spacing={1}>
                <Tooltip title="Save polygon changes">
                  <Button
                    variant="contained"
                    startIcon={<CheckCircle />}
                    onClick={onSaveEditedPolygon}
                    size="small"
                    sx={{
                      backgroundColor: '#4CAF50',
                      '&:hover': {
                        backgroundColor: '#388E3C',
                      },
                      flex: 1
                    }}
                  >
                    Save
                  </Button>
                </Tooltip>

                <Tooltip title="Cancel polygon editing">
                  <Button
                    variant="outlined"
                    startIcon={<Cancel />}
                    onClick={onCancelEditLoadedPolygon}
                    size="small"
                    sx={{
                      borderColor: '#f44336',
                      color: '#f44336',
                      '&:hover': {
                        borderColor: '#d32f2f',
                        backgroundColor: alpha('#f44336', 0.1)
                      },
                      flex: 1
                    }}
                  >
                    Cancel
                  </Button>
                </Tooltip>
              </Stack>
            )}
          </Box>
        )}

        <Stack direction="row" spacing={1}>
          <Tooltip title="Save current polygon">
            <Button
              variant="outlined"
              startIcon={<Save />}
              onClick={onOpenPolygonSaveDialog}
              disabled={disabled || polygonPoints.length < 3 || isEditingPolygon}
              size="small"
              sx={{
                borderColor: theme.palette.primary.main,
                color: theme.palette.primary.main,
                '&:hover': {
                  borderColor: theme.palette.primary.dark,
                  backgroundColor: alpha(theme.palette.primary.main, 0.1)
                },
                flex: 1
              }}
            >
              Save
            </Button>
          </Tooltip>

          <Tooltip title="View saved polygons">
            <Button
              variant="outlined"
              startIcon={<History />}
              onClick={onOpenPolygonHistoryDialog}
              disabled={disabled}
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
              History
            </Button>
          </Tooltip>
        </Stack>
      </Stack>

      {/* Status Display */}
      {isPolygonDrawing && (
        <Box sx={{
          p: 2,
          backgroundColor: alpha('#4CAF50', 0.1),
          borderRadius: 2,
          border: `1px solid ${alpha('#4CAF50', 0.3)}`,
          mb: 2
        }}>
          <Typography variant="body2" sx={{ color: '#4CAF50', fontWeight: 'bold' }}>
            🔶 Polygon Drawing Active
          </Typography>
          <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
            Click on the map to add polygon vertices (minimum 3 points)
          </Typography>
        </Box>
      )}

      {/* Editing Status */}
      {isEditingPolygon && (
        <Box sx={{
          p: 2,
          backgroundColor: alpha('#FF9800', 0.1),
          borderRadius: 2,
          border: `1px solid ${alpha('#FF9800', 0.3)}`,
          mb: 2
        }}>
          <Typography variant="body2" sx={{ color: '#FF9800', fontWeight: 'bold' }}>
            ✏️ Editing Polygon
          </Typography>
          <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
            Drag vertices to modify the polygon shape
          </Typography>
        </Box>
      )}

      {/* Polygon Summary */}
      {polygonPoints.length > 0 && (
        <Box sx={{
          p: 2,
          backgroundColor: alpha('#4CAF50', 0.05),
          borderRadius: 2,
          border: `1px solid ${alpha('#4CAF50', 0.2)}`
        }}>
          <Stack spacing={1}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                Vertices:
              </Typography>
              <Chip 
                label={polygonPoints.length} 
                size="small" 
                sx={{
                  backgroundColor: '#4CAF50',
                  color: 'white'
                }}
              />
            </Box>

            {polygonArea > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  Area:
                </Typography>
                <Chip 
                  label={formatArea(polygonArea)}
                  size="small"
                  sx={{
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                />
              </Box>
            )}

            {polygonPerimeter > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  Perimeter:
                </Typography>
                <Chip 
                  label={formatDistance(polygonPerimeter)}
                  size="small"
                  sx={{
                    backgroundColor: '#388E3C',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                />
              </Box>
            )}

            {polygonPoints.length >= 3 && (
              <Typography variant="caption" sx={{ 
                color: theme.palette.text.secondary,
                fontStyle: 'italic',
                mt: 1
              }}>
                Polygon is complete and ready for analysis
              </Typography>
            )}
          </Stack>
        </Box>
      )}
    </Box>
  );
};

export default PolygonControls;
