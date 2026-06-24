import { usePosts }  from "../hooks/usePosts";
import { useUsers }  from "../hooks/useUsers";
import { useTodos }  from "../hooks/useTodos";
import { useAuth }   from "../context/AuthContext";

export default function DashboardPage() {
  const { posts } = usePosts();
  const { users }  = useUsers();
  const { todos, completedCount } = useTodos();
  const { authUser } = useAuth();

  const pendingCount = todos.length - completedCount;
  const completedPct = todos.length
    ? Math.round((completedCount / todos.length) * 100)
    : 0;

  const postsPerUser = users.slice(0, 5).map(u => ({
    name: u.name.split(" ")[0],
    count: posts.filter(p => p.userId === u.id).length,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
           Welcome back, {authUser?.name}!
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Here's your DataHub overvie</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Posts",  value: posts.length,    color: "blue",   icon: "📄" },
          { label: "Total Users",  value: users.length,    color: "green",  icon: "👤" },
          { label: "Completed",    value: completedCount,  color: "purple", icon: "✅" },
          { label: "Pending",      value: pendingCount,    color: "amber",  icon: "⏳" },
        ].map(stat => (
          <div key={stat.label}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
            <p className="text-2xl mb-1">{stat.icon}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {stat.value || "—"}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
             Todo Progress
          </h2>
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Completed</span>
            <span>{completedPct}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3 mb-4">
            <div
              className="bg-blue-500 h-3 rounded-full transition-all duration-700"
              style={{ width: `${completedPct}%` }}
            />
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-green-600 dark:text-green-400 font-medium">
              ✅ {completedCount} Done
            </span>
            <span className="text-amber-600 dark:text-amber-400 font-medium">
              ⏳ {pendingCount} Pending
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            📝 Posts Per User (Top 5)
          </h2>
          <div className="flex flex-col gap-3">
            {postsPerUser.map(u => (
              <div key={u.name}>
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                  <span>{u.name}</span>
                  <span>{u.count} posts</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(u.count / 20) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            🕐 Recent Posts
          </h2>
          <div className="flex flex-col gap-2">
            {posts.slice(0, 5).map(p => (
              <div key={p.id}
                className="flex items-start gap-2 py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full flex-shrink-0">
                  #{p.id}
                </span>
                <p className="text-xs text-gray-700 dark:text-gray-300 capitalize line-clamp-1">
                  {p.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            👥 All Users
          </h2>
          <div className="flex flex-col gap-2">
            {users.slice(0, 5).map(u => (
              <div key={u.id}
                className="flex items-center gap-2 py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <div className="w-7 h-7 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {u.name[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-800 dark:text-gray-200 truncate">{u.name}</p>
                  <p className="text-xs text-gray-400 truncate">{u.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}