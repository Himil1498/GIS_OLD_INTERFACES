import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
  Avatar,
  Tooltip,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Menu as MenuIcon,
  PushPin,
  PushPinOutlined,
  Fullscreen,
  FullscreenExit,
  Brightness4,
  Brightness7,
  Settings,
  AccountCircle,
  Map
} from '@mui/icons-material';

/**
 * Responsive Navigation Bar Component
 * Provides top navigation with hamburger menu, user info, and quick actions
 */
const ResponsiveNavbar = ({
  // Responsive props
  isMobile = false,
  sidebarOpen = true,
  sidebarPinned = true,
  onToggleSidebar = () => {},
  onToggleSidebarPin = () => {},
  
  // User props
  currentUser = {},
  assignedRegionNames = '',
  
  // Theme props
  darkMode = false,
  onToggleDarkMode = () => {},
  
  // Map props
  onFullscreen = () => {},
  isFullscreen = false,
  
  // Additional actions
  onSettings = () => {},
  onProfile = () => {},
  
  // Custom title and branding
  title = 'GIS Professional Dashboard',
  subtitle = '',
  showLogo = true
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <AppBar
      position="fixed"
      elevation={2}
      sx={{
        zIndex: theme => theme.zIndex.drawer + 1,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        color: 'text.primary',
        borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
      }}
    >
      <Toolbar 
        variant={isMobile ? 'dense' : 'regular'}
        sx={{ 
          minHeight: isMobile ? 48 : 64,
          px: { xs: 1, sm: 2 }
        }}
      >
        {/* Left Section - Menu and Title */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1 }}>
          {/* Hamburger Menu */}
          <Tooltip title={sidebarOpen ? "Close Sidebar" : "Open Sidebar"}>
            <IconButton
              color="primary"
              onClick={onToggleSidebar}
              sx={{
                mr: 1,
                backgroundColor: sidebarOpen ? 'rgba(33, 150, 243, 0.1)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(33, 150, 243, 0.2)',
                }
              }}
            >
              <MenuIcon />
            </IconButton>
          </Tooltip>

          {/* Pin Button (Desktop Only) */}
          {!isMobile && (
            <Tooltip title={sidebarPinned ? "Unpin Sidebar" : "Pin Sidebar"}>
              <IconButton
                size="small"
                onClick={onToggleSidebarPin}
                sx={{
                  color: sidebarPinned ? 'primary.main' : 'text.secondary',
                  '&:hover': {
                    backgroundColor: 'rgba(33, 150, 243, 0.1)',
                  }
                }}
              >
                {sidebarPinned ? <PushPin /> : <PushPinOutlined />}
              </IconButton>
            </Tooltip>
          )}

          {/* Logo/Icon */}
          {showLogo && (
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
              <Map sx={{ color: 'primary.main', fontSize: 28, mr: 1 }} />
              {!isSmallScreen && (
                <Box>
                  <Typography 
                    variant="h6" 
                    component="div"
                    sx={{ 
                      fontWeight: 600,
                      lineHeight: 1.2,
                      color: 'primary.main'
                    }}
                  >
                    {title}
                  </Typography>
                  {subtitle && (
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: 'text.secondary',
                        display: 'block',
                        lineHeight: 1
                      }}
                    >
                      {subtitle}
                    </Typography>
                  )}
                </Box>
              )}
            </Box>
          )}
        </Box>

        {/* Right Section - User Info and Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Region Info (Desktop Only) */}
          {!isMobile && assignedRegionNames && (
            <Box sx={{ mr: 2, textAlign: 'right' }}>
              <Typography variant="body2" sx={{ fontWeight: 500, lineHeight: 1.2 }}>
                {currentUser?.name || 'User'}
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: 'text.secondary',
                  lineHeight: 1
                }}
              >
                {assignedRegionNames}
              </Typography>
            </Box>
          )}

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {/* Dark Mode Toggle */}
            <Tooltip title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
              <IconButton
                size="small"
                onClick={onToggleDarkMode}
                sx={{
                  color: darkMode ? 'warning.main' : 'text.secondary',
                  '&:hover': {
                    backgroundColor: darkMode ? 'rgba(255, 152, 0, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                  }
                }}
              >
                {darkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Tooltip>

            {/* Fullscreen Toggle */}
            <Tooltip title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}>
              <IconButton
                size="small"
                onClick={onFullscreen}
                sx={{
                  color: isFullscreen ? 'primary.main' : 'text.secondary',
                  '&:hover': {
                    backgroundColor: 'rgba(33, 150, 243, 0.1)',
                  }
                }}
              >
                {isFullscreen ? <FullscreenExit /> : <Fullscreen />}
              </IconButton>
            </Tooltip>

            {!isSmallScreen && (
              <>
                {/* Settings */}
                <Tooltip title="Settings">
                  <IconButton
                    size="small"
                    onClick={onSettings}
                    sx={{
                      color: 'text.secondary',
                      '&:hover': {
                        backgroundColor: 'rgba(0, 0, 0, 0.1)',
                      }
                    }}
                  >
                    <Settings />
                  </IconButton>
                </Tooltip>

                {/* User Avatar/Profile */}
                <Tooltip title="Profile">
                  <IconButton
                    onClick={onProfile}
                    sx={{
                      ml: 1,
                      '&:hover': {
                        backgroundColor: 'rgba(33, 150, 243, 0.1)',
                      }
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        backgroundColor: 'primary.main',
                        fontSize: '14px'
                      }}
                    >
                      {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : <AccountCircle />}
                    </Avatar>
                  </IconButton>
                </Tooltip>
              </>
            )}

            {/* Mobile: Combined Menu Button */}
            {isSmallScreen && (
              <Tooltip title="User Menu">
                <IconButton
                  onClick={onProfile}
                  sx={{
                    ml: 1,
                    '&:hover': {
                      backgroundColor: 'rgba(33, 150, 243, 0.1)',
                    }
                  }}
                >
                  <Avatar
                    sx={{
                      width: 28,
                      height: 28,
                      backgroundColor: 'primary.main',
                      fontSize: '12px'
                    }}
                  >
                    {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : <AccountCircle />}
                  </Avatar>
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default ResponsiveNavbar;
