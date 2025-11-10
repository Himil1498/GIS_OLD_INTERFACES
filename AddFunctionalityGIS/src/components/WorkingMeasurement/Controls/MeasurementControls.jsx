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
  Straighten,
  History
} from '@mui/icons-material';
import { formatDistance } from '../Utils/mapUtils';

/**
 * MeasurementControls component - Handles distance measurement controls
 */
const MeasurementControls = ({
  isDrawing,
  points,
  totalDistance,
  segmentDistances,
  onStartDrawing,
  onStopDrawing,
  onClearAll,
  onOpenSaveDialog,
  onOpenHistoryDialog,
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
          <Straighten sx={{ fontSize: '18px', color: '#FF5722' }} />
          Distance Measurement
        </Typography>

        <Stack direction="row" spacing={1}>
          {!isDrawing ? (
            <Tooltip title="Start measuring distances">
              <Button
                variant="contained"
                startIcon={<PlayArrow />}
                onClick={onStartDrawing}
                disabled={disabled}
                sx={{
                  backgroundColor: '#FF5722',
                  '&:hover': {
                    backgroundColor: '#E64A19',
                  },
                  flex: 1
                }}
              >
                Start
              </Button>
            </Tooltip>
          ) : (
            <Tooltip title="Stop measuring">
              <Button
                variant="contained"
                startIcon={<Stop />}
                onClick={onStopDrawing}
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

          <Tooltip title="Clear all measurements">
            <Button
              variant="outlined"
              startIcon={<Clear />}
              onClick={onClearAll}
              disabled={disabled || points.length === 0}
              sx={{
                borderColor: '#FF5722',
                color: '#FF5722',
                '&:hover': {
                  borderColor: '#E64A19',
                  backgroundColor: alpha('#FF5722', 0.1)
                }
              }}
            >
              Clear
            </Button>
          </Tooltip>
        </Stack>

        <Stack direction="row" spacing={1}>
          <Tooltip title="Save current measurement">
            <Button
              variant="outlined"
              startIcon={<Save />}
              onClick={onOpenSaveDialog}
              disabled={disabled || points.length < 2}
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

          <Tooltip title="View saved measurements">
            <Button
              variant="outlined"
              startIcon={<History />}
              onClick={onOpenHistoryDialog}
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
      {isDrawing && (
        <Box sx={{
          p: 2,
          backgroundColor: alpha('#FF5722', 0.1),
          borderRadius: 2,
          border: `1px solid ${alpha('#FF5722', 0.3)}`,
          mb: 2
        }}>
          <Typography variant="body2" sx={{ color: '#FF5722', fontWeight: 'bold' }}>
            📏 Drawing Mode Active
          </Typography>
          <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
            Click on the map to add measurement points
          </Typography>
        </Box>
      )}

      {/* Measurement Summary */}
      {points.length > 0 && (
        <Box sx={{
          p: 2,
          backgroundColor: alpha(theme.palette.primary.main, 0.05),
          borderRadius: 2,
          border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
        }}>
          <Stack spacing={1}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                Points:
              </Typography>
              <Chip 
                label={points.length} 
                size="small" 
                color="primary"
                variant="outlined"
              />
            </Box>

            {totalDistance > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  Total Distance:
                </Typography>
                <Chip 
                  label={formatDistance(totalDistance)}
                  size="small"
                  sx={{
                    backgroundColor: '#FF5722',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                />
              </Box>
            )}

            {segmentDistances.length > 0 && (
              <Box>
                <Typography variant="caption" sx={{ 
                  color: theme.palette.text.secondary,
                  display: 'block',
                  mb: 0.5
                }}>
                  Segments: {segmentDistances.length}
                </Typography>
                {segmentDistances.slice(-3).map((segment, index) => (
                  <Typography 
                    key={segment.id || index}
                    variant="caption" 
                    sx={{ 
                      color: theme.palette.text.secondary,
                      display: 'block',
                      fontSize: '10px'
                    }}
                  >
                    Segment {segment.from}-{segment.to}: {segment.formattedDistance}
                  </Typography>
                ))}
                {segmentDistances.length > 3 && (
                  <Typography variant="caption" sx={{ 
                    color: theme.palette.text.secondary,
                    fontStyle: 'italic'
                  }}>
                    ... and {segmentDistances.length - 3} more
                  </Typography>
                )}
              </Box>
            )}
          </Stack>
        </Box>
      )}
    </Box>
  );
};

export default MeasurementControls;
