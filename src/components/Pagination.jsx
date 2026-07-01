import React from "react";


export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, startPage + 4);

  if (endPage - startPage < 4) {
    startPage = Math.max(1, endPage - 4);
  }


  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }
  

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 px-1 border-t border-gray-200 dark:border-gray-800">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Page{" "}
        <span className="font-semibold text-gray-750 dark:text-gray-200">
          {currentPage}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-gray-750 dark:text-gray-200">
          {totalPages}
        </span>
      </p>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1.5 text-sm font-medium rounded-lg text-gray-705 dark:text-gray-250 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-850 disabled:opacity-50 disabled:hover:bg-white dark:disabled:hover:bg-gray-900 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          &larr; Prev</button>
        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3 py-1.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              currentPage === page
                ? "bg-blue-600 text-white shadow-sm"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 bg-transparent"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 text-sm font-medium rounded-lg text-gray-705 dark:text-gray-250 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-850 disabled:opacity-50 disabled:hover:bg-white dark:disabled:hover:bg-gray-900 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          Next &rarr;</button>
      </div>
    </div>
  );
}
