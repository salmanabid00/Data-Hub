import React, { useState, useEffect } from "react";
import { useCreatePost } from "../hooks/useMutations";
import { useUpdatePost } from "../hooks/useMutations";
import { toast } from "react-toastify";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Alert,
  Box,
} from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";

export default function PostFormModal({ isOpen, onClose, onSuccess, editPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState(null);

  // Field specific validation errors
  const [fieldErrors, setFieldErrors] = useState({ title: "", body: "" });

  const { create, loading: createLoading } = useCreatePost();
  const { update, loading: updateLoading } = useUpdatePost();

  const loading = createLoading || updateLoading;

  useEffect(() => {
    if (editPost) {
      setTitle(editPost.title);
      setBody(editPost.body);
    } else {
      setTitle("");
      setBody("");
    }
    setError(null);
    setFieldErrors({ title: "", body: "" });
  }, [editPost, isOpen]);

  const handleClose = () => {
    setTitle("");
    setBody("");
    setError(null);
    setFieldErrors({ title: "", body: "" });
    onClose();
  };

  const validate = () => {
    let valid = true;
    const errors = { title: "", body: "" };

    if (!title.trim()) {
      errors.title = "Title is required";
      valid = false;
    }
    if (!body.trim()) {
      errors.body = "Body is required";
      valid = false;
    }

    setFieldErrors(errors);
    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setError(null);

    if (editPost) {
      const result = await update(editPost.id, { title, body });
      if (result) {
        // Trigger parent state update
        onSuccess({ ...editPost, title, body }, "edit");
        toast.success("Post updated successfully!");
        handleClose();
      } else {
        setError("Update failed. Please try again.");
      }
    } else {
      const result = await create({ title, body, userId: 1 });
      if (result) {
        // Trigger parent state update
        onSuccess({ ...result, id: Date.now() }, "create");
        toast.success("Post created successfully!");
        handleClose();
      } else {
        setError("Creation failed. Please try again.");
      }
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
        {editPost ? "📝 Edit Post" : "➕ Create New Post"}
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent className="space-y-4 pt-5">
          {error && (
            <Alert severity="error" className="rounded-xl">
              {error}
            </Alert>
          )}

          <TextField
            label="Title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setFieldErrors((prev) => ({ ...prev, title: "" }));
            }}
            error={!!fieldErrors.title}
            helperText={fieldErrors.title}
            fullWidth
            size="small"
            required
            className="dark:text-white"
          />

          <TextField
            label="Body Content"
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setFieldErrors((prev) => ({ ...prev, body: "" }));
            }}
            error={!!fieldErrors.body}
            helperText={
              fieldErrors.body || `${body.length} characters written`
            }
            fullWidth
            multiline
            rows={4}
            size="small"
            required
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
            {editPost ? "Update Post" : "Create Post"}
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}