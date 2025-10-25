import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Avatar,
  Divider,
  Alert
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setUser(currentUser);
      setPreview(currentUser.profileImage || "");
    } else {
      navigate("/"); // redirect to login
    }
  }, [navigate]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const updateLocalStorage = (updatedUser) => {
    // Update users array
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users = users.map((u) => (u.email === updatedUser.email ? updatedUser : u));
    localStorage.setItem("users", JSON.stringify(users));

    // Update currentUser
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    // ✅ Trigger storage event manually (for same-tab update)
    window.dispatchEvent(new Event("storage"));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const updatedUser = { ...user, profileImage: reader.result };
        setPreview(reader.result);
        setUser(updatedUser);

        updateLocalStorage(updatedUser);

        setMessage("✅ Profile image updated successfully!");
        setTimeout(() => setMessage(""), 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateLocalStorage(user);
    setMessage("✅ Profile updated successfully!");
    setTimeout(() => setMessage(""), 2000);
  };

  if (!user) return <Typography>Loading...</Typography>;

  return (
    <Box p={4}>
      <Typography variant="h4" fontWeight="bold" mb={3} color="primary">
        My Profile 👤
      </Typography>

      <Box
        display="flex"
        gap={4}
        flexDirection={{ xs: "column", md: "row" }}
        alignItems="flex-start"
      >
        <Box
          flex={1}
          display="flex"
          flexDirection="column"
          alignItems="center"
          p={3}
          bgcolor="#fafafa"
          borderRadius={3}
          boxShadow={2}
        >
          <Avatar src={preview} sx={{ width: 120, height: 120, mb: 2 }} />
          <Button variant="contained" component="label">
            Change Image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageUpload}
            />
          </Button>
        </Box>

        <Box flex={2} p={3} bgcolor="white" borderRadius={3} boxShadow={2}>
          <Typography variant="h6" gutterBottom>
            Personal Information
          </Typography>
          <Divider sx={{ mb: 2 }} />

          <TextField
            fullWidth
            margin="normal"
            label="User Name"
            name="username"
            value={user.username}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Mobile Number"
            name="mobile"
            value={user.mobile}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Email Address"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            type="password"
            label="Password"
            name="password"
            value={user.password}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Designation"
            name="designation"
            value={user.designation}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Location"
            name="location"
            value={user.location}
            onChange={handleChange}
          />

          <Box display="flex" gap={2} mt={3}>
            <Button
              variant="contained"
              sx={{
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                background: "linear-gradient(90deg, #6a11cb, #2575fc)"
              }}
              onClick={handleSave}
            >
              Save Changes
            </Button>
            <Button variant="outlined" onClick={() => navigate("/dashboard")}>
              Go to Dashboard
            </Button>
          </Box>

          {message && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {message}
            </Alert>
          )}
        </Box>
      </Box>
    </Box>
  );
}

// import { useState, useEffect } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   Button,
//   Avatar,
//   Divider,
//   Alert,
//   Paper,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// export default function Profile() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [message, setMessage] = useState("");
//   const [preview, setPreview] = useState("");

//   useEffect(() => {
//     const currentUser = JSON.parse(localStorage.getItem("currentUser"));
//     if (currentUser) {
//       setUser(currentUser);
//       setPreview(currentUser.profileImage || "");
//     } else {
//       navigate("/"); // redirect to login
//     }
//   }, [navigate]);

//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };

