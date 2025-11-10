import React from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  useTheme,
  alpha,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  ExpandMore,
  Timeline,
  TableChart
} from '@mui/icons-material';
import { formatDistance } from '../Utils/mapUtils';

/**
 * MeasurementDataDisplay component - Shows detailed measurement data
 */
const MeasurementDataDisplay = ({
  points,
  totalDistance,
  segmentDistances,
  showDebugLogs,
  logs
}) => {
  const theme = useTheme();

  if (points.length === 0 && logs.length === 0) {
    return null;
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Accordion defaultExpanded={false}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle2" sx={{ 
            color: theme.palette.text.secondary,
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
            <TableChart sx={{ fontSize: '18px', color: theme.palette.primary.main }} />
            Measurement Data
          </Typography>
        </AccordionSummary>
        
        <AccordionDetails>
          <Stack spacing={2}>
            {/* Summary Information */}
            {points.length > 0 && (
              <Box sx={{
                p: 2,
                backgroundColor: alpha(theme.palette.primary.main, 0.05),
                borderRadius: 2,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
              }}>
                <Typography variant="body2" sx={{ 
                  fontWeight: 'bold',
                  mb: 1,
                  color: theme.palette.primary.main
                }}>
                  📊 Summary
                </Typography>
                
                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2">Total Points:</Typography>
                    <Chip 
                      label={points.length} 
                      size="small" 
                      color="primary"
                      variant="outlined"
                    />
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2">Total Segments:</Typography>
                    <Chip 
                      label={segmentDistances.length} 
                      size="small" 
                      color="secondary"
                      variant="outlined"
                    />
                  </Box>
                  
                  {totalDistance > 0 && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Total Distance:</Typography>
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
                </Stack>
              </Box>
            )}

            {/* Points Table */}
            {points.length > 0 && (
              <Box>
                <Typography variant="body2" sx={{ 
                  fontWeight: 'bold',
                  mb: 1,
                  color: theme.palette.text.secondary
                }}>
                  📍 Points Coordinates
                </Typography>
                
                <TableContainer 
                  component={Paper} 
                  sx={{ 
                    maxHeight: 200,
                    border: `1px solid ${theme.palette.divider}`
                  }}
                >
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>
                          #
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>
                          Latitude
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>
                          Longitude
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {points.map((point, index) => (
                        <TableRow 
                          key={index}
                          sx={{ 
                            '&:nth-of-type(odd)': { 
                              backgroundColor: alpha(theme.palette.primary.main, 0.02) 
                            } 
                          }}
                        >
                          <TableCell>
                            <Chip 
                              label={String.fromCharCode(65 + index)} 
                              size="small"
                              sx={{
                                backgroundColor: '#FF5722',
                                color: 'white',
                                fontWeight: 'bold',
                                minWidth: '24px',
                                height: '20px',
                                fontSize: '10px'
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ fontFamily: 'monospace', fontSize: '12px' }}>
                            {point.lat.toFixed(6)}
                          </TableCell>
                          <TableCell sx={{ fontFamily: 'monospace', fontSize: '12px' }}>
                            {point.lng.toFixed(6)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}

            {/* Segments Table */}
            {segmentDistances.length > 0 && (
              <Box>
                <Typography variant="body2" sx={{ 
                  fontWeight: 'bold',
                  mb: 1,
                  color: theme.palette.text.secondary
                }}>
                  📏 Segment Distances
                </Typography>
                
                <TableContainer 
                  component={Paper} 
                  sx={{ 
                    maxHeight: 200,
                    border: `1px solid ${theme.palette.divider}`
                  }}
                >
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>
                          Segment
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>
                          Distance
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', backgroundColor: theme.palette.grey[50] }}>
                          Cumulative
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {segmentDistances.map((segment, index) => (
                        <TableRow 
                          key={segment.id || index}
                          sx={{ 
                            '&:nth-of-type(odd)': { 
                              backgroundColor: alpha(theme.palette.secondary.main, 0.02) 
                            } 
                          }}
                        >
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              {String.fromCharCode(64 + segment.from)} → {String.fromCharCode(64 + segment.to)}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={segment.formattedDistance || formatDistance(segment.distance)}
                              size="small"
                              sx={{
                                backgroundColor: '#2196F3',
                                color: 'white',
                                fontSize: '10px'
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={segment.formattedTotalDistance || formatDistance(segment.totalDistance)}
                              size="small"
                              sx={{
                                backgroundColor: '#FF5722',
                                color: 'white',
                                fontSize: '10px'
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}

            {/* Debug Logs */}
            {showDebugLogs && logs.length > 0 && (
              <Box>
                <Typography variant="body2" sx={{ 
                  fontWeight: 'bold',
                  mb: 1,
                  color: theme.palette.text.secondary,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}>
                  <Timeline sx={{ fontSize: '16px' }} />
                  Debug Logs
                </Typography>
                
                <Box sx={{
                  p: 1,
                  backgroundColor: theme.palette.grey[900],
                  borderRadius: 1,
                  maxHeight: 200,
                  overflow: 'auto',
                  fontFamily: 'monospace',
                  fontSize: '10px'
                }}>
                  {logs.slice(-20).map((log, index) => (
                    <Typography
                      key={index}
                      variant="caption"
                      sx={{
                        display: 'block',
                        color: log.includes('❌') ? '#f44336' : 
                               log.includes('✅') ? '#4CAF50' :
                               log.includes('⚠️') ? '#FF9800' :
                               log.includes('🔄') ? '#2196F3' :
                               theme.palette.grey[300],
                        fontFamily: 'monospace',
                        fontSize: '10px',
                        lineHeight: 1.2,
                        mb: 0.25
                      }}
                    >
                      {log}
                    </Typography>
                  ))}
                </Box>
                
                {logs.length > 20 && (
                  <Typography variant="caption" sx={{ 
                    color: theme.palette.text.secondary,
                    fontStyle: 'italic',
                    display: 'block',
                    mt: 0.5
                  }}>
                    Showing last 20 of {logs.length} log entries
                  </Typography>
                )}
              </Box>
            )}
          </Stack>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default MeasurementDataDisplay;
