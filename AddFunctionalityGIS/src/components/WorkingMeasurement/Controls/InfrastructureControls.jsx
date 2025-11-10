import React from 'react';
import {
  Box,
  Button,
  Typography,
  Stack,
  Switch,
  FormControlLabel,
  Tooltip,
  useTheme,
  alpha,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  CellTower,
  Router,
  CloudUpload,
  Settings,
  ExpandMore,
  Visibility,
  LocationOn
} from '@mui/icons-material';

/**
 * InfrastructureControls component - Handles infrastructure layer management
 */
const InfrastructureControls = ({
  showInfrastructure,
  showPopLayer,
  showSubPopLayer,
  showImportedLayer,
  enableBoundaryCheck,
  useDatabase,
  onToggleInfrastructure,
  onTogglePopLayer,
  onToggleSubPopLayer,
  onToggleImportedLayer,
  onToggleBoundaryCheck,
  onToggleDatabase,
  onFileImport,
  onShowManualEntry,
  onShowManageLocations,
  disabled = false
}) => {
  const theme = useTheme();

  const handleFileUpload = (event) => {
    if (onFileImport) {
      onFileImport(event);
    }
  };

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
            <CellTower sx={{ fontSize: '18px', color: '#2196F3' }} />
            Infrastructure Layers
          </Typography>
        </AccordionSummary>
        
        <AccordionDetails>
          <Stack spacing={2}>
            {/* Master Toggle */}
            <FormControlLabel
              control={
                <Switch
                  checked={showInfrastructure}
                  onChange={(e) => onToggleInfrastructure && onToggleInfrastructure(e.target.checked)}
                  disabled={disabled}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#2196F3',
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#2196F3',
                    },
                  }}
                />
              }
              label={
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  Show Infrastructure
                </Typography>
              }
            />

            {/* Layer Controls */}
            {showInfrastructure && (
              <Box sx={{
                pl: 2,
                borderLeft: `3px solid ${alpha('#2196F3', 0.3)}`,
                ml: 1
              }}>
                <Stack spacing={1.5}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={showPopLayer}
                        onChange={(e) => onTogglePopLayer && onTogglePopLayer(e.target.checked)}
                        disabled={disabled}
                        size="small"
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: '#FF6B35',
                          },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: '#FF6B35',
                          },
                        }}
                      />
                    }
                    label={
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Router sx={{ fontSize: '16px', color: '#FF6B35' }} />
                        <Typography variant="body2">POP Locations</Typography>
                      </Stack>
                    }
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        checked={showSubPopLayer}
                        onChange={(e) => onToggleSubPopLayer && onToggleSubPopLayer(e.target.checked)}
                        disabled={disabled}
                        size="small"
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: '#4CAF50',
                          },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: '#4CAF50',
                          },
                        }}
                      />
                    }
                    label={
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <CellTower sx={{ fontSize: '16px', color: '#4CAF50' }} />
                        <Typography variant="body2">Sub-POP Locations</Typography>
                      </Stack>
                    }
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        checked={showImportedLayer}
                        onChange={(e) => onToggleImportedLayer && onToggleImportedLayer(e.target.checked)}
                        disabled={disabled}
                        size="small"
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': {
                            color: '#9C27B0',
                          },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                            backgroundColor: '#9C27B0',
                          },
                        }}
                      />
                    }
                    label={
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <CloudUpload sx={{ fontSize: '16px', color: '#9C27B0' }} />
                        <Typography variant="body2">Imported Locations</Typography>
                      </Stack>
                    }
                  />
                </Stack>
              </Box>
            )}

            {/* File Import */}
            <Box sx={{
              p: 2,
              backgroundColor: alpha(theme.palette.secondary.main, 0.05),
              borderRadius: 2,
              border: `1px solid ${alpha(theme.palette.secondary.main, 0.2)}`
            }}>
              <Typography variant="body2" sx={{ 
                fontWeight: 'bold',
                mb: 1,
                color: theme.palette.secondary.main
              }}>
                📁 Import Data
              </Typography>
              
              <Stack spacing={1}>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<CloudUpload />}
                  disabled={disabled}
                  size="small"
                  sx={{
                    borderColor: theme.palette.secondary.main,
                    color: theme.palette.secondary.main,
                    '&:hover': {
                      borderColor: theme.palette.secondary.dark,
                      backgroundColor: alpha(theme.palette.secondary.main, 0.1)
                    }
                  }}
                >
                  Import File
                  <input
                    type="file"
                    hidden
                    accept=".kml,.kmz,.csv,.xlsx"
                    onChange={handleFileUpload}
                  />
                </Button>
                
                <Typography variant="caption" sx={{ 
                  color: theme.palette.text.secondary,
                  fontSize: '10px'
                }}>
                  Supports: KML, KMZ, CSV, XLSX files
                </Typography>
              </Stack>
            </Box>

            {/* Manual Location Management */}
            <Box sx={{
              p: 2,
              backgroundColor: alpha('#FF9800', 0.05),
              borderRadius: 2,
              border: `1px solid ${alpha('#FF9800', 0.2)}`
            }}>
              <Typography variant="body2" sx={{ 
                fontWeight: 'bold',
                mb: 1,
                color: '#FF9800'
              }}>
                📍 Manual Locations
              </Typography>
              
              <Stack direction="row" spacing={1}>
                <Tooltip title="Add location manually">
                  <Button
                    variant="outlined"
                    startIcon={<LocationOn />}
                    onClick={onShowManualEntry}
                    disabled={disabled}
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
                    Add
                  </Button>
                </Tooltip>

                <Tooltip title="Manage saved locations">
                  <Button
                    variant="outlined"
                    startIcon={<Settings />}
                    onClick={onShowManageLocations}
                    disabled={disabled}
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
                    Manage
                  </Button>
                </Tooltip>
              </Stack>
            </Box>

            {/* Settings */}
            <Box sx={{
              p: 2,
              backgroundColor: alpha(theme.palette.info.main, 0.05),
              borderRadius: 2,
              border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`
            }}>
              <Typography variant="body2" sx={{ 
                fontWeight: 'bold',
                mb: 1,
                color: theme.palette.info.main
              }}>
                ⚙️ Settings
              </Typography>
              
              <Stack spacing={1}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={enableBoundaryCheck}
                      onChange={(e) => onToggleBoundaryCheck && onToggleBoundaryCheck(e.target.checked)}
                      disabled={disabled}
                      size="small"
                      sx={{
                        '& .MuiSwitch-switchBase.Mui-checked': {
                          color: theme.palette.info.main,
                        },
                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                          backgroundColor: theme.palette.info.main,
                        },
                      }}
                    />
                  }
                  label={
                    <Typography variant="caption">
                      Enable India Boundary Check
                    </Typography>
                  }
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={useDatabase}
                      onChange={(e) => onToggleDatabase && onToggleDatabase(e.target.checked)}
                      disabled={disabled}
                      size="small"
                      sx={{
                        '& .MuiSwitch-switchBase.Mui-checked': {
                          color: theme.palette.info.main,
                        },
                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                          backgroundColor: theme.palette.info.main,
                        },
                      }}
                    />
                  }
                  label={
                    <Typography variant="caption">
                      Use Database Storage
                    </Typography>
                  }
                />
              </Stack>
            </Box>
          </Stack>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default InfrastructureControls;
