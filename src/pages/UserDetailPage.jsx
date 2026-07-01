import React from "react";
import { useParams, Link } from "react-router-dom";
import useUserDetail from "../hooks/useUserDetail";

function UserSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      
      <div className="w-24 h-8 bg-gray-200 dark:bg-gray-800 rounded-lg mb-6" />
      <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl p-6 md:p-8 mb-8 flex flex-col md:flex-row gap-6 items-center md:items-start">
        <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-850 shrink-0" />
        <div className="flex-1 space-y-4 w-full">
          <div className="w-1/3 h-6 bg-gray-200 dark:bg-gray-850 rounded" />
          <div className="w-1/2 h-4 bg-gray-200 dark:bg-gray-850 rounded" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <div className="w-full h-12 bg-gray-100 dark:bg-gray-850 rounded" />
            <div className="w-full h-12 bg-gray-100 dark:bg-gray-850 rounded" />
          </div>
        </div>
      </div>

    
      <div className="w-48 h-6 bg-gray-200 dark:bg-gray-800 rounded mb-4" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-xl p-5 space-y-3">
            <div className="w-12 h-4 bg-gray-250 dark:bg-gray-850 rounded" />
            <div className="w-full h-5 bg-gray-250 dark:bg-gray-850 rounded" />
            <div className="w-5/6 h-3 bg-gray-250 dark:bg-gray-850 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function UserDetailPage() {
  const { id } = useParams();
  const { user, posts, loading, error } = useUserDetail(id);

  if (loading) {
    return <UserSkeleton />;
  }

  if (error || !user) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          User Not Found
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          {error || "The user you are trying to view does not exist."}
        </p>
        <Link
          to="/users"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition"
        >
          &larr; Back to Users
        </Link>
      </div>
    );
  }

  
  const initials = user.name
    ? user.name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase()
    : "U";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-300">
      
      <Link
        to="/users"
        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-650 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-800 transition mb-6 cursor-pointer"
      >
        &larr; Back to Users
      </Link>
      <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 md:p-8 shadow-sm mb-8 flex flex-col md:flex-row gap-6 md:items-start">
       
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-2xl md:text-3xl font-extrabold flex items-center justify-center shadow-inner shrink-0 self-center md:self-start">
          {initials}
        </div>

      
        <div className="flex-1 min-w-0 text-center md:text-left">
          <h1 className="text-xl md:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">
            {user.name}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            @{user.username}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-left border-t border-gray-100 dark:border-gray-800 pt-6">
            {/* Contact details */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Contact Info
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <span>📧</span> <span className="truncate">{user.email}</span>
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <span>📞</span> <span>{user.phone}</span>
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <span>🌐</span>{" "}
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline truncate"
                >
                  {user.website}
                </a>
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
                  Company
                </h3>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {user.company?.name}
                </p>
                <p className="text-xs text-gray-550 dark:text-gray-400 italic">
                  "{user.company?.catchPhrase}"
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
                  Address
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {user.address?.suite}, {user.address?.street}
                </p>
                <p className="text-sm text-gray-750 dark:text-gray-300">
                  {user.address?.city}, {user.address?.zipcode}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-4">
          Posts by {user.name} ({posts.length})
        </h2>

        {posts.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 text-center text-gray-400">
            No posts found for this user.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/posts/${post.id}`}
                className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-805 rounded-xl p-5 hover:border-blue-450 dark:hover:border-blue-500 hover:shadow-md transition-all duration-200 flex flex-col gap-2.5"
              >
                <span className="text-[10px] font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-0.5 rounded-full self-start">
                  Post #{post.id}
                </span>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2 capitalize">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-550 dark:text-gray-400 line-clamp-3 leading-relaxed flex-1">
                  {post.body}
                </p>
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-455 mt-2 self-end">
                  Read post &rarr;
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
