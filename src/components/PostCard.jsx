export default function PostCard({ post }) {
  const { id, title, body, userId } = post;

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 flex flex-col gap-3 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all duration-200">
      {/* Top Badge Row */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">
          Post #{id}
        </span>
        <span className="text-xs text-gray-400 dark:text-gray-500">
          User {userId}
        </span>
      </div>

      <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-snug line-clamp-2 capitalize">
        {title}
      </h3>

      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3 flex-1">
        {body}
      </p>

      <div className="border-t border-gray-100 dark:border-gray-700 pt-3 flex justify-end">
        <span className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
          Read more →
        </span>
      </div>
    </div>
  );
}