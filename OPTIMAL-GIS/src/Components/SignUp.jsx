import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TextField, Button, Typography, Box, Alert } from "@mui/material";
import LeftImage from "./LeftImage";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: "",
    designation: "",
    location: "",
    profileImage: "", // ✅ new field
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ✅ Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!form.username) newErrors.username = "User Name is required";
    if (!form.mobile) newErrors.mobile = "Mobile number is required";
    else if (!/^[0-9]{10}$/.test(form.mobile))
      newErrors.mobile = "Enter a valid 10-digit number";
    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email format";
    if (!form.password) newErrors.password = "Password is required";
    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!form.designation) newErrors.designation = "Designation is required";
    if (!form.location) newErrors.location = "Location is required";
    if (!form.profileImage)
      newErrors.profileImage = "Profile image is required";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    // ✅ Save multiple users
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));

    setMessage("✅ Account created successfully! Redirecting to Login...");
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <Box display="flex" height="100vh" width="100vw">
      <LeftImage />
      <Box
        flex={1}
        display="flex"
        justifyContent="center"
        alignItems="center"
        bgcolor="#f5f5f5"
      >
        <Box
          p={4}
          bgcolor="white"
          borderRadius={3}
          boxShadow={3}
          width="100%"
          maxWidth={420}
          height="90%"
          display="flex"
          flexDirection="column"
        >
          <Typography
            variant="h4"
            fontWeight="bold"
            color="primary"
            align="center"
            gutterBottom
          >
            Create a User 🚀
          </Typography>
          <Typography
            variant="body1"
            align="center"
            color="text.secondary"
            mb={2}
          >
            Fill in your details to register
          </Typography>

          <Box
            flex={1}
            overflow="auto"
            sx={{
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
            }}
          >
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                margin="normal"
                label="User Name"
                name="username"
                value={form.username}
                onChange={handleChange}
                error={!!errors.username}
                helperText={errors.username}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Mobile Number"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                error={!!errors.mobile}
                helperText={errors.mobile}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Email Address"
                name="email"
                value={form.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
              />
              <TextField
                fullWidth
                margin="normal"
                type="password"
                label="Password"
                name="password"
                value={form.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
              />
              <TextField
                fullWidth
                margin="normal"
                type="password"
                label="Re-enter Password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Designation"
                name="designation"
                value={form.designation}
                onChange={handleChange}
                error={!!errors.designation}
                helperText={errors.designation}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Location"
                name="location"
                value={form.location}
                onChange={handleChange}
                error={!!errors.location}
                helperText={errors.location}
              />

              {/* ✅ Profile Image Upload */}
              <Box mt={2}>
                <Typography variant="body2" fontWeight="600" align="left">
                  Upload Profile Image
                </Typography>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ marginTop: "8px" }}
                />
                {errors.profileImage && (
                  <Typography variant="caption" color="error">
                    {errors.profileImage}
                  </Typography>
                )}
                {form.profileImage && (
                  <Box mt={2} textAlign="center">
                    <img
                      src={form.profileImage}
                      alt="Preview"
                      style={{
                        width: "80px",
                        height: "80px",
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>
                )}
              </Box>

              <Button
                fullWidth
                size="large"
                type="submit"
                sx={{
                  mt: 3,
                  borderRadius: 3,
                  textTransform: "none",
                  fontWeight: 600,
                  background: "linear-gradient(90deg, #6a11cb, #2575fc)",
                  color: "white",
                  "&:hover": {
                    background: "linear-gradient(90deg, #5a0dbb, #1e63e0)",
                  },
                }}
              >
                Sign Up
              </Button>
            </form>

            {message && (
              <Alert severity="success" sx={{ mt: 2 }}>
                {message}
              </Alert>
            )}

            <Box mt={3} textAlign="center">
              <Typography variant="body2">
                Already have an account?{" "}
                <Link to="/" style={{ color: "#1976d2", fontWeight: "600" }}>
                  Log In
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
