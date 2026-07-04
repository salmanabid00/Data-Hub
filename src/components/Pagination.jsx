import React from "react";
import { Pagination as MuiPagination, Box, Typography } from "@mui/material";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const handleChange = (event, value) => {
    onPageChange(value);
  };

  return (
    <Box className="flex flex-col sm:flex-row items-center justify-between gap-4 py-5 px-1 border-t border-gray-200 dark:border-gray-800">
      {/* Page Info */}
      <Typography variant="body2" className="text-gray-500 dark:text-gray-400">
        Page{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-250">
          {currentPage}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-250">
          {totalPages}
        </span>
      </Typography>

      {/* MUI Pagination component */}
      <MuiPagination
        count={totalPages}
        page={currentPage}
        onChange={handleChange}
        color="primary"
        shape="rounded"
        size="small"
        className="dark:text-white"
        sx={{
          "& .MuiPaginationItem-root": {
            fontWeight: 650,
          },
        }}
      />
    </Box>
  );
}
