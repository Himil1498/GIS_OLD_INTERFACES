import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Typography,
  Box,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  useTheme
} from '@mui/material';
import {
  History,
  Delete,
  Visibility,
  Close
} from '@mui/icons-material';
import { formatDistance } from '../Utils/mapUtils';

/**
 * HistoryMeasurementDialog component - Dialog for viewing and managing saved measurements
 */
const HistoryMeasurementDialog = ({
  open,
  savedMeasurements,
  onClose,
  onLoadMeasurement,
  onDeleteMeasurement
}) => {
  const theme = useTheme();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        backgroundColor: theme.palette.secondary.main,
        color: 'white'
      }}>
        <History />
        Measurement History
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        {(!savedMeasurements || savedMeasurements.length === 0) ? (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              No saved measurements found.
            </Typography>
          </Box>
        ) : (
          <TableContainer component={Paper}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>Points</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>Distance</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {savedMeasurements.map((m, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{m.name}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={m.points?.length || 0} size="small" color="primary" />
                    </TableCell>
                    <TableCell>
                      <Chip label={formatDistance(m.totalDistance || 0)} size="small" sx={{ backgroundColor: '#FF5722', color: 'white' }} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>{m.date}</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button 
                          variant="outlined"
                          size="small"
                          startIcon={<Visibility />}
                          onClick={() => onLoadMeasurement && onLoadMeasurement(m)}
                        >
                          Load
                        </Button>
                        <IconButton 
                          color="error"
                          size="small"
                          onClick={() => onDeleteMeasurement && onDeleteMeasurement(m)}
                        >
                          <Delete />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} startIcon={<Close />}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default HistoryMeasurementDialog;

