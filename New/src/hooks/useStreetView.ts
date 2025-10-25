import { useState, useCallback } from "react";

export interface StreetViewPosition {
  lat: number;
  lng: number;
}

export interface UseStreetViewOptions {
  onOpen?: (position: StreetViewPosition) => void;
  onClose?: () => void;
  onError?: (error: string) => void;
}

/**
 * Custom hook for managing Google Street View functionality
 */
export function useStreetView(map: google.maps.Map | null, options: UseStreetViewOptions = {}) {
  const [streetViewOpen, setStreetViewOpen] = useState(false);
  const [streetViewPosition, setStreetViewPosition] = useState<StreetViewPosition | null>(null);

  /**
   * Toggle Street View on/off
   */
  const toggleStreetView = useCallback(() => {
    if (!map) {
      options.onError?.("Map not ready for Street View");
      return;
    }

    try {
      if (streetViewOpen) {
        // Close Street View
        const streetView = map.getStreetView();
        if (streetView) {
          streetView.setVisible(false);
          setStreetViewOpen(false);
          setStreetViewPosition(null);
          options.onClose?.();
        }
      } else {
        // Open Street View at current map center
        const center = map.getCenter();
        if (!center) {
          options.onError?.("Could not get map center for Street View");
          return;
        }

        const targetPosition = {
          lat: center.lat(),
          lng: center.lng()
        };

        const streetView = map.getStreetView();
        if (!streetView) {
          options.onError?.("Street View panorama not available");
          return;
        }

        // Set up Street View event listeners
        streetView.addListener('visible_changed', () => {
          const isVisible = streetView.getVisible();
          setStreetViewOpen(isVisible);

          if (!isVisible) {
            setStreetViewPosition(null);
            options.onClose?.();
          }
        });

        streetView.addListener('position_changed', () => {
          const position = streetView.getPosition();
          if (position) {
            const newPosition = {
              lat: position.lat(),
              lng: position.lng()
            };
            setStreetViewPosition(newPosition);
          }
        });

        // Set position and make visible
        streetView.setPosition(targetPosition);
        streetView.setVisible(true);
        setStreetViewOpen(true);
        setStreetViewPosition(targetPosition);
        options.onOpen?.(targetPosition);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown Street View error";
      options.onError?.(errorMessage);
      setStreetViewOpen(false);
    }
  }, [map, streetViewOpen, options]);

  /**
   * Open Street View at a specific position
   */
  const openStreetViewAt = useCallback((position: StreetViewPosition) => {
    if (!map) {
      options.onError?.("Map not ready for Street View");
      return;
    }

    try {
      const streetView = map.getStreetView();
      if (!streetView) {
        options.onError?.("Street View panorama not available");
        return;
      }

      streetView.setPosition(position);
      streetView.setVisible(true);
      setStreetViewOpen(true);
      setStreetViewPosition(position);
      options.onOpen?.(position);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown Street View error";
      options.onError?.(errorMessage);
    }
  }, [map, options]);

  /**
   * Close Street View
   */
  const closeStreetView = useCallback(() => {
    if (!map) return;

    try {
      const streetView = map.getStreetView();
      if (streetView) {
        streetView.setVisible(false);
        setStreetViewOpen(false);
        setStreetViewPosition(null);
        options.onClose?.();
      }
    } catch (error) {
      console.error("Error closing Street View:", error);
    }
  }, [map, options]);

  return {
    streetViewOpen,
    streetViewPosition,
    toggleStreetView,
    openStreetViewAt,
    closeStreetView
  };
}