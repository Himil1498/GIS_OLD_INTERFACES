import React, { useState, useEffect, useRef } from 'react';
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Chip,
  Collapse,
  Box,
  Divider,
  Tooltip,
  Button,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select
} from '@mui/material';
import {
  ExpandLess,
  ExpandMore,
  Clear,
  Download,
  FilterList,
  Visibility,
  VisibilityOff,
  Search,
  Close
} from '@mui/icons-material';

/**
 * Debug Logs Overlay Component
 * Displays live debug logs on the map with filtering and export capabilities
 */
const DebugLogsOverlay = ({ 
  logs = [],
  visible = true,
  onClear = () => {},
  onExport = () => {},
  onToggleVisibility = () => {},
  position = 'bottomLeft',
  maxHeight = 300,
  maxWidth = 400,
  autoScroll = true
}) => {
  const [expanded, setExpanded] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [showTimestamps, setShowTimestamps] = useState(true);
  const logsEndRef = useRef(null);
  const containerRef = useRef(null);

  // Available log levels for filtering
  const logLevels = ['ALL', 'INFO', 'WARNING', 'ERROR', 'SUCCESS'];

  // Position styles
  const getPositionStyle = () => {
    const positions = {
      topLeft: { top: 16, left: 16 },
      topRight: { top: 16, right: 16 },
      bottomLeft: { bottom: 16, left: 16 },
      bottomRight: { bottom: 16, right: 16 },
      topCenter: { top: 16, left: '50%', transform: 'translateX(-50%)' },
      bottomCenter: { bottom: 16, left: '50%', transform: 'translateX(-50%)' }
    };
    return positions[position] || positions.bottomLeft;
  };

  // Get log level from log message (based on emoji/content)
  const getLogLevel = (message) => {
    if (message.includes('❌') || message.includes('error') || message.includes('Error')) return 'ERROR';
    if (message.includes('⚠️') || message.includes('warning') || message.includes('Warning')) return 'WARNING';
    if (message.includes('✅') || message.includes('✨') || message.includes('success') || message.includes('Success')) return 'SUCCESS';
    return 'INFO';
  };

  // Get color for log level
  const getLevelColor = (level) => {
    const colors = {
      ERROR: '#f44336',
      WARNING: '#ff9800',
      SUCCESS: '#4caf50',
      INFO: '#2196f3'
    };
    return colors[level] || colors.INFO;
  };

  // Filter logs based on search and level
  const filteredLogs = logs.filter(log => {
    const matchesSearch = !searchQuery || 
      log.message.toLowerCase().includes(searchQuery.toLowerCase());
    
    const logLevel = getLogLevel(log.message);
    const matchesLevel = levelFilter === 'ALL' || logLevel === levelFilter;
    
    return matchesSearch && matchesLevel;
  });

  // Auto-scroll to bottom when new logs are added
  useEffect(() => {
    if (autoScroll && expanded && logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [filteredLogs, expanded, autoScroll]);

  // Format timestamp
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  // Handle export logs
  const handleExport = () => {
    const exportData = {
      exportedAt: new Date().toISOString(),
      totalLogs: logs.length,
      filteredLogs: filteredLogs.length,
      filters: {
        search: searchQuery,
        level: levelFilter
      },
      logs: filteredLogs.map(log => ({
        timestamp: log.timestamp,
        message: log.message,
        level: getLogLevel(log.message)
      }))
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `debug-logs-${new Date().getTime()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    if (onExport) onExport(exportData);
  };

  if (!visible) {
    return (
      <Box
        sx={{
          position: 'fixed',
          ...getPositionStyle(),
          zIndex: 1000,
        }}
      >
        <Tooltip title="Show Debug Logs">
          <IconButton
            onClick={onToggleVisibility}
            sx={{
              backgroundColor: 'rgba(33, 150, 243, 0.9)',
              color: 'white',
              '&:hover': {
                backgroundColor: 'rgba(33, 150, 243, 1)',
              },
            }}
            size="small"
          >
            <Visibility />
          </IconButton>
        </Tooltip>
      </Box>
    );
  }

  return (
    <Paper
      ref={containerRef}
      elevation={8}
      sx={{
        position: 'fixed',
        ...getPositionStyle(),
        maxWidth,
        minWidth: 300,
        zIndex: 1000,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 1,
          backgroundColor: 'rgba(33, 150, 243, 0.1)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            Debug Logs
          </Typography>
          <Chip
            label={filteredLogs.length}
            size="small"
            color="primary"
            variant="outlined"
            sx={{ minWidth: 45 }}
          />
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip title={filterOpen ? "Close Filters" : "Open Filters"}>
            <IconButton
              size="small"
              onClick={() => setFilterOpen(!filterOpen)}
              color={filterOpen ? "primary" : "default"}
            >
              {filterOpen ? <Close /> : <FilterList />}
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Clear Logs">
            <IconButton size="small" onClick={onClear}>
              <Clear />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Export Logs">
            <IconButton size="small" onClick={handleExport}>
              <Download />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Hide Debug Logs">
            <IconButton size="small" onClick={onToggleVisibility}>
              <VisibilityOff />
            </IconButton>
          </Tooltip>
          
          <Tooltip title={expanded ? "Collapse" : "Expand"}>
            <IconButton size="small" onClick={() => setExpanded(!expanded)}>
              {expanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Filters */}
      <Collapse in={filterOpen}>
        <Box sx={{ p: 2, backgroundColor: 'rgba(0, 0, 0, 0.02)' }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
            sx={{ mb: 2 }}
          />
          
          <FormControl size="small" sx={{ minWidth: 120, mr: 2 }}>
            <InputLabel>Level Filter</InputLabel>
            <Select
              value={levelFilter}
              label="Level Filter"
              onChange={(e) => setLevelFilter(e.target.value)}
            >
              {logLevels.map((level) => (
                <MenuItem key={level} value={level}>
                  {level}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <Button
            size="small"
            variant="outlined"
            onClick={() => setShowTimestamps(!showTimestamps)}
          >
            {showTimestamps ? 'Hide Times' : 'Show Times'}
          </Button>
        </Box>
      </Collapse>

      {/* Logs List */}
      <Collapse in={expanded}>
        <Box
          sx={{
            maxHeight,
            overflow: 'auto',
            '&::-webkit-scrollbar': {
              width: '6px',
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: 'rgba(0, 0, 0, 0.1)',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              borderRadius: '3px',
            },
          }}
        >
          {filteredLogs.length === 0 ? (
            <Box sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
              <Typography variant="body2">
                {logs.length === 0 ? 'No logs yet' : 'No logs match filters'}
              </Typography>
            </Box>
          ) : (
            <List dense sx={{ py: 0 }}>
              {filteredLogs.map((log, index) => {
                const logLevel = getLogLevel(log.message);
                const levelColor = getLevelColor(logLevel);
                
                return (
                  <React.Fragment key={index}>
                    <ListItem
                      sx={{
                        py: 0.5,
                        px: 1,
                        '&:hover': {
                          backgroundColor: 'rgba(0, 0, 0, 0.04)',
                        },
                      }}
                    >
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                backgroundColor: levelColor,
                                flexShrink: 0,
                              }}
                            />
                            <Typography
                              variant="body2"
                              sx={{
                                wordBreak: 'break-word',
                                lineHeight: 1.4,
                                flex: 1,
                              }}
                            >
                              {log.message}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          showTimestamps && (
                            <Typography
                              variant="caption"
                              sx={{
                                color: 'text.secondary',
                                fontFamily: 'monospace',
                                fontSize: '0.7rem',
                                ml: 2,
                              }}
                            >
                              {formatTimestamp(log.timestamp)}
                            </Typography>
                          )
                        }
                      />
                    </ListItem>
                    {index < filteredLogs.length - 1 && (
                      <Divider variant="middle" component="li" />
                    )}
                  </React.Fragment>
                );
              })}
              <div ref={logsEndRef} />
            </List>
          )}
        </Box>
      </Collapse>

      {/* Quick stats footer when collapsed */}
      {!expanded && (
        <Box
          sx={{
            p: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.02)',
            borderTop: '1px solid rgba(0, 0, 0, 0.12)',
            textAlign: 'center',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            {filteredLogs.length} of {logs.length} logs
            {searchQuery && ` | Searching: "${searchQuery}"`}
            {levelFilter !== 'ALL' && ` | Level: ${levelFilter}`}
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default DebugLogsOverlay;
