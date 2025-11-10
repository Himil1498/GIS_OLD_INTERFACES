import { useState, useEffect, useCallback, useMemo } from 'react';

// Breakpoint constants
const BREAKPOINTS = {
  xs: 0,
  sm: 600,
  md: 960,
  lg: 1280,
  xl: 1920
};

/**
 * Custom hook for managing responsive design and mobile interactions
 * Handles screen size detection, sidebar management, and responsive UI states
 */
export const useResponsiveDesign = (addLog) => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800
  });
  
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarPinned, setSidebarPinned] = useState(true);
  const [orientation, setOrientation] = useState('landscape');
  const [touchDevice, setTouchDevice] = useState(false);

  // Current breakpoint based on window width
  const currentBreakpoint = useMemo(() => {
    const width = windowSize.width;
    if (width >= BREAKPOINTS.xl) return 'xl';
    if (width >= BREAKPOINTS.lg) return 'lg';
    if (width >= BREAKPOINTS.md) return 'md';
    if (width >= BREAKPOINTS.sm) return 'sm';
    return 'xs';
  }, [windowSize.width]);

  // Device detection
  const isMobile = useMemo(() => {
    return currentBreakpoint === 'xs' || currentBreakpoint === 'sm';
  }, [currentBreakpoint]);

  const isTablet = useMemo(() => {
    return currentBreakpoint === 'md';
  }, [currentBreakpoint]);

  const isDesktop = useMemo(() => {
    return currentBreakpoint === 'lg' || currentBreakpoint === 'xl';
  }, [currentBreakpoint]);

  // Responsive sidebar width
  const sidebarWidth = useMemo(() => {
    if (!sidebarOpen) return 0;
    
    switch (currentBreakpoint) {
      case 'xs': return 280; // Full width on mobile when open
      case 'sm': return 300;
      case 'md': return 320;
      case 'lg': return 350;
      case 'xl': return 380;
      default: return 320;
    }
  }, [currentBreakpoint, sidebarOpen]);

  // Map container margins based on sidebar state
  const mapContainerStyle = useMemo(() => {
    const baseStyle = {
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      height: '100vh'
    };

    if (isMobile) {
      // On mobile, sidebar overlays the map
      return {
        ...baseStyle,
        marginLeft: 0,
        width: '100vw'
      };
    } else {
      // On desktop/tablet, sidebar pushes map content
      return {
        ...baseStyle,
        marginLeft: sidebarOpen && sidebarPinned ? `${sidebarWidth}px` : 0,
        width: sidebarOpen && sidebarPinned ? `calc(100vw - ${sidebarWidth}px)` : '100vw'
      };
    }
  }, [isMobile, sidebarOpen, sidebarPinned, sidebarWidth]);

  // Sidebar container styles
  const sidebarContainerStyle = useMemo(() => {
    const baseStyle = {
      transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      width: `${sidebarWidth}px`,
      zIndex: isMobile ? 1300 : 1200, // Higher z-index on mobile for overlay
      backgroundColor: '#fff',
      boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
    };

    if (!sidebarOpen) {
      return {
        ...baseStyle,
        transform: `translateX(-${sidebarWidth}px)`,
        width: '0px'
      };
    }

    return baseStyle;
  }, [sidebarOpen, sidebarWidth, isMobile]);

  // Handle window resize
  const handleResize = useCallback(() => {
    const newSize = {
      width: window.innerWidth,
      height: window.innerHeight
    };
    setWindowSize(newSize);

    // Auto-close sidebar on mobile when resizing to mobile view
    const newBreakpoint = newSize.width >= BREAKPOINTS.lg ? 'lg' :
                          newSize.width >= BREAKPOINTS.md ? 'md' :
                          newSize.width >= BREAKPOINTS.sm ? 'sm' : 'xs';
    
    const newIsMobile = newBreakpoint === 'xs' || newBreakpoint === 'sm';
    
    // Auto-manage sidebar based on screen size
    if (newIsMobile && sidebarPinned) {
      setSidebarPinned(false);
      setSidebarOpen(false);
      addLog('📱 Switched to mobile view - sidebar unpinned');
    } else if (!newIsMobile && !sidebarPinned) {
      setSidebarPinned(true);
      setSidebarOpen(true);
      addLog('🖥️ Switched to desktop view - sidebar pinned');
    }
  }, [sidebarPinned, addLog]);

  // Handle orientation change
  const handleOrientationChange = useCallback(() => {
    setTimeout(() => {
      const newOrientation = window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
      setOrientation(newOrientation);
      addLog(`📱 Orientation changed to ${newOrientation}`);
      
      // Trigger resize to update layout
      handleResize();
    }, 100); // Small delay to ensure correct dimensions
  }, [handleResize, addLog]);

  // Detect touch device
  const detectTouchDevice = useCallback(() => {
    const hasTouch = 'ontouchstart' in window || 
                     navigator.maxTouchPoints > 0 || 
                     navigator.msMaxTouchPoints > 0;
    setTouchDevice(hasTouch);
    return hasTouch;
  }, []);

  // Toggle sidebar
  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => {
      const newState = !prev;
      addLog(`${newState ? '📂' : '📁'} Sidebar ${newState ? 'opened' : 'closed'}`);
      return newState;
    });
  }, [addLog]);

  // Toggle sidebar pinned state
  const toggleSidebarPin = useCallback(() => {
    if (isMobile) {
      addLog('📌 Pin/unpin not available on mobile');
      return;
    }
    
    setSidebarPinned(prev => {
      const newState = !prev;
      addLog(`📌 Sidebar ${newState ? 'pinned' : 'unpinned'}`);
      
      // If unpinning, close the sidebar
      if (!newState) {
        setSidebarOpen(false);
      }
      
      return newState;
    });
  }, [isMobile, addLog]);

  // Close sidebar overlay (mobile)
  const closeSidebarOverlay = useCallback(() => {
    if (isMobile && sidebarOpen) {
      setSidebarOpen(false);
      addLog('📁 Sidebar overlay closed');
    }
  }, [isMobile, sidebarOpen, addLog]);

  // Open sidebar temporarily (when unpinned)
  const openSidebarTemporary = useCallback(() => {
    if (!sidebarPinned) {
      setSidebarOpen(true);
      addLog('📂 Sidebar opened temporarily');
    }
  }, [sidebarPinned, addLog]);

  // Get responsive grid props for Material-UI Grid
  const getGridProps = useCallback((desktopSize = 12, tabletSize = 12, mobileSize = 12) => {
    return {
      xs: mobileSize,
      sm: mobileSize,
      md: tabletSize,
      lg: desktopSize,
      xl: desktopSize
    };
  }, []);

  // Get responsive spacing
  const getSpacing = useCallback(() => {
    switch (currentBreakpoint) {
      case 'xs': return 1;
      case 'sm': return 2;
      case 'md': return 3;
      case 'lg': return 4;
      case 'xl': return 4;
      default: return 2;
    }
  }, [currentBreakpoint]);

  // Get responsive font sizes
  const getFontSizes = useCallback(() => {
    const base = {
      xs: { h1: '1.5rem', h2: '1.3rem', h3: '1.1rem', body1: '0.875rem', caption: '0.75rem' },
      sm: { h1: '1.75rem', h2: '1.5rem', h3: '1.25rem', body1: '0.875rem', caption: '0.75rem' },
      md: { h1: '2rem', h2: '1.75rem', h3: '1.5rem', body1: '1rem', caption: '0.875rem' },
      lg: { h1: '2.25rem', h2: '2rem', h3: '1.75rem', body1: '1rem', caption: '0.875rem' },
      xl: { h1: '2.5rem', h2: '2.25rem', h3: '2rem', body1: '1rem', caption: '0.875rem' }
    };
    return base[currentBreakpoint] || base.md;
  }, [currentBreakpoint]);

  // Check if screen is in portrait mode
  const isPortrait = useMemo(() => {
    return orientation === 'portrait';
  }, [orientation]);

  // Check if device has small screen
  const isSmallScreen = useMemo(() => {
    return windowSize.width < 768 || windowSize.height < 600;
  }, [windowSize]);

  // Get optimal overlay positions for current screen size
  const getOverlayPositions = useCallback(() => {
    const positions = {
      topLeft: { top: 16, left: 16 },
      topRight: { top: 16, right: 16 },
      bottomLeft: { bottom: 16, left: 16 },
      bottomRight: { bottom: 16, right: 16 },
      topCenter: { top: 16, left: '50%', transform: 'translateX(-50%)' },
      bottomCenter: { bottom: 16, left: '50%', transform: 'translateX(-50%)' }
    };

    // Adjust for mobile
    if (isMobile) {
      const mobileAdjust = 8;
      Object.keys(positions).forEach(key => {
        if (positions[key].top) positions[key].top = mobileAdjust;
        if (positions[key].bottom) positions[key].bottom = mobileAdjust;
        if (positions[key].left && typeof positions[key].left === 'number') {
          positions[key].left = mobileAdjust;
        }
        if (positions[key].right) positions[key].right = mobileAdjust;
      });
    }

    return positions;
  }, [isMobile]);

  // Initialize responsive behavior
  useEffect(() => {
    detectTouchDevice();
    handleResize(); // Initial setup
    
    // Event listeners
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientationChange);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, [handleResize, handleOrientationChange, detectTouchDevice]);

  // Set initial sidebar state based on screen size
  useEffect(() => {
    const initialIsMobile = currentBreakpoint === 'xs' || currentBreakpoint === 'sm';
    
    if (initialIsMobile) {
      setSidebarOpen(false);
      setSidebarPinned(false);
    } else {
      setSidebarOpen(true);
      setSidebarPinned(true);
    }
  }, []); // Only run on mount

  return {
    // Screen size info
    windowSize,
    currentBreakpoint,
    BREAKPOINTS,
    
    // Device detection
    isMobile,
    isTablet,
    isDesktop,
    touchDevice,
    isPortrait,
    isSmallScreen,
    orientation,
    
    // Sidebar state
    sidebarOpen,
    sidebarPinned,
    sidebarWidth,
    
    // Styles
    mapContainerStyle,
    sidebarContainerStyle,
    
    // Controls
    toggleSidebar,
    toggleSidebarPin,
    closeSidebarOverlay,
    openSidebarTemporary,
    
    // Utilities
    getGridProps,
    getSpacing,
    getFontSizes,
    getOverlayPositions,
    
    // State setters for external control
    setSidebarOpen,
    setSidebarPinned
  };
};

export default useResponsiveDesign;
