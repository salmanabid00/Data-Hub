import React from "react";
import { Card, CardContent, CardActions, Typography, Button, Chip, Box } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function PostCard({ post, onEdit, onDelete }) {
  const { id, title, body, userId } = post;

  return (
    <Card
      elevation={2}
      className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        borderRadius: "1rem",
        overflow: "hidden",
      }}
    >
      {/* Visual Accent Bar */}
      <Box className="h-1 bg-gradient-to-r from-blue-500 to-indigo-600" />

      <CardContent sx={{ flexGrow: 1, p: 3, pb: 1 }}>
        {/* Header Details */}
        <Box className="flex items-center justify-between mb-3.5">
          <Chip
            label={`Post #${id}`}
            size="small"
            color="primary"
            variant="contained"
            sx={{
              fontWeight: 700,
              height: 22,
              fontSize: "0.65rem",
              borderRadius: "0.375rem",
              background: "linear-gradient(135deg, #2563eb, #4f46e5)",
              color: "#ffffff",
              border: "none",
            }}
          />
          <Typography
            variant="caption"
            className="text-gray-400 dark:text-gray-500 font-bold tracking-wider"
            sx={{ fontSize: "0.7rem" }}
          >
            USER {userId}
          </Typography>
        </Box>

        {/* Title */}
        <Typography
          variant="subtitle1"
          component="h3"
          className="font-bold text-gray-900 dark:text-white leading-snug capitalize mb-2 line-clamp-2"
          sx={{ fontWeight: 800, fontSize: "0.95rem" }}
        >
          {title}
        </Typography>

        {/* Body content */}
        <Typography
          variant="body2"
          className="text-gray-550 dark:text-gray-400 leading-relaxed line-clamp-3"
          sx={{ fontSize: "0.825rem" }}
        >
          {body}
        </Typography>
      </CardContent>

      {/* Card Actions */}
      <CardActions
        sx={{
          borderTop: "1px solid",
          borderColor: "divider",
          px: 3,
          py: 1.5,
          justifyContent: "space-between",
          mt: "auto",
        }}
      >
        <span className="text-xs font-bold text-blue-600 dark:text-blue-450 hover:underline cursor-pointer">
          Read more &rarr;
        </span>
        <Box className="flex gap-2">
          <Button
            size="small"
            variant="outlined"
            color="warning"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(post);
            }}
            startIcon={<EditIcon sx={{ width: 13, height: 13 }} />}
            sx={{
              textTransform: "none",
              fontSize: "0.7rem",
              fontWeight: 700,
              py: 0.5,
              px: 1.5,
              borderRadius: "0.5rem",
            }}
          >
            Edit
          </Button>
          <Button
            size="small"
            variant="outlined"
            color="error"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(id);
            }}
            startIcon={<DeleteIcon sx={{ width: 13, height: 13 }} />}
            sx={{
              textTransform: "none",
              fontSize: "0.7rem",
              fontWeight: 700,
              py: 0.5,
              px: 1.5,
              borderRadius: "0.5rem",
            }}
          >
            Delete
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}