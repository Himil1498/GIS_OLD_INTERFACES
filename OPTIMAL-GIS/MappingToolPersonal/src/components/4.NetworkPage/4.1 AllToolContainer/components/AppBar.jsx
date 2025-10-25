import React from "react";
import {
  AppBar as MuiAppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  ButtonGroup,
  TextField,
  InputAdornment,
  Badge,
  Tooltip,
  Box,
  Chip,
  LinearProgress,
  alpha,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Map as MapIcon,
  Search as SearchIcon,
  Notifications,
  DarkMode,
  LightMode,
  Settings,
  Undo,
  Redo,
  Save,
  Upload,
  Download,
} from "@mui/icons-material";
import ProfileMenu from "../../../2.NavbarPage/2.4 ProfileMenu";

const AppBar = ({
  darkMode,
  toggleDarkMode,
  toggleSidebar,
  notifications = [],
  historyIndex = -1,
  actionHistory = [],
  onUndo,
  onRedo,
  searchValue,
  onSearchChange,
  searchSuggestions = [],
}) => {
  const theme = useTheme();

  return (
    <MuiAppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: darkMode ? "grey.900" : "primary.dark",
        backdropFilter: "blur(10px)",
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          onClick={toggleSidebar}
          edge="start"
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <MapIcon sx={{ mr: 1 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          GIS Dashboard
          <Chip
            label="Pro"
            size="small"
            color="success"
            sx={{ ml: 1, fontSize: "0.7rem" }}
          />
        </Typography>

        {/* Search */}
        <Box sx={{ mr: 2, width: 300 }}>
          <TextField
            size="small"
            placeholder="Search locations..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: alpha(theme.palette.common.white, 0.15),
                "& fieldset": {
                  borderColor: alpha(theme.palette.common.white, 0.3),
                },
                "& input": { color: "white" },
                "&:hover fieldset": {
                  borderColor: alpha(theme.palette.common.white, 0.5),
                },
              },
            }}
          />
        </Box>

        {/* Action Buttons */}
        <ButtonGroup variant="outlined" sx={{ mr: 1 }}>
          <Tooltip title="Undo (Ctrl+Z)">
            <Button
              startIcon={<Undo />}
              onClick={onUndo}
              disabled={historyIndex <= 0}
              sx={{
                color: "white",
                borderColor: alpha(theme.palette.common.white, 0.3),
              }}
            >
              Undo
            </Button>
          </Tooltip>
          <Tooltip title="Redo (Ctrl+Y)">
            <Button
              startIcon={<Redo />}
              onClick={onRedo}
              disabled={historyIndex >= actionHistory.length - 1}
              sx={{
                color: "white",
                borderColor: alpha(theme.palette.common.white, 0.3),
              }}
            >
              Redo
            </Button>
          </Tooltip>
        </ButtonGroup>

        <ButtonGroup variant="outlined" sx={{ mr: 1 }}>
          <Tooltip title="Import Data">
            <Button
              startIcon={<Upload />}
              sx={{
                color: "white",
                borderColor: alpha(theme.palette.common.white, 0.3),
              }}
            >
              Import
            </Button>
          </Tooltip>
          <Tooltip title="Export Map">
            <Button
              startIcon={<Download />}
              sx={{
                color: "white",
                borderColor: alpha(theme.palette.common.white, 0.3),
              }}
            >
              Export
            </Button>
          </Tooltip>
          <Tooltip title="Save Project">
            <Button
              startIcon={<Save />}
              sx={{
                color: "white",
                borderColor: alpha(theme.palette.common.white, 0.3),
              }}
            >
              Save
            </Button>
          </Tooltip>
        </ButtonGroup>

        <Tooltip title="Notifications">
          <IconButton color="inherit" sx={{ mr: 1 }}>
            <Badge badgeContent={notifications.length} color="error">
              <Notifications />
            </Badge>
          </IconButton>
        </Tooltip>

        <Tooltip title={darkMode ? "Light Mode" : "Dark Mode"}>
          <IconButton color="inherit" onClick={toggleDarkMode}>
            {darkMode ? <LightMode /> : <DarkMode />}
          </IconButton>
        </Tooltip>

        <Tooltip title="Settings">
          <IconButton color="inherit">
            <Settings />
          </IconButton>
        </Tooltip>
      </Toolbar>

      <ProfileMenu />

      {/* Progress bar for loading operations */}
      <LinearProgress sx={{ visibility: "hidden" }} />
    </MuiAppBar>
  );
};

export default AppBar;
