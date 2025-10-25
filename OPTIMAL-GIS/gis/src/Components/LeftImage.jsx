import { Box, useTheme, useMediaQuery } from "@mui/material";
import logInImg from "../assets/logo10.jpg";

export default function LeftImage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        // Responsive width using Material UI breakpoints
        width: {
          xs: 0, // Hidden on mobile
          sm: "35%", // 35% on small tablets
          md: "45%", // 45% on medium screens
          lg: "55%", // 55% on large screens
          xl: "65%", // 65% on extra large screens
        },
        minWidth: {
          sm: "280px", // Minimum width on small screens
          md: "350px", // Minimum width on medium screens
          lg: "400px", // Minimum width on large screens
        },
        height: "100vh",

        // Modern Material UI styling
        backgroundImage: `url(${logInImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",

        // Material UI responsive display
        display: {
          xs: "none", // Hidden on extra small screens
          sm: "block", // Visible from small screens up
        },

        // Modern Material UI enhancements
        position: "relative",
        overflow: "hidden",

        // Material UI elevation effect
        boxShadow: theme.shadows[8],

        // Modern border using theme palette
        borderRight: `1px solid ${theme.palette.divider}`,

        // Smooth transitions using Material UI timing
        transition: theme.transitions.create(["transform", "box-shadow"], {
          duration: theme.transitions.duration.standard,
          easing: theme.transitions.easing.easeInOut,
        }),

        // Modern overlay using theme palette
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(
            135deg, 
            ${theme.palette.primary.main}15 0%, 
            ${theme.palette.secondary.main}10 50%, 
            ${theme.palette.primary.dark}05 100%
          )`,
          zIndex: 1,
        },

        // Subtle hover effect using Material UI
        "&:hover": {
          transform: "scale(1.001)",
          boxShadow: theme.shadows[12],
          transition: theme.transitions.create(["transform", "box-shadow"], {
            duration: theme.transitions.duration.complex,
            easing: theme.transitions.easing.easeOut,
          }),
        },
      }}
    >
      {/* Modern geometric overlay using Material UI colors */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(
              circle at 25% 25%, 
              ${theme.palette.primary.light}20 0%, 
              transparent 50%
            ),
            radial-gradient(
              circle at 75% 75%, 
              ${theme.palette.secondary.light}15 0%, 
              transparent 50%
            )
          `,
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* Modern accent elements using Material UI */}
      <Box
        sx={{
          position: "absolute",
          top: "15%",
          right: "8%",
          width: { sm: "60px", md: "80px", lg: "100px" },
          height: { sm: "60px", md: "80px", lg: "100px" },
          borderRadius: "50%",
          background: `linear-gradient(
            135deg, 
            ${theme.palette.background.paper}40, 
            ${theme.palette.background.paper}10
          )`,
          backdropFilter: "blur(10px)",
          border: `1px solid ${theme.palette.divider}`,
          zIndex: 3,
          animation: "float 6s ease-in-out infinite",
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0px)" },
            "50%": { transform: "translateY(-20px)" },
          },
        }}
      />

      <Box
        sx={{
          position: "absolute",
          bottom: "20%",
          left: "5%",
          width: { sm: "40px", md: "60px", lg: "80px" },
          height: { sm: "40px", md: "60px", lg: "80px" },
          borderRadius: "12px",
          background: `linear-gradient(
            45deg, 
            ${theme.palette.primary.main}30, 
            ${theme.palette.secondary.main}20
          )`,
          backdropFilter: "blur(8px)",
          border: `1px solid ${theme.palette.primary.light}50`,
          zIndex: 3,
          animation: "pulse 4s ease-in-out infinite",
          "@keyframes pulse": {
            "0%, 100%": { opacity: 0.6, transform: "scale(1)" },
            "50%": { opacity: 0.8, transform: "scale(1.05)" },
          },
        }}
      />
    </Box>
  );
}
