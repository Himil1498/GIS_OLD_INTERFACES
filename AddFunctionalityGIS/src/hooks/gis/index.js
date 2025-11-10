/**
 * GIS Custom Hooks
 * 
 * This module exports all custom hooks related to GIS functionality
 * for the Professional Dashboard application.
 */

export { useDebugLogs } from './useDebugLogs';
export { useMapControls } from './useMapControls';
export { useRegionControl } from './useRegionControl';
export { useResponsiveDesign } from './useResponsiveDesign';

// Re-export default exports as named exports for convenience
export { default as useDebugLogsDefault } from './useDebugLogs';
export { default as useMapControlsDefault } from './useMapControls';
export { default as useRegionControlDefault } from './useRegionControl';
export { default as useResponsiveDesignDefault } from './useResponsiveDesign';
