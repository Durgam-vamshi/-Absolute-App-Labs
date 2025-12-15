

import { login } from "../utils/auth";

const Login = ({ onLogin }) => {
  const handleLogin = (role) => {
    login(role);
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E3E3E3] p-4">
      <div className="bg-white rounded-xl  p-6 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center text-[#1B3C53] mb-6">
          Login
        </h2>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => handleLogin("admin")}
            className="bg-[#1B3C53] text-white py-2 rounded hover:bg-[#234C6A] transition"
          >
            Login as Admin
          </button>

          <button
            onClick={() => handleLogin("user")}
            className="bg-[#234C6A] text-white py-2 rounded hover:bg-[#1B3C53] transition"
          >
            Login as User
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;

