import React from "react";
import { useParams, Link } from "react-router-dom";
import usePostDetail from "../hooks/usePostDetail";
import useComments from "../hooks/useComments";
import CommentCard from "../components/CommentCard";

function DetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      <div className="w-24 h-8 bg-gray-200 dark:bg-gray-800 rounded-lg mb-6" />
      <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl p-6 md:p-8 mb-8">
        <div className="w-1/4 h-4 bg-gray-200 dark:bg-gray-850 rounded mb-4" />
        <div className="w-3/4 h-8 bg-gray-200 dark:bg-gray-850 rounded mb-3" />
        <div className="w-full h-4 bg-gray-200 dark:bg-gray-850 rounded mb-2" />
        <div className="w-5/6 h-4 bg-gray-200 dark:bg-gray-850 rounded mb-2" />
        <div className="w-2/3 h-4 bg-gray-200 dark:bg-gray-850 rounded" />
      </div>
      <div className="w-32 h-6 bg-gray-200 dark:bg-gray-800 rounded mb-4" />

      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-xl p-5">
            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-850 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="w-1/3 h-4 bg-gray-200 dark:bg-gray-850 rounded" />
                <div className="w-full h-3 bg-gray-200 dark:bg-gray-850 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PostDetailPage() {
  const { id } = useParams();
  const { post, author, loading: postLoading, error: postError } = usePostDetail(id);
  const { comments, loading: commentsLoading, error: commentsError } = useComments(id);

  const loading = postLoading || commentsLoading;
  const error = postError || commentsError;

  if (loading) {
    return <DetailSkeleton />;
  }

  if (error || !post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Post Not Found</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          {error || "The post you are trying to view does not exist."}
        </p>
        <Link
          to="/posts"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition"
        >
          &larr; Back to Posts
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-300">
      <Link
        to="/posts"
        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-800 transition mb-6 cursor-pointer"
      >
        &larr; Back to Posts
      </Link>
      <article className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 md:p-8 shadow-sm mb-8">
        <header className="mb-5">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold bg-blue-105 dark:bg-blue-900/30 text-blue-650 dark:text-blue-400 px-3 py-1 rounded-full">
              Post #{post.id}
            </span>
            {author && (
              <Link
                to={`/users/${author.id}`}
                className="text-xs font-medium text-gray-550 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-450 hover:underline transition"
              >
                By {author.name} (User {post.userId})
              </Link>
            )}
          </div>
          <h1 className="text-xl md:text-3xl font-extrabold text-gray-900 dark:text-white capitalize leading-tight">
            {post.title}
          </h1>
        </header>

        <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
          {post.body}
        </p>
      </article>
      <section>
        <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-4">
          Comments ({comments.length})
 </h2>

        {comments.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 text-center text-gray-400">
            No comments yet.
          </div>
        ) : (
          <div className="space-y-4">
            {comments.map((comment) => (
              <CommentCard key={comment.id} comment={comment} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
