import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import supabase from "../supabase";
import { toast } from "react-toastify";




export default function ProfilePage() {
  const { authUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(
    authUser?.user_metadata?.full_name || ""
  );
  const [updating, setUpdating] = useState(false);



  const fullName = authUser?.user_metadata?.full_name || "";
  const email = authUser?.email || "";
  const createdDate = authUser?.created_at
    ? new Date(authUser.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  const initials = fullName
    ? fullName
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase()
    : email.charAt(0).toUpperCase();

  const handleSave = async (e) => {
    e.preventDefault();
    if (!newName.trim()) {
      toast.error("Full name is required.");
      return;
    }

    setUpdating(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: { full_name: newName.trim() },
      });
      if (error) throw error;
      toast.success("Display name updated successfully!");
      setIsEditing(false);
    } catch (err) {
      toast.error(err.message || "Failed to update name.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-300">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-655 dark:text-gray-305 hover:bg-gray-105 dark:hover:bg-gray-800 rounded-lg border border-gray-205 dark:border-gray-800 transition mb-8 cursor-pointer"
      >
        &larr; Back to Dashboard
      </Link>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700 relative" />

        <div className="px-6 pb-8 relative flex flex-col items-center text-center">
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-3xl md:text-4xl font-extrabold flex items-center justify-center border-4 border-white dark:border-gray-900 shadow-lg -mt-12 md:-mt-14 shrink-0">
            {initials}
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 mt-4 border border-emerald-200 dark:border-emerald-900/50">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Logged in with Supabase
          </span>

          <div className="w-full max-w-md mt-6">
            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="text-left text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block mb-1.5">
                    Update Full Name
                  </label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Enter full name..."
                    className="w-full px-4 py-2 text-sm border border-gray-200 dark:border-gray-805 rounded-xl bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
                <div className="flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setNewName(fullName);
                    }}
                    className="px-4 py-2 text-sm font-semibold text-gray-550 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updating}
                    className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow transition disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    {updating ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center justify-center gap-2">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                    {fullName || "No Name Set"}
                  </h2>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-1 rounded text-blue-600 dark:text-blue-450 hover:bg-blue-50 dark:hover:bg-blue-900/25 transition cursor-pointer"
                    title="Edit Name"
                  >
                    <svg
                      className="w-4.5 h-4.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                      />
                    </svg>
                  </button>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {email}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Profile Card Footer/Additional Metadata Details */}
        <div className="border-t border-gray-105 dark:border-gray-805 bg-gray-50 dark:bg-gray-900/50 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">
              Supabase User ID
            </span>
            <p className="text-xs font-mono text-gray-700 dark:text-gray-300 select-all truncate bg-gray-100 dark:bg-gray-800 p-2 rounded-lg">
              {authUser?.id}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider block">
              Account Created
            </span>
            <p className="text-sm font-semibold text-gray-850 dark:text-gray-200">
              {createdDate}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
