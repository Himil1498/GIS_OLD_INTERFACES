import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  InputAdornment,
  IconButton,
  Fade,
  Container,
  useTheme,
  alpha,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Person,
  Lock,
  Login as LoginIcon,
} from "@mui/icons-material";
import LeftImage from "./LeftImage";

export default function LogIn() {
  const navigate = useNavigate();
  const theme = useTheme();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!username || !password) {
      setError("All fields are required");
      return;
    }

    setLoading(true);

    // ✅ Hardcoded admin check
    if (username === "admin123" && password === "789456123") {
      const user = { username, role: "admin", isAdmin: true, regions: [] };
      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("token", "admin-token"); // fake token

      setMessage("✅ Admin login successful!");
      window.dispatchEvent(new Event("userUpdated"));
      setTimeout(() => navigate("/dashboard"), 1000);
      setLoading(false);
      return;
    }

    // ✅ No backend: authenticate against localStorage users
    try {
      const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
      const matched = allUsers.find((u) => u.username === username);

      if (!matched) {
        setError("User not found. Please check the username.");
        setLoading(false);
        return;
      }

      if (matched.password !== password) {
        setError("Incorrect password. Please try again.");
        setLoading(false);
        return;
      }

      // Build currentUser with regions and role
      const current = {
        username: matched.username,
        role: matched.isAdmin ? "admin" : matched.role || "user",
        isAdmin: !!matched.isAdmin,
        regions: Array.isArray(matched.regions) ? matched.regions : [],
        name: matched.name || "",
        email: matched.email || "",
        mobile: matched.mobile || "",
      };

      localStorage.setItem("currentUser", JSON.stringify(current));
      localStorage.setItem("token", "local-token");

      setMessage("✅ Login successful!");
      window.dispatchEvent(new Event("userUpdated"));
      setTimeout(() => navigate("/dashboard"), 800);
    } catch (err) {
      setError("Unexpected error. Please try again." + err.message);
    }

    setLoading(false);
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box
      display="flex"
      height="100vh"
      width="100vw"
      sx={{
        background: `linear-gradient(135deg, ${alpha(
          theme.palette.primary.light,
          0.1
        )} 0%, ${alpha(theme.palette.secondary.light, 0.05)} 100%)`,
      }}
    >
      <LeftImage />

      {/* Modern login section with responsive design */}
      <Box
        flex={1}
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{
          background: `linear-gradient(
            135deg,
            ${alpha(theme.palette.background.default, 0.8)} 0%,
            ${alpha(theme.palette.background.paper, 0.9)} 50%,
            ${alpha(theme.palette.primary.light, 0.1)} 100%
          )`,
          backdropFilter: "blur(10px)",
          position: "relative",
        }}
      >
        {/* Decorative background elements */}
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            right: "15%",
            width: { xs: "60px", sm: "80px", md: "120px" },
            height: { xs: "60px", sm: "80px", md: "120px" },
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.primary.main,
              0.1
            )}, ${alpha(theme.palette.secondary.main, 0.05)})`,
            animation: "float 8s ease-in-out infinite",
            "@keyframes float": {
              "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
              "50%": { transform: "translateY(-30px) rotate(180deg)" },
            },
          }}
        />

        <Container maxWidth="sm">
          <Fade in timeout={800}>
            <Card
              elevation={12}
              sx={{
                maxWidth: { xs: 350, sm: 420, md: 450 },
                mx: "auto",
                background: `linear-gradient(145deg, ${
                  theme.palette.background.paper
                }, ${alpha(theme.palette.background.paper, 0.95)})`,
                backdropFilter: "blur(20px)",
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                borderRadius: 4,
                overflow: "visible",
                position: "relative",

                // Modern glow effect
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: -2,
                  left: -2,
                  right: -2,
                  bottom: -2,
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  borderRadius: "inherit",
                  zIndex: -1,
                  opacity: 0.1,
                  filter: "blur(10px)",
                },

                // Hover effects
                transition: theme.transitions.create(
                  ["transform", "box-shadow"],
                  {
                    duration: theme.transitions.duration.standard,
                  }
                ),
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: theme.shadows[20],
                },
              }}
            >
              <CardContent sx={{ p: { xs: 3, sm: 4, md: 5 } }}>
                {/* Modern header */}
                <Box textAlign="center" mb={4}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 2,
                      boxShadow: `0 8px 32px ${alpha(
                        theme.palette.primary.main,
                        0.3
                      )}`,
                    }}
                  >
                    <LoginIcon sx={{ fontSize: 40, color: "white" }} />
                  </Box>

                  <Typography
                    variant="h4"
                    fontWeight="700"
                    sx={{
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                      mb: 1,
                    }}
                  >
                    Welcome Back
                  </Typography>

                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ opacity: 0.8 }}
                  >
                    Sign in to continue your journey
                  </Typography>
                </Box>

                {/* Modern form */}
                <Box component="form" onSubmit={handleLogin} noValidate>
                  <TextField
                    fullWidth
                    margin="normal"
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    variant="outlined"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: theme.palette.primary.main }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      mb: 2,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        transition: theme.transitions.create([
                          "border-color",
                          "box-shadow",
                        ]),
                        "&:hover": {
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: theme.palette.primary.main,
                          },
                        },
                        "&.Mui-focused": {
                          boxShadow: `0 0 0 3px ${alpha(
                            theme.palette.primary.main,
                            0.1
                          )}`,
                        },
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    margin="normal"
                    type={showPassword ? "text" : "password"}
                    label="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    variant="outlined"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: theme.palette.primary.main }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={handleTogglePasswordVisibility}
                            edge="end"
                            sx={{ color: theme.palette.text.secondary }}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      mb: 2,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        transition: theme.transitions.create([
                          "border-color",
                          "box-shadow",
                        ]),
                        "&:hover": {
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: theme.palette.primary.main,
                          },
                        },
                        "&.Mui-focused": {
                          boxShadow: `0 0 0 3px ${alpha(
                            theme.palette.primary.main,
                            0.1
                          )}`,
                        },
                      },
                    }}
                  />

                  {/* Modern alerts with animations */}
                  {error && (
                    <Fade in timeout={300}>
                      <Alert
                        severity="error"
                        sx={{
                          mt: 2,
                          borderRadius: 2,
                          border: `1px solid ${alpha(
                            theme.palette.error.main,
                            0.2
                          )}`,
                          backgroundColor: alpha(
                            theme.palette.error.main,
                            0.05
                          ),
                        }}
                      >
                        {error}
                      </Alert>
                    </Fade>
                  )}

                  {message && (
                    <Fade in timeout={300}>
                      <Alert
                        severity="success"
                        sx={{
                          mt: 2,
                          borderRadius: 2,
                          border: `1px solid ${alpha(
                            theme.palette.success.main,
                            0.2
                          )}`,
                          backgroundColor: alpha(
                            theme.palette.success.main,
                            0.05
                          ),
                        }}
                      >
                        {message}
                      </Alert>
                    </Fade>
                  )}

                  {/* Modern login button */}
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    sx={{
                      mt: 4,
                      py: 1.5,
                      borderRadius: 2,
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      textTransform: "none",
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                      boxShadow: `0 8px 24px ${alpha(
                        theme.palette.primary.main,
                        0.3
                      )}`,
                      transition: theme.transitions.create([
                        "transform",
                        "box-shadow",
                        "background",
                      ]),

                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: `0 12px 32px ${alpha(
                          theme.palette.primary.main,
                          0.4
                        )}`,
                        background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
                      },

                      "&:active": {
                        transform: "translateY(0px)",
                      },

                      "&.Mui-disabled": {
                        background: alpha(theme.palette.action.disabled, 0.3),
                        color: theme.palette.action.disabled,
                        boxShadow: "none",
                      },
                    }}
                  >
                    {loading ? (
                      <Box display="flex" alignItems="center" gap={1}>
                        <CircularProgress size={20} sx={{ color: "inherit" }} />
                        <Typography variant="button">Signing In...</Typography>
                      </Box>
                    ) : (
                      <Box display="flex" alignItems="center" gap={1}>
                        <LoginIcon />
                        <Typography variant="button">Sign In</Typography>
                      </Box>
                    )}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Fade>
        </Container>
      </Box>
    </Box>
  );
}
