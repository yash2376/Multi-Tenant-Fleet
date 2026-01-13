import { Outlet, useLocation, useNavigate } from "react-router-dom";

const AuthLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isSignIn = location.pathname === "/login";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <button
          onClick={() => navigate("/login")}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            isSignIn
              ? "bg-emerald-600 text-white shadow-lg"
              : "bg-white text-slate-700 hover:bg-slate-50 shadow"
          }`}
        >
          Sign In
        </button>

        <button
          onClick={() => navigate("/register")}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            !isSignIn
              ? "bg-emerald-600 text-white shadow-lg"
              : "bg-white text-slate-700 hover:bg-slate-50 shadow"
          }`}
        >
          Sign Up
        </button>
      </div>

      <Outlet />
    </div>
  );
};

export default AuthLayout;