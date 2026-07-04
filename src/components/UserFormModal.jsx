import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
} from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";
import { toast } from "react-toastify";

export default function UserFormModal({ isOpen, onClose, onSuccess }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [city, setCity] = useState("");

  const [loading, setLoading] = useState(false);

  // Field specific validation errors
  const [fieldErrors, setFieldErrors] = useState({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
  });

  useEffect(() => {
    if (isOpen) {
      setFullName("");
      setEmail("");
      setPhone("");
      setWebsite("");
      setCompanyName("");
      setCity("");
      setFieldErrors({
        fullName: "",
        email: "",
        phone: "",
        companyName: "",
      });
    }
  }, [isOpen]);

  const handleClose = () => {
    onClose();
  };

  const validate = () => {
    let valid = true;
    const errors = { fullName: "", email: "", phone: "", companyName: "" };

    if (!fullName.trim()) {
      errors.fullName = "Full name is required";
      valid = false;
    }

    if (!email.trim()) {
      errors.email = "Email is required";
      valid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
      errors.email = "Please enter valid email";
      valid = false;
    }

    if (!phone.trim()) {
      errors.phone = "Phone is required";
      valid = false;
    }

    if (!companyName.trim()) {
      errors.companyName = "Company name is required";
      valid = false;
    }

    setFieldErrors(errors);
    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const newUser = {
        id: Date.now(),
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        website: website.trim() || "N/A",
        address: { city: city.trim() || "N/A" },
        company: { name: companyName.trim() },
      };

      // Call onSuccess prop
      onSuccess(newUser);
      toast.success("User added successfully!");
      handleClose();
    } catch (err) {
      toast.error("Failed to add user.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        className: "bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800",
        style: { borderRadius: "1rem" },
      }}
    >
      <DialogTitle className="font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">
        👤 Add New User
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent className="space-y-4 pt-5">
          <TextField
            label="Full Name *"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setFieldErrors((prev) => ({ ...prev, fullName: "" }));
            }}
            error={!!fieldErrors.fullName}
            helperText={fieldErrors.fullName}
            fullWidth
            size="small"
            required
          />

          <TextField
            label="Email Address *"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFieldErrors((prev) => ({ ...prev, email: "" }));
            }}
            error={!!fieldErrors.email}
            helperText={fieldErrors.email}
            fullWidth
            size="small"
            required
          />

          <TextField
            label="Phone Number *"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setFieldErrors((prev) => ({ ...prev, phone: "" }));
            }}
            error={!!fieldErrors.phone}
            helperText={fieldErrors.phone}
            fullWidth
            size="small"
            required
          />

          <TextField
            label="Website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            fullWidth
            size="small"
          />

          <TextField
            label="Company Name *"
            value={companyName}
            onChange={(e) => {
              setCompanyName(e.target.value);
              setFieldErrors((prev) => ({ ...prev, companyName: "" }));
            }}
            error={!!fieldErrors.companyName}
            helperText={fieldErrors.companyName}
            fullWidth
            size="small"
            required
          />

          <TextField
            label="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            fullWidth
            size="small"
          />
        </DialogContent>

        <DialogActions className="border-t border-gray-100 dark:border-gray-800 px-6 py-3 flex gap-2">
          <Button
            onClick={handleClose}
            color="inherit"
            disabled={loading}
            sx={{ textTransform: "none", fontWeight: 600 }}
            className="text-gray-500 dark:text-gray-400 cursor-pointer"
          >
            Cancel
          </Button>

          <LoadingButton
            type="submit"
            loading={loading}
            variant="contained"
            color="primary"
            sx={{ textTransform: "none", fontWeight: 600, borderRadius: "0.5rem" }}
            className="cursor-pointer"
          >
            Create User
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
