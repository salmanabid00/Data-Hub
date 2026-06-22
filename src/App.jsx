import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { usePosts } from "./hooks/usePosts";
import { useUsers } from "./hooks/useUsers";
import { useTodos } from "./hooks/useTodos";
import Navbar from "./components/Navbar";
import StatBar from "./components/StatBar";
import PostsPage from "./pages/PostsPage";
import UsersPage from "./pages/UsersPage";
import TodosPage from "./pages/TodosPage";



function AppContent() {
  const { posts } = usePosts();
  const { users } = useUsers();
  const { todos, completedCount } = useTodos();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar />
      <StatBar
        postsCount={posts.length}
        usersCount={users.length}
        todosCount={todos.length}
        completedCount={completedCount}
      />
      <Routes>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/todos" element={<TodosPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </BrowserRouter>
  );
}