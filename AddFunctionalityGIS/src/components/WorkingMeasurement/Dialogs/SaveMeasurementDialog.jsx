import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
  Box,
  Chip,
  useTheme
} from '@mui/material';
import {
  Save,
  Close
} from '@mui/icons-material';
import { formatDistance } from '../Utils/mapUtils';

/**
 * SaveMeasurementDialog component - Dialog for saving distance measurements
 */
const SaveMeasurementDialog = ({
  open,
  measurementName,
  points,
  totalDistance,
  segmentDistances,
  onClose,
  onSave,
  onNameChange
}) => {
  const theme = useTheme();

  const handleSave = () => {
    if (onSave) {
      onSave();
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  const handleNameChange = (event) => {
    if (onNameChange) {
      onNameChange(event.target.value);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        backgroundColor: theme.palette.primary.main,
        color: 'white'
      }}>
        <Save />
        Save Distance Measurement
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        <Stack spacing={3}>
          {/* Name Input */}
          <TextField
            autoFocus
            label="Measurement Name"
            fullWidth
            value={measurementName}
            onChange={handleNameChange}
            placeholder="Enter a name for this measurement"
            helperText="Give your measurement a descriptive name"
          />

          {/* Measurement Summary */}
          <Box sx={{
            p: 2,
            backgroundColor: theme.palette.grey[50],
            borderRadius: 2,
            border: `1px solid ${theme.palette.divider}`
          }}>
            <Typography variant="subtitle2" sx={{ 
              fontWeight: 'bold',
              mb: 2,
              color: theme.palette.primary.main
            }}>
              📊 Measurement Summary
            </Typography>

            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2">Total Points:</Typography>
                <Chip 
                  label={points?.length || 0} 
                  size="small" 
                  color="primary"
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2">Total Segments:</Typography>
                <Chip 
                  label={segmentDistances?.length || 0} 
                  size="small" 
                  color="secondary"
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Total Distance:</Typography>
                <Chip 
                  label={totalDistance ? formatDistance(totalDistance) : '0 m'}
                  sx={{
                    backgroundColor: '#FF5722',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                />
              </Box>
            </Stack>
          </Box>

          {/* Points Preview */}
          {points && points.length > 0 && (
            <Box sx={{
              p: 2,
              backgroundColor: theme.palette.info.light + '10',
              borderRadius: 2,
              border: `1px solid ${theme.palette.info.light}`
            }}>
              <Typography variant="subtitle2" sx={{ 
                fontWeight: 'bold',
                mb: 1,
                color: theme.palette.info.main
              }}>
                📍 Points to Save
              </Typography>
              
              <Stack spacing={0.5}>
                {points.slice(0, 5).map((point, index) => (
                  <Typography key={index} variant="caption" sx={{ 
                    fontFamily: 'monospace',
                    fontSize: '11px'
                  }}>
                    {String.fromCharCode(65 + index)}: {point.lat.toFixed(6)}, {point.lng.toFixed(6)}
                  </Typography>
                ))}
                {points.length > 5 && (
                  <Typography variant="caption" sx={{ 
                    fontStyle: 'italic',
                    color: theme.palette.text.secondary
                  }}>
                    ... and {points.length - 5} more points
                  </Typography>
                )}
              </Stack>
            </Box>
          )}

          {/* Save Information */}
          <Box sx={{
            p: 2,
            backgroundColor: theme.palette.warning.light + '10',
            borderRadius: 2,
            border: `1px solid ${theme.palette.warning.light}`
          }}>
            <Typography variant="body2" sx={{ 
              color: theme.palette.warning.dark,
              fontSize: '12px'
            }}>
              💾 <strong>Save Location:</strong> Your measurement will be saved locally in your browser's storage. 
              You can access it later from the History dialog.
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button
          onClick={handleClose}
          startIcon={<Close />}
          sx={{ color: theme.palette.text.secondary }}
        >
          Cancel
        </Button>
        
        <Button
          onClick={handleSave}
          variant="contained"
          startIcon={<Save />}
          disabled={!measurementName?.trim()}
          sx={{
            backgroundColor: '#4CAF50',
            '&:hover': {
              backgroundColor: '#388E3C'
            }
          }}
        >
          Save Measurement
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SaveMeasurementDialog;
