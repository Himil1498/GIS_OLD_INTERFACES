/**
 * Utility for standardized boundary violation notifications
 */

export interface BoundaryViolationDetails {
  lat: number;
  lng: number;
  tool: string;
  action?: string;
}

/**
 * Dispatch a boundary violation notification
 */
export const notifyBoundaryViolation = (details: BoundaryViolationDetails) => {
  const { lat, lng, tool, action = 'place point' } = details;

  // Dispatch custom event for notification components
  const event = new CustomEvent('boundaryViolation', {
    detail: {
      lat,
      lng,
      tool,
      action,
      message: `Cannot ${action} outside India's geographical boundaries`
    }
  });

  window.dispatchEvent(event);

  // Log to console in development mode only
  if (process.env.NODE_ENV === 'development') {
    console.warn(
      `🚫 ${tool}: ${action} blocked outside India boundary at ${lat.toFixed(4)}, ${lng.toFixed(4)}`
    );
  }
};

/**
 * Show success notification for valid points
 */
export const notifyValidPoint = (details: BoundaryViolationDetails) => {
  const { lat, lng, tool } = details;

  // Log success in development mode only
  if (process.env.NODE_ENV === 'development') {
    console.log(
      `✅ ${tool}: Point validated inside India at ${lat.toFixed(4)}, ${lng.toFixed(4)}`
    );
  }
};

/**
 * Validation helper that includes notifications
 */
export const validatePointWithNotification = (
  lat: number,
  lng: number,
  tool: string,
  validateFn: (lat: number, lng: number) => boolean,
  action: string = 'place point'
): boolean => {
  const isValid = validateFn(lat, lng);

  if (!isValid) {
    notifyBoundaryViolation({ lat, lng, tool, action });
    return false;
  }

  notifyValidPoint({ lat, lng, tool });
  return true;
};