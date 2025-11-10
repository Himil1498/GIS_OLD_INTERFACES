import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  InputAdornment,
  Alert,
  Fade
} from "@mui/material";
import { 
  Save as SaveIcon,
  Crop as PolygonIcon,
  Warning as WarningIcon
} from "@mui/icons-material";
import { useState, useEffect } from "react";

export default function SavePolygonDialog({ open, onClose, onSave }) {
  const [polygonName, setPolygonName] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setPolygonName("");
      setError("");
      setIsLoading(false);
    }
  }, [open]);

  const validateName = (name) => {
    if (!name.trim()) {
      return "Polygon name is required";
    }
    if (name.trim().length < 2) {
      return "Polygon name must be at least 2 characters long";
    }
    if (name.trim().length > 50) {
      return "Polygon name must be less than 50 characters";
    }
    if (!/^[a-zA-Z0-9\s\-_]+$/.test(name.trim())) {
      return "Polygon name can only contain letters, numbers, spaces, hyphens, and underscores";
    }
    return "";
  };

  const handleSave = async () => {
    const trimmedName = polygonName.trim();
    const validationError = validateName(trimmedName);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setError("");
    
    try {
      await onSave(trimmedName);
      setPolygonName("");
      setError("");
    } catch (err) {
      setError("Failed to save polygon. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (isLoading) return; // Prevent closing while saving
    setPolygonName("");
    setError("");
    onClose();
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setPolygonName(value);
    
    // Clear error when user starts typing
    if (error) {
      setError("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !error && polygonName.trim()) {
      handleSave();
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
        }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <PolygonIcon color="primary" sx={{ fontSize: 28 }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
              Save Polygon
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Give your polygon a meaningful name for easy identification
            </Typography>
          </Box>
        </Box>
      </DialogTitle>
      
      <DialogContent sx={{ pt: 2 }}>
        <TextField
          autoFocus
          margin="dense"
          label="Polygon Name"
          placeholder="e.g., My Survey Area, Property Boundary..."
          fullWidth
          variant="outlined"
          value={polygonName}
          onChange={handleNameChange}
          onKeyPress={handleKeyPress}
          error={!!error}
          helperText={error || `${polygonName.length}/50 characters`}
          disabled={isLoading}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PolygonIcon color="action" />
              </InputAdornment>
            ),
            sx: {
              borderRadius: 2
            }
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              '&:hover fieldset': {
                borderColor: 'primary.main'
              }
            }
          }}
        />
        
        {error && (
          <Fade in={!!error}>
            <Alert 
              severity="warning" 
              icon={<WarningIcon />}
              sx={{ 
                mt: 2, 
                borderRadius: 2,
                '& .MuiAlert-message': {
                  fontSize: '0.875rem'
                }
              }}
            >
              {error}
            </Alert>
          </Fade>
        )}
      </DialogContent>
      
      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button 
          onClick={handleClose}
          disabled={isLoading}
          sx={{
            textTransform: 'none',
            borderRadius: 2,
            px: 3
          }}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSave} 
          variant="contained" 
          color="primary"
          disabled={!polygonName.trim() || !!error || isLoading}
          startIcon={<SaveIcon />}
          sx={{
            textTransform: 'none',
            borderRadius: 2,
            px: 3,
            boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
            '&:hover': {
              boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)'
            }
          }}
        >
          {isLoading ? 'Saving...' : 'Save Polygon'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
