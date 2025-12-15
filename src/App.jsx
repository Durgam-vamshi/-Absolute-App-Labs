import { useState } from "react";
import AdminPanel from "./components/AdminPanel";
import UserDashboard from "./components/UserDashboard";
import Login from "./pages/Login";
import ProtectedRoute from "./pages/ProtectedRoute";
import { getRole, logout, isAuthenticated } from "./utils/auth";

const App = () => {
  const [isAuth, setIsAuth] = useState(isAuthenticated());

  const handleLogout = () => {
    logout();
    setIsAuth(false);
  };

  if (!isAuth) {
    return <Login onLogin={() => setIsAuth(true)} />;
  }

  const role = getRole();

  return (
    <div className="min-h-screen bg-[#E3E3E3]">
      {/* Header */}
      <header className="bg-[#1B3C53] text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h3 className="text-sm sm:text-base">
          Logged in as: <span className="font-semibold capitalize">{role}</span>
        </h3>

        <button
          onClick={handleLogout}
          className="bg-yellow-800 px-4 py-1.5 rounded text-sm transition"
        >
          Logout
        </button>
      </header>

      <main className="p-4 md:p-6">
        <ProtectedRoute>
          {role === "admin" && <AdminPanel />}
          {role === "user" && <UserDashboard />}
        </ProtectedRoute>
      </main>
    </div>
  );
};

export default App;
