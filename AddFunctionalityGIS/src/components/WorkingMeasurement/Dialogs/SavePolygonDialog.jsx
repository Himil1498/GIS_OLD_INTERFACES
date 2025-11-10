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
  Close,
  Crop
} from '@mui/icons-material';
import { formatArea, formatDistance } from '../Utils/mapUtils';

/**
 * SavePolygonDialog component - Dialog for saving polygon measurements
 */
const SavePolygonDialog = ({
  open,
  polygonName,
  polygonPoints,
  polygonArea,
  polygonPerimeter,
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
        backgroundColor: '#4CAF50',
        color: 'white'
      }}>
        <Crop />
        Save Polygon Measurement
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        <Stack spacing={3}>
          {/* Name Input */}
          <TextField
            autoFocus
            label="Polygon Name"
            fullWidth
            value={polygonName}
            onChange={handleNameChange}
            placeholder="Enter a name for this polygon"
            helperText="Give your polygon a descriptive name"
          />

          {/* Polygon Summary */}
          <Box sx={{
            p: 2,
            backgroundColor: theme.palette.grey[50],
            borderRadius: 2,
            border: `1px solid ${theme.palette.divider}`
          }}>
            <Typography variant="subtitle2" sx={{ 
              fontWeight: 'bold',
              mb: 2,
              color: '#4CAF50'
            }}>
              🔶 Polygon Summary
            </Typography>

            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2">Total Vertices:</Typography>
                <Chip 
                  label={polygonPoints?.length || 0} 
                  size="small" 
                  sx={{
                    backgroundColor: '#4CAF50',
                    color: 'white'
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Area:</Typography>
                <Chip 
                  label={polygonArea ? formatArea(polygonArea) : '0 m²'}
                  sx={{
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Perimeter:</Typography>
                <Chip 
                  label={polygonPerimeter ? formatDistance(polygonPerimeter) : '0 m'}
                  sx={{
                    backgroundColor: '#388E3C',
                    color: 'white',
                    fontWeight: 'bold'
                  }}
                />
              </Box>
            </Stack>
          </Box>

          {/* Vertices Preview */}
          {polygonPoints && polygonPoints.length > 0 && (
            <Box sx={{
              p: 2,
              backgroundColor: '#4CAF50' + '10',
              borderRadius: 2,
              border: `1px solid #4CAF50`
            }}>
              <Typography variant="subtitle2" sx={{ 
                fontWeight: 'bold',
                mb: 1,
                color: '#4CAF50'
              }}>
                📍 Vertices to Save
              </Typography>
              
              <Stack spacing={0.5}>
                {polygonPoints.slice(0, 5).map((point, index) => (
                  <Typography key={index} variant="caption" sx={{ 
                    fontFamily: 'monospace',
                    fontSize: '11px'
                  }}>
                    V{index + 1}: {point.lat.toFixed(6)}, {point.lng.toFixed(6)}
                  </Typography>
                ))}
                {polygonPoints.length > 5 && (
                  <Typography variant="caption" sx={{ 
                    fontStyle: 'italic',
                    color: theme.palette.text.secondary
                  }}>
                    ... and {polygonPoints.length - 5} more vertices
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
              💾 <strong>Save Location:</strong> Your polygon will be saved locally in your browser's storage. 
              You can access and edit it later from the History dialog.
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
          disabled={!polygonName?.trim()}
          sx={{
            backgroundColor: '#4CAF50',
            '&:hover': {
              backgroundColor: '#388E3C'
            }
          }}
        >
          Save Polygon
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SavePolygonDialog;
