export default function TodoItem({ todo, onToggle }) {
  const { id, title, completed } = todo;

  return (

    <div
      onClick={() => onToggle(id)}
      className="flex items-center gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 cursor-pointer hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 mb-2"
    >
      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
        completed
          ? "bg-green-500 border-2 border-green-500"
          : "border-2 border-gray-300 dark:border-gray-600"
      }`}>
        {completed && (
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>

      <p className={`text-sm flex-1 capitalize transition-colors duration-200 ${
        completed
          ? "line-through text-gray-400 dark:text-gray-500"
          : "text-gray-800 dark:text-gray-200"
      }`}>
        {title}
      </p>
      <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full shrink-0">
        #{id}
      </span>
    </div>
  );
}