//   const updateLocalStorage = (updatedUser) => {
//     let users = JSON.parse(localStorage.getItem("users")) || [];
//     users = users.map((u) => (u.email === updatedUser.email ? updatedUser : u));
//     localStorage.setItem("users", JSON.stringify(users));
//     localStorage.setItem("currentUser", JSON.stringify(updatedUser));
//     window.dispatchEvent(new Event("storage")); // ✅ same-tab sync
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = () => {
//         const updatedUser = { ...user, profileImage: reader.result };
//         setPreview(reader.result);
//         setUser(updatedUser);
//         updateLocalStorage(updatedUser);
//         setMessage("✅ Profile image updated successfully!");
//         setTimeout(() => setMessage(""), 2000);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSave = () => {
//     updateLocalStorage(user);
//     setMessage("✅ Profile updated successfully!");
//     setTimeout(() => setMessage(""), 2000);
//   };

//   if (!user) return <Typography>Loading...</Typography>;

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         p: 4,
//         background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
//         color: "#f5f5f5",
//       }}
//     >
//       <Typography
//         variant="h4"
//         fontWeight="bold"
//         mb={3}
//         sx={{
//           background: "linear-gradient(90deg,#00c6ff,#0072ff)",
//           WebkitBackgroundClip: "text",
//           color: "transparent",
//         }}
//       >
//         My Profile 👤
//       </Typography>

//       <Box
//         display="flex"
//         gap={4}
//         flexDirection={{ xs: "column", md: "row" }}
//         alignItems="flex-start"
//       >
//         {/* Profile Image Card */}
//         <Paper
//           elevation={6}
//           sx={{
//             flex: 1,
//             p: 3,
//             borderRadius: 3,
//             background: "linear-gradient(135deg,#1f1c2c,#928dab)",
//             display: "flex",
//             flexDirection: "column",
//             alignItems: "center",
//             color: "#fff",
//           }}
//         >
//           <Avatar
//             src={preview}
//             sx={{
//               width: 140,
//               height: 140,
//               mb: 2,
//               border: "3px solid #90caf9",
//               boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
//             }}
//           />
//           <Button
//             variant="contained"
//             component="label"
//             sx={{
//               background: "linear-gradient(90deg,#6a11cb,#2575fc)",
//               fontWeight: 600,
//               borderRadius: 2,
//               textTransform: "none",
//               "&:hover": {
//                 background: "linear-gradient(90deg,#2575fc,#6a11cb)",
//               },
//             }}
//           >
//             Change Image
//             <input
//               type="file"
//               hidden
//               accept="image/*"
//               onChange={handleImageUpload}
//             />
//           </Button>
//         </Paper>

//         {/* Profile Info Card */}
//         <Paper
//           elevation={6}
//           sx={{
//             flex: 2,
//             p: 3,
//             borderRadius: 3,
//             background: "linear-gradient(135deg,#232526,#414345)",
//             color: "#fff",
//           }}
//         >
//           <Typography variant="h6" gutterBottom>
//             Personal Information
//           </Typography>
//           <Divider sx={{ mb: 2, borderColor: "rgba(255,255,255,0.2)" }} />

//           <TextField
//             fullWidth
//             margin="normal"
//             label="User Name"
//             name="username"
//             value={user.username}
//             onChange={handleChange}
//             InputLabelProps={{ style: { color: "#bbb" } }}
//             InputProps={{
//               style: { color: "#fff" },
//             }}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Mobile Number"
//             name="mobile"
//             value={user.mobile}
//             onChange={handleChange}
//             InputLabelProps={{ style: { color: "#bbb" } }}
//             InputProps={{
//               style: { color: "#fff" },
//             }}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Email Address"
//             name="email"
//             value={user.email}
//             onChange={handleChange}
//             InputLabelProps={{ style: { color: "#bbb" } }}
//             InputProps={{
//               style: { color: "#fff" },
//             }}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             type="password"
//             label="Password"
//             name="password"
//             value={user.password}
//             onChange={handleChange}
//             InputLabelProps={{ style: { color: "#bbb" } }}
//             InputProps={{
//               style: { color: "#fff" },
//             }}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Designation"
//             name="designation"
//             value={user.designation}
//             onChange={handleChange}
//             InputLabelProps={{ style: { color: "#bbb" } }}
//             InputProps={{
//               style: { color: "#fff" },
//             }}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Location"
//             name="location"
//             value={user.location}
//             onChange={handleChange}
//             InputLabelProps={{ style: { color: "#bbb" } }}
//             InputProps={{
//               style: { color: "#fff" },
//             }}
//           />

//           {/* Buttons */}
//           <Box display="flex" gap={2} mt={3}>
//             <Button
//               variant="contained"
//               sx={{
//                 borderRadius: 2,
//                 textTransform: "none",
//                 fontWeight: 600,
//                 background: "linear-gradient(90deg,#ff416c,#ff4b2b)",
//                 "&:hover": {
//                   background: "linear-gradient(90deg,#ff4b2b,#ff416c)",
//                 },
//               }}
//               onClick={handleSave}
//             >
//               Save Changes
//             </Button>
//             <Button
//               variant="outlined"
//               sx={{
//                 color: "#90caf9",
//                 borderColor: "#90caf9",
//                 borderRadius: 2,
//                 textTransform: "none",
//                 fontWeight: 600,
//                 "&:hover": {
//                   borderColor: "#42a5f5",
//                   background: "rgba(66,165,245,0.1)",
//                 },
//               }}
//               onClick={() => navigate("/dashboard")}
//             >
//               Go to Dashboard
//             </Button>
//           </Box>

//           {message && (
//             <Alert severity="success" sx={{ mt: 2 }}>
//               {message}
//             </Alert>
//           )}
//         </Paper>
//       </Box>
//     </Box>
//   );
// }
