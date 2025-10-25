import { useState, useEffect } from "react";
import {
  Box,
  Grid,
  TextField,
  Button,
  Typography,
  Paper,
  MenuItem,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  Select,
  Stepper,
  Step,
  StepLabel,
  Autocomplete,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

export default function CreateUser() {
  const navigate = useNavigate();
  const location = useLocation();

  const isEdit = location.state?.mode === "edit"; // detect mode
  const editUser = location.state?.user || null;

  const steps = [
    "Add / Update user details",
    "Select user permissions",
    "Assign regions current user can access",
  ];

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    reporting: "",
    isActive: true,
    isAdmin: false,
    regions: [],
    role: "",
  });

  const [errors, setErrors] = useState({});

  // ✅ Pre-fill if edit
  useEffect(() => {
    if (isEdit && editUser) {
      setFormData({ ...editUser, confirmPassword: editUser.password });
    }
  }, [isEdit, editUser]);

  // ✅ Input change handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ✅ Step 1 validation
  const validateStep1 = () => {
    let newErrors = {};
    if (!formData.username || formData.username.length < 3)
      newErrors.username = "Username must be at least 3 characters.";
    if (!formData.password || formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";
    if (!formData.name) newErrors.name = "Name is required.";
    if (!formData.mobile || !/^\d{10}$/.test(formData.mobile))
      newErrors.mobile = "Mobile must be 10 digits.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (activeStep === 0 && !validateStep1()) return;
    if (activeStep === steps.length - 1) return handleSubmit();
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleSubmit = () => {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (isEdit) {
      // update existing user
      users = users.map((u) =>
        u.username === editUser.username ? formData : u
      );
      localStorage.setItem("flashMessage", "✅ User updated successfully!");
    } else {
      // add new
      users.push(formData);
      localStorage.setItem("flashMessage", "✅ User created successfully!");
    }

    localStorage.setItem("users", JSON.stringify(users));
    navigate("/users/list");
  };

  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
        background: "#f5f5f5",
      }}
    >
      <Paper sx={{ width: "100%", maxWidth: 1000, p: 4, borderRadius: 2 }}>
        <Typography variant="h5" fontWeight={600} mb={3}>
          {isEdit ? "Edit User" : "Add New User"}
        </Typography>

        {/* ✅ Stepper */}
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* ✅ Step 1: User Details */}
        {activeStep === 0 && (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="User Name *"
                name="username"
                fullWidth
                size="small"
                value={formData.username}
                onChange={handleChange}
                error={!!errors.username}
                helperText={errors.username}
                disabled={isEdit} // username cannot change in edit mode
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Password *"
                name="password"
                type="password"
                fullWidth
                size="small"
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Full Name *"
                name="name"
                fullWidth
                size="small"
                value={formData.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Confirm Password *"
                name="confirmPassword"
                type="password"
                fullWidth
                size="small"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone Number *"
                name="mobile"
                fullWidth
                size="small"
                value={formData.mobile}
                onChange={handleChange}
                error={!!errors.mobile}
                helperText={errors.mobile}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                name="email"
                type="email"
                fullWidth
                size="small"
                value={formData.email}
                onChange={handleChange}
              />
            </Grid>

            {/* Reporting Dropdown */}
            <Grid item xs={12} sm={6} width="22.5%">
              <FormControl fullWidth variant="outlined" size="small">
                <InputLabel id="reporting-label">Reporting To</InputLabel>
                <Select
                  labelId="reporting-label"
                  name="reporting"
                  value={formData.reporting}
                  onChange={handleChange}
                  label="Reporting To"
                >
                  {JSON.parse(localStorage.getItem("users") || "[]").map(
                    (u, i) => (
                      <MenuItem key={i} value={u.username}>
                        <Box>
                          <Typography variant="body1">{u.name}</Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: "0.8rem" }}
                          >
                            {u.username}
                          </Typography>
                        </Box>
                      </MenuItem>
                    )
                  )}
                </Select>
              </FormControl>
            </Grid>

            {/* Checkboxes */}
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleChange}
                  />
                }
                label="Active"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    name="isAdmin"
                    checked={formData.isAdmin}
                    onChange={handleChange}
                  />
                }
                label="Admin"
              />
            </Grid>
          </Grid>
        )}

        {/* ✅ Step 2: Permissions */}
        {activeStep === 1 && (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} width="100%">
              <FormControl fullWidth variant="outlined" size="small">
                <InputLabel id="role-label">User Role</InputLabel>
                <Select
                  labelId="role-label"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  label="User Role"
                >
                  <MenuItem value="OTPL Office">OTPL Office</MenuItem>
                  <MenuItem value="OTPL Admin">OTPL Admin</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        )}

        {/* ✅ Step 3: Regions */}
        {activeStep === 2 && (
          <Autocomplete
            multiple
            options={[
              "Bharat", // ✅ Special option for whole India
              // ✅ 28 States
              "AndhraPradesh",
              "ArunachalPradesh",
              "Assam",
              "Bihar",
              "Chhattisgarh",
              "Goa",
              "Gujarat",
              "Haryana",
              "HimachalPradesh",
              "Jharkhand",
              "Karnataka",
              "Kerala",
              "MadhyaPradesh",
              "Maharashtra",
              "Manipur",
              "Meghalaya",
              "Mizoram",
              "Nagaland",
              "Odisha",
              "Punjab",
              "Rajasthan",
              "Sikkim",
              "TamilNadu",
              "Telangana",
              "Tripura",
              "UttarPradesh",
              "Uttarakhand",
              "WestBengal",

              // ✅ 8 Union Territories
              "AndamanAndNicobarIslands",
              "Chandigarh",
              "DadraAndNagarHaveliAndDamanAndDiu",
              "Delhi",
              "JammuAndKashmir",
              "Ladakh",
              "Lakshadweep",
              "Puducherry",
            ].sort()} // ✅ Alphabetical sort
            value={formData.regions}
            onChange={(e, newValue) => {
              // ✅ If "Bharat" is selected, keep only Bharat
              if (newValue.includes("Bharat")) {
                setFormData({ ...formData, regions: ["Bharat"] });
              } else {
                setFormData({ ...formData, regions: newValue });
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Region *"
                placeholder="Select regions or Bharat"
              />
            )}
            getOptionLabel={(option) => option}
          />
        )}

        {/* ✅ Buttons */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
          <Button
            color="error"
            variant="outlined"
            onClick={() => {
              if (activeStep === 0) navigate("/users/list");
              else handleBack();
            }}
          >
            {activeStep === 0 ? "Cancel" : "Back"}
          </Button>
          <Button variant="contained" onClick={handleNext}>
            {activeStep === steps.length - 1
              ? isEdit
                ? "Update User"
                : "Create User"
              : "Next"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
