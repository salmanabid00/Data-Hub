import { useState, useEffect } from "react";
import { useUsers } from "../hooks/useUsers";
import UserCard from "../components/UserCard";
import UserFormModal from "../components/UserFormModal";
import {
  Box,
  Typography,
  TextField,
  Alert,
  Grid,
  Skeleton,
  Card,
  Divider,
  InputAdornment,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";

function SkeletonUserCard() {
  return (
    <Card
      sx={{
        p: 3,
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        borderRadius: "1rem",
      }}
    >
      <Box className="flex items-center gap-3.5">
        <Skeleton variant="circular" width={48} height={48} />
        <Box className="flex-1">
          <Skeleton variant="text" width="60%" height={18} />
          <Skeleton variant="text" width="80%" height={14} />
        </Box>
      </Box>
      <Divider sx={{ my: 1.5 }} />
      <Skeleton variant="text" width="70%" height={14} />
      <Skeleton variant="text" width="55%" height={14} />
      <Skeleton
        variant="rectangular"
        width={90}
        height={22}
        sx={{ borderRadius: "0.5rem", mt: 0.5 }}
      />
    </Card>
  );
}

export default function UsersPage() {
  const { users, loading, error } = useUsers();
  const [localUsers, setLocalUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  // ✅ Sirf ek useEffect — users API se aane ke baad merge karo
  useEffect(() => {
    if (loading) return; // loading ho to wait karo

    const deletedIds = JSON.parse(
      localStorage.getItem("datahub_deleted_users") || "[]"
    );
    const localStored = JSON.parse(
      localStorage.getItem("datahub_users") || "[]"
    );

    if (users && users.length > 0) {
      // API users filter karo — deleted aur already local mein jo hain
      const apiUsersFiltered = users.filter(
        (u) =>
          !deletedIds.includes(u.id) &&
          !localStored.some((lu) => lu.id === u.id)
      );
      // Merge: local users pehle, phir API users
      setLocalUsers([...localStored, ...apiUsersFiltered]);
    } else {
      // API se kuch nahi aaya — sirf localStorage users dikhao
      setLocalUsers(localStored);
    }
  }, [users, loading]); // ✅ sirf jab API data aaye

  // ✅ Naya user create hone ke baad
  const handleSuccess = (newUser) => {
    // State mein upar add karo
    setLocalUsers((prev) => [newUser, ...prev]);

    // LocalStorage mein save karo
    const localStored = JSON.parse(
      localStorage.getItem("datahub_users") || "[]"
    );
    localStored.unshift(newUser);
    localStorage.setItem("datahub_users", JSON.stringify(localStored));

    setModalOpen(false);
  };

  // ✅ User delete karna
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    // State se hatao
    setLocalUsers((prev) => prev.filter((u) => u.id !== id));

    if (id > 1000000000) {
      // Local user — localStorage se hatao
      const localStored = JSON.parse(
        localStorage.getItem("datahub_users") || "[]"
      );
      const updated = localStored.filter((u) => u.id !== id);
      localStorage.setItem("datahub_users", JSON.stringify(updated));
    } else {
      // API user — deleted list mein add karo
      const deletedIds = JSON.parse(
        localStorage.getItem("datahub_deleted_users") || "[]"
      );
      if (!deletedIds.includes(id)) {
        deletedIds.push(id);
        localStorage.setItem(
          "datahub_deleted_users",
          JSON.stringify(deletedIds)
        );
      }
    }
  };

  // ✅ Search filter
  const filteredUsers = localUsers.filter(
    (u) =>
      u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

      {/* Header */}
      <Box className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <Typography
          variant="h5"
          sx={{ fontWeight: 800 }}
          className="text-gray-900 dark:text-white"
        >
          All Users
        </Typography>

        <Box className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto items-stretch sm:items-center">
          {/* Search Input */}
          <TextField
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: "text.secondary" }} />
                </InputAdornment>
              ),
            }}
            sx={{
              minWidth: { sm: 260 },
              "& .MuiOutlinedInput-root": { borderRadius: "0.75rem" },
            }}
          />

          {/* Add User Button */}
          <Button
            onClick={() => setModalOpen(true)}
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            sx={{
              borderRadius: "0.5rem",
              textTransform: "none",
              fontWeight: 700,
              px: 3,
              py: 1,
            }}
          >
            Add User
          </Button>
        </Box>
      </Box>

      {/* Count */}
      {!loading && !error && (
        <Typography
          variant="body2"
          sx={{ fontSize: "0.8rem", mb: 2 }}
          className="text-gray-500 dark:text-gray-400 font-bold tracking-wide"
        >
          SHOWING{" "}
          <span className="font-extrabold text-gray-800 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
            {filteredUsers.length}
          </span>{" "}
          OF{" "}
          <span className="font-extrabold text-gray-800 dark:text-gray-300">
            {localUsers.length}
          </span>{" "}
          USERS
        </Typography>
      )}

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: "0.75rem" }}>
          ⚠️ Error: {error}
        </Alert>
      )}

      {/* Grid */}
      <Grid container spacing={3.5}>
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Grid item xs={12} sm={6} lg={4} key={i}>
                <SkeletonUserCard />
              </Grid>
            ))
          : filteredUsers.map((user) => (
              <Grid item xs={12} sm={6} lg={4} key={user.id}>
                <UserCard
                  user={user}
                  onDelete={
                    user.id > 1000000000 ? () => handleDelete(user.id) : undefined
                  }
                />
              </Grid>
            ))}
      </Grid>

      {/* Empty State */}
      {!loading && !error && filteredUsers.length === 0 && (
        <Box className="text-center py-20 text-gray-400 dark:text-gray-500">
          <Typography sx={{ fontSize: "3rem", mb: 1 }}>👤</Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {searchQuery
              ? `No users found for "${searchQuery}"`
              : "No users available"}
          </Typography>
        </Box>
      )}

      {/* Modal */}
      <UserFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleSuccess}
      />
    </div>
  );
}