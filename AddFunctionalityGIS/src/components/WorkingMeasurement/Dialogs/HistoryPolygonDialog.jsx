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
  Close,
  Crop
} from '@mui/icons-material';
import { formatArea, formatDistance } from '../Utils/mapUtils';

/**
 * HistoryPolygonDialog component - Dialog for viewing and managing saved polygons
 */
const HistoryPolygonDialog = ({
  open,
  savedPolygons,
  onClose,
  onLoadPolygon,
  onDeletePolygon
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
        backgroundColor: '#4CAF50',
        color: 'white'
      }}>
        <Crop />
        Polygon History
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        {(!savedPolygons || savedPolygons.length === 0) ? (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              No saved polygons found.
            </Typography>
          </Box>
        ) : (
          <TableContainer component={Paper}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>Vertices</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>Area</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>Perimeter</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {savedPolygons.map((polygon, index) => (
                  <TableRow key={polygon.key || index}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{polygon.name}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={polygon.points?.length || 0} 
                        size="small" 
                        sx={{
                          backgroundColor: '#4CAF50',
                          color: 'white'
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={formatArea(polygon.area || 0)} 
                        size="small" 
                        sx={{ 
                          backgroundColor: '#4CAF50', 
                          color: 'white',
                          fontSize: '10px'
                        }} 
                      />
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={formatDistance(polygon.perimeter || 0)} 
                        size="small" 
                        sx={{ 
                          backgroundColor: '#388E3C', 
                          color: 'white',
                          fontSize: '10px'
                        }} 
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                        {polygon.date}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button 
                          variant="outlined"
                          size="small"
                          startIcon={<Visibility />}
                          onClick={() => onLoadPolygon && onLoadPolygon(polygon)}
                          sx={{
                            borderColor: '#4CAF50',
                            color: '#4CAF50',
                            '&:hover': {
                              borderColor: '#388E3C',
                              backgroundColor: 'rgba(76, 175, 80, 0.1)'
                            }
                          }}
                        >
                          Load
                        </Button>
                        <IconButton 
                          color="error"
                          size="small"
                          onClick={() => onDeletePolygon && onDeletePolygon(polygon)}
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
        <Button 
          onClick={onClose} 
          startIcon={<Close />}
          sx={{ color: theme.palette.text.secondary }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default HistoryPolygonDialog;
