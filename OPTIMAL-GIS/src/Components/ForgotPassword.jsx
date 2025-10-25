import { useState } from "react";
import { Link } from "react-router-dom";
import { TextField, Button, Typography, Box, Alert } from "@mui/material";
// import forgotImg from "../assets/login1.jpg"; // ✅ ensure the image exists
import LeftImage from "./LeftImage";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError("Email is required");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Invalid email format");
      return;
    }
    setError("");
    setMessage("✅ Password reset link sent to your email");
  };

  return (
    <Box display="flex" minHeight="100vh" width="100vw">
      {/* Left: Background Image */}
      <LeftImage />

      {/* Right: Centered Form */}
      <Box
        flex={1}
        display="flex"
        justifyContent="center"
        alignItems="center"
        bgcolor="#f5f5f5"
        sx={{
          minHeight: "100vh",
          px: 2,
          py: 4,
          overflowY: "auto",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" }
        }}
      >
        <Box
          p={4}
          bgcolor="white"
          borderRadius={3}
          boxShadow={3}
          width="100%"
          maxWidth={420}
        >
          <Typography
            variant="h4"
            fontWeight="bold"
            color="secondary"
            align="center"
            gutterBottom
          >
            Forgot Password?
          </Typography>

          <Typography
            variant="body1"
            align="center"
            color="text.secondary"
            mb={2}
          >
            Enter your email to reset your password 🔑
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              margin="normal"
              label="Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={!!error}
              helperText={error}
            />

            <Button
              fullWidth
              size="large"
              sx={{
                mt: 3,
                borderRadius: 3,
                textTransform: "none",
                fontWeight: 600,
                background: "linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)", // secondary purple shades
                color: "white",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #7b1fa2 0%, #ab47bc 100%)"
                }
              }}
              type="submit"
            >
              Send Reset Link
            </Button>
          </form>

          {message && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {message}
            </Alert>
          )}

          <Box mt={3} textAlign="center">
            <Typography variant="body2">
              Remember your password?{" "}
              <Link to="/" style={{ color: "#1976d2", fontWeight: "600" }}>
                Back to Login
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
