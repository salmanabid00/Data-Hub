import React from "react";

export default function CommentCard({ comment }) {
  const { name, email, body } = comment;

  const initial = name ? name.charAt(0).toUpperCase() : "C";

  return (
    
    <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-805 rounded-xl p-5 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start gap-3.5">
        
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
          {initial}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
              {name}
            </h4>
            <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {email}
            </span>
          </div>

          <p className="text-sm text-gray-650 dark:text-gray-300 leading-relaxed whitespace-pre-line">
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}
