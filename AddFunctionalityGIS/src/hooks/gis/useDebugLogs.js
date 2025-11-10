import { useState, useCallback, useRef } from 'react';

/**
 * Custom hook for managing debug logs with real-time display
 * Provides centralized logging functionality with timestamps and log level colors
 */
export const useDebugLogs = (maxLogs = 50) => {
  const [debugLogs, setDebugLogs] = useState([]);
  const [showDebugLogs, setShowDebugLogs] = useState(false);
  const logIdCounter = useRef(0);

  /**
   * Add a new log entry with timestamp
   * @param {string} message - The log message
   * @param {string} level - Log level: 'info', 'success', 'warning', 'error'
   */
  const addLog = useCallback((message, level = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] ${message}`;
    
    // Console log for development
    console.log(logEntry);
    
    setDebugLogs(prev => {
      const newLogs = [...prev.slice(-(maxLogs - 1)), {
        id: logIdCounter.current++,
        message: logEntry,
        level,
        timestamp: Date.now()
      }];
      return newLogs;
    });
  }, [maxLogs]);

  /**
   * Clear all debug logs
   */
  const clearLogs = useCallback(() => {
    setDebugLogs([]);
    addLog('🧹 Debug logs cleared');
  }, [addLog]);

  /**
   * Toggle debug logs visibility
   */
  const toggleDebugLogs = useCallback(() => {
    setShowDebugLogs(prev => {
      const newValue = !prev;
      addLog(`🐛 Debug logs ${newValue ? 'enabled' : 'disabled'}`);
      return newValue;
    });
  }, [addLog]);

  /**
   * Get formatted logs for display
   * @param {number} count - Number of recent logs to return
   */
  const getRecentLogs = useCallback((count = 10) => {
    return debugLogs.slice(-count);
  }, [debugLogs]);

  /**
   * Get log color based on message content
   * @param {string} message - The log message
   */
  const getLogColor = useCallback((message) => {
    if (message.includes('❌')) return '#FF5722';
    if (message.includes('⚠️')) return '#FF9800';
    if (message.includes('✅')) return '#4CAF50';
    if (message.includes('🔍')) return '#2196F3';
    if (message.includes('📍')) return '#9C27B0';
    if (message.includes('📏')) return '#4CAF50';
    if (message.includes('🏦')) return '#FF9800';
    if (message.includes('🐛')) return '#00FF00';
    return '#00FF00'; // Default green
  }, []);

  /**
   * Export logs as JSON
   */
  const exportLogs = useCallback(() => {
    const exportData = {
      timestamp: new Date().toISOString(),
      logCount: debugLogs.length,
      logs: debugLogs.map(log => ({
        ...log,
        formattedTime: new Date(log.timestamp).toLocaleString()
      }))
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { 
      type: 'application/json' 
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `debug-logs-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    addLog('📤 Debug logs exported');
  }, [debugLogs, addLog]);

  /**
   * Filter logs by level or content
   * @param {string} filter - Filter criteria
   */
  const filterLogs = useCallback((filter) => {
    if (!filter) return debugLogs;
    
    return debugLogs.filter(log => 
      log.message.toLowerCase().includes(filter.toLowerCase()) ||
      log.level.toLowerCase().includes(filter.toLowerCase())
    );
  }, [debugLogs]);

  return {
    // State
    debugLogs,
    showDebugLogs,
    
    // Actions
    addLog,
    clearLogs,
    toggleDebugLogs,
    exportLogs,
    
    // Utilities
    getRecentLogs,
    getLogColor,
    filterLogs,
    
    // Stats
    logCount: debugLogs.length,
    hasLogs: debugLogs.length > 0
  };
};

export default useDebugLogs;
