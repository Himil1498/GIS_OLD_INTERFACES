import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Button,
  Stack,
  Chip,
  Menu,
  MenuItem,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from "@mui/material";
import {
  Edit as EditIcon,
  MoreVert as MoreVertIcon,
  CloudDownload,
  CloudUpload,
  Add,
  CheckCircle,
  Cancel,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [flashMessage, setFlashMessage] = useState("");

  const navigate = useNavigate();
  const fileInputRef = React.useRef(null);

  // Load users from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("users");
    if (stored) {
      setUsers(JSON.parse(stored));
    }

    // Flash message (from CreateUser page)
    const msg = localStorage.getItem("flashMessage");
    if (msg) {
      setFlashMessage(msg);
      localStorage.removeItem("flashMessage");
    }
  }, []);

  // Auto dismiss flash message
  useEffect(() => {
    if (flashMessage) {
      const timer = setTimeout(() => setFlashMessage(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [flashMessage]);

  // Save users to localStorage
  const saveUsers = (newUsers, message = null) => {
    setUsers(newUsers);
    localStorage.setItem("users", JSON.stringify(newUsers));

    if (message) {
      setFlashMessage(message);
    }
  };

  const handleMenuOpen = (event, user) => {
    setAnchorEl(event.currentTarget);
    setSelectedUser(user);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Delete with confirmation
  const handleDeleteConfirm = () => {
    if (selectedUser) {
      const updated = users.filter((u) => u.username !== selectedUser.username);
      saveUsers(updated, "❌ User deleted successfully!");
    }
    setOpenDeleteDialog(false);
    setSelectedUser(null);
  };

  // ✅ Download as XLSX (with data)
  const handleDownload = () => {
    if (!users || users.length === 0) return;

    const worksheetData = users.map((u) => ({
      Username: u.username,
      Name: u.name,
      Email: u.email,
      Mobile: u.mobile,
      Active: u.isActive ? "Yes" : "No",
      Admin: u.isAdmin ? "Yes" : "No",
      Role: u.isAdmin ? "OTPL Admin" : "OTPL Office",
      ReportingTo: u.reporting || "-",
      Regions: (u.regions || []).join(", "),
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, "users.xlsx");
  };

  // ✅ Download Sample Template (headers only)
  const handleDownloadTemplate = () => {
    const headers = [
      [
        "Username",
        "Name",
        "Email",
        "Mobile",
        "Active",
        "Admin",
        "Role",
        "ReportingTo",
        "Regions",
      ],
    ];

    const worksheet = XLSX.utils.aoa_to_sheet(headers);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Template");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, "user_template.xlsx");
  };

  // ✅ Handle XLSX Upload
  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

      const importedUsers = worksheet.map((row) => ({
        username: row.Username || "",
        name: row.Name || "",
        email: row.Email || "",
        mobile: row.Mobile || "",
        isActive: row.Active === "Yes",
        isAdmin: row.Admin === "Yes",
        role: row.Role || "",
        reporting: row.ReportingTo || "",
        regions: row.Regions ? row.Regions.split(",").map((r) => r.trim()) : [],
      }));

      const updatedUsers = [...users, ...importedUsers];
      saveUsers(updatedUsers, "✅ Users imported successfully!");
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      p={0}
      ml={9}
      position="relative"
      top="8vh"
    >
      <Box width="90vw">
        {/* Flash message */}
        {flashMessage && (
          <Alert
            severity={flashMessage.includes("deleted") ? "error" : "success"}
            sx={{ mb: 2 }}
          >
            {flashMessage}
          </Alert>
        )}

        {/* Header */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h6" fontWeight="bold">
            User Management
          </Typography>

          <Stack direction="row" spacing={2}>
            {/* Download Template */}
            <Button
              startIcon={<CloudDownload />}
              sx={{ color: "goldenrod", borderColor: "goldenrod" }}
              onClick={handleDownloadTemplate}
            >
              DOWNLOAD TEMPLATE
            </Button>

            {/* Download Data */}
            <Button
              startIcon={<CloudDownload />}
              sx={{ color: "goldenrod", borderColor: "goldenrod" }}
              onClick={handleDownload}
            >
              DOWNLOAD XLSX
            </Button>

            {/* Upload */}
            <Button
              startIcon={<CloudUpload />}
              sx={{ color: "goldenrod", borderColor: "goldenrod" }}
              onClick={() => fileInputRef.current.click()}
            >
              UPLOAD XLSX
            </Button>
            <input
              type="file"
              accept=".xlsx, .xls"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleUpload}
            />

            {/* Add User */}
            <Button
              startIcon={<Add />}
              sx={{ color: "goldenrod", borderColor: "goldenrod" }}
              onClick={() => navigate("/users/add")}
            >
              ADD NEW USER
            </Button>
          </Stack>
        </Box>

        {/* User Table */}
        <TableContainer
          component={Paper}
          sx={{
            maxHeight: 500, // height limit
            overflowY: "auto",
            border: "1px solid rgba(0,0,0,0.1)", // subtle border
            borderRadius: "8px", // rounded corners
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)", // soft shadow
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-track": {
              background: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(0,0,0,0.2)", // slightly visible
              borderRadius: "10px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              backgroundColor: "rgba(0,0,0,0.4)",
            },
          }}
        >
          <Table stickyHeader>
            <TableHead
              sx={{
                "& .MuiTableCell-head": {
                  fontWeight: "bold",
                  backgroundColor: "#f9f9f9",
                },
              }}
            >
              <TableRow>
                <TableCell>Username</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Active</TableCell>
                <TableCell>Admin</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Reporting To</TableCell> {/* ✅ Added */}
                <TableCell>Regions</TableCell> {/* ✅ Added */}
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {users
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((user, i) => (
                  <TableRow
                    key={i}
                    hover
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    {/* Username */}
                    <TableCell>{user.username}</TableCell>
                    {/* Name */}
                    <TableCell>{user.name || "-"}</TableCell>
                    {/* Active */}
                    <TableCell>
                      {user.isActive ? (
                        <CheckCircle color="success" />
                      ) : (
                        <Cancel color="error" />
                      )}
                    </TableCell>
                    {/* Admin */}
                    <TableCell>
                      {user.isAdmin ? (
                        <CheckCircle color="success" />
                      ) : (
                        <Cancel color="error" />
                      )}
                    </TableCell>
                    {/* Role */}
                    <TableCell>
                      <Chip
                        label={user.isAdmin ? "OTPL Admin" : "OTPL Office"}
                        color={user.isAdmin ? "primary" : "default"}
                        size="small"
                      />
                    </TableCell>
                    {/* Reporting To */}
                    <TableCell>{user.reporting || "-"}</TableCell>{" "}
                    {/* ✅ Added */}
                    {/* Regions */}
                    <TableCell>
                      {user.regions && user.regions.length > 0 ? (
                        <Stack direction="row" spacing={0.5} flexWrap="wrap">
                          {user.regions.map((region, idx) => (
                            <Chip
                              key={idx}
                              label={region}
                              variant="outlined"
                              size="small"
                              sx={{
                                fontSize: "0.7rem",
                                backgroundColor: "#f1f5f9",
                                color: "#0f172a",
                              }}
                            />
                          ))}
                        </Stack>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          -
                        </Typography>
                      )}
                    </TableCell>
                    {/* Action */}
                    <TableCell>
                      <Tooltip title="Edit">
                        <IconButton
                          onClick={() =>
                            navigate("/users/add", {
                              state: { mode: "edit", user },
                            })
                          }
                        >
                          <EditIcon sx={{ color: "goldenrod" }} />
                        </IconButton>
                      </Tooltip>
                      <IconButton
                        onClick={(e) => handleMenuOpen(e, user)}
                        sx={{ color: "goldenrod" }}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>

          {/* Pagination stays outside */}
          <TablePagination
            component="div"
            count={users.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        </TableContainer>

        {/* Action Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem
            onClick={() => {
              setOpenDeleteDialog(true);
              handleMenuClose();
            }}
          >
            Delete User
          </MenuItem>
        </Menu>

        {/* Confirm Delete Dialog */}
        <Dialog
          open={openDeleteDialog}
          onClose={() => setOpenDeleteDialog(false)}
        >
          <DialogTitle>Confirm Delete</DialogTitle>
          <DialogContent>
            Are you sure you want to delete{" "}
            <strong>{selectedUser?.username}</strong>?
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
            <Button
              color="error"
              variant="contained"
              onClick={handleDeleteConfirm}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
}
