import React from 'react';
import {
  Drawer,
  Toolbar,
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardHeader,
  CardContent,
  Button,
  ButtonGroup,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Divider,
  alpha,
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';
import {
  Info as InfoIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  Straighten as MeasureIcon,
  Terrain as TerrainIcon,
  FilterAlt as FilterIcon,
  Speed as SpeedIcon,
  Timeline as PolygonIcon,
  CropFree as SelectIcon,
  PanTool as PanToolIcon,
  Place as PlaceIcon,
  Business as BusinessIcon,
} from '@mui/icons-material';

const Sidebar = ({
  drawerWidth = 340,
  open = true,
  darkMode = false,
  layersVisible = {},
  bookmarks = [],
  drawingTools = [],
  baseMaps = [],
  selectedBaseMap = '',
  onToolSelect = () => {},
  onBaseMapChange = () => {},
  onBookmark = () => {},
  onToggleLayer = () => {},
  activeTool = '',
}) => {
  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          bgcolor: darkMode ? 'grey.900' : 'grey.50',
          borderRight: (theme) =>
            `1px solid ${alpha(theme.palette.divider, 0.12)}`,
        },
      }}
    >
      <Toolbar />

      <Box sx={{ p: 2, overflow: 'auto', height: '100%' }}>
        {/* Quick Stats */}
        <Paper
          sx={{
            p: 2,
            mb: 2,
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6">
                  {Object.values(layersVisible).filter(Boolean).length}
                </Typography>
                <Typography variant="caption">Active Layers</Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6">{bookmarks.length}</Typography>
                <Typography variant="caption">Bookmarks</Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Drawing Tools */}
        <Card sx={{ mb: 2 }}>
          <CardHeader
            title="Drawing Tools"
            sx={{ pb: 1 }}
            titleTypographyProps={{ variant: 'h6', fontSize: '1rem' }}
            action={
              <Tooltip title="Tool shortcuts available">
                <IconButton size="small">
                  <InfoIcon />
                </IconButton>
              </Tooltip>
            }
          />
          <CardContent sx={{ pt: 0 }}>
            <ButtonGroup
              orientation="vertical"
              fullWidth
              sx={{ gap: 1 }}
            >
              {drawingTools.map((tool) => (
                <Button
                  key={tool.id}
                  variant={activeTool === tool.id ? 'contained' : 'outlined'}
                  color={tool.color}
                  startIcon={<tool.icon />}
                  onClick={() => onToolSelect(tool.id)}
                >
                  {tool.name}
                </Button>
              ))}
            </ButtonGroup>
          </CardContent>
        </Card>

        {/* Base Maps */}
        <Card sx={{ mb: 2 }}>
          <CardHeader
            title="Base Maps"
            sx={{ pb: 1 }}
            titleTypographyProps={{ variant: 'h6', fontSize: '1rem' }}
          />
          <CardContent sx={{ pt: 0 }}>
            <ToggleButtonGroup
              value={selectedBaseMap}
              exclusive
              onChange={(e, newMap) => onBaseMapChange(newMap)}
              orientation="vertical"
              fullWidth
              sx={{ gap: 1 }}
            >
              {baseMaps.map((map) => (
                <ToggleButton
                  key={map.id}
                  value={map.id}
                  sx={{
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    textAlign: 'left',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ mr: 1 }}>{map.icon}</Box>
                    <Box>
                      <Typography variant="body2">{map.name}</Typography>
                      <Typography variant="caption" color="textSecondary">
                        {map.desc}
                      </Typography>
                    </Box>
                  </Box>
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </CardContent>
        </Card>

        {/* Bookmarks */}
        <Card sx={{ mb: 2 }}>
          <CardHeader
            title="Bookmarks"
            sx={{ pb: 1 }}
            titleTypographyProps={{ variant: 'h6', fontSize: '1rem' }}
            action={
              <Tooltip title="Add Bookmark">
                <IconButton size="small" onClick={onBookmark}>
                  <BookmarkBorderIcon />
                </IconButton>
              </Tooltip>
            }
          />
          <CardContent sx={{ pt: 0 }}>
            {bookmarks.length === 0 ? (
              <Typography variant="body2" color="textSecondary" align="center" sx={{ py: 2 }}>
                No bookmarks yet
              </Typography>
            ) : (
              <List dense>
                {bookmarks.slice(0, 3).map((bookmark) => (
                  <ListItemButton key={bookmark.id}>
                    <ListItemIcon>
                      <BookmarkIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText
                      primary={bookmark.name}
                      secondary={bookmark.timestamp}
                    />
                  </ListItemButton>
                ))}
              </List>
            )}
          </CardContent>
        </Card>

        {/* Analysis Tools */}
        <Card>
          <CardHeader
            title="Analysis Tools"
            sx={{ pb: 1 }}
            titleTypographyProps={{ variant: 'h6', fontSize: '1rem' }}
          />
          <CardContent sx={{ pt: 0 }}>
            <List dense>
              <ListItemButton>
                <ListItemIcon>
                  <MeasureIcon color="primary" />
                </ListItemIcon>
                <ListItemText primary="Measure Distance" />
              </ListItemButton>
              <ListItemButton>
                <ListItemIcon>
                  <TerrainIcon color="success" />
                </ListItemIcon>
                <ListItemText primary="Elevation Profile" />
              </ListItemButton>
              <ListItemButton>
                <ListItemIcon>
                  <FilterIcon color="info" />
                </ListItemIcon>
                <ListItemText primary="Spatial Analysis" />
              </ListItemButton>
              <ListItemButton>
                <ListItemIcon>
                  <SpeedIcon color="warning" />
                </ListItemIcon>
                <ListItemText primary="Performance Monitor" />
              </ListItemButton>
            </List>
          </CardContent>
        </Card>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
