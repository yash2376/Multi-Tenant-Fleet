import { useState } from 'react';
import { LogIn, Building2, Users, Truck } from 'lucide-react';
import { toast } from 'react-toastify';
import type { UserRole } from '../type/user';
import { LoginUser } from '../dataAccess/loginDAL';
import { useNavigate } from "react-router-dom";
import { getRefreshToken, setRefreshToken, setToken, setUser } from '../utils/auth';

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('CompanyOwner');
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const refreshToken = getRefreshToken();
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  if (rememberMe && refreshToken) {
    setRefreshToken(refreshToken);
  }

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    
    setIsLoading(true);

    try {
      const response = await LoginUser({
        email,
        password,
        role: selectedRole,
      });''
    
      if (!response.success) {
        toast.error(response.message);
        return;
      }
    
      const { token, user } = response.data;
    
      setToken(token);
      setUser(user);
      localStorage.setItem("role", user.role);

      if (user.role === "Driver") {
        navigate("/dashboard/driver", { replace: true });
      } else if (user.role === "Dispatcher") {
        navigate("/dashboard/dispatcher", { replace: true });
      } else if (user.role === "SuperAdmin") {
        navigate("/superadmin/users")
      } else {
        navigate("/dashboard", { replace: true });
      }
    
      toast.success(response.message);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
    
  };

  const handleOpenForgotPass = () => {
    navigate("/forgotpassword");
  }

  const roles = [
    { value: 'CompanyOwner' as UserRole, label: 'Company', icon: Building2, color: 'emerald' },
    { value: 'Dispatcher' as UserRole, label: 'Dispatcher', icon: Users, color: 'blue' },
    { value: 'Driver' as UserRole, label: 'Driver', icon: Truck, color: 'orange' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
              <LogIn className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Welcome Back</h1>
            <p className="text-slate-600">Sign in to your account</p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-3">
              Select Your Role
            </label>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.value;
                return (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => setSelectedRole(role.value)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${isSelected
                      ? `border-${role.color}-500 bg-${role.color}-50`
                      : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${isSelected ? `text-${role.color}-600` : 'text-slate-400'
                        }`}
                    />
                    <span
                      className={`text-sm font-medium ${isSelected ? `text-${role.color}-700` : 'text-slate-600'
                        }`}
                    >
                      {role.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="text"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors({ ...errors, email: undefined });
                }}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-lg
    ${errors.email ? "border-red-500" : "border-slate-200"}
    focus:outline-none focus:ring-2 focus:ring-emerald-500`}
              />

              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors({ ...errors, password: undefined });
                }}
                className={`w-full px-4 py-3 bg-slate-50 border rounded-lg ${errors.password ? "border-red-500" : "border-slate-200"} focus:outline-none focus:ring-2 focus:ring-emerald-500`}
              />

              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500"
                />
                <span className="ml-2 text-slate-600">Remember me</span>
              </label>
              <a onClick={handleOpenForgotPass} className="text-emerald-600 hover:text-emerald-700 font-medium">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600">
              Don't have an account?{' '}
              <span
                onClick={() => navigate("/register")}
                className="text-emerald-600 hover:text-emerald-700 font-semibold cursor-pointer"
              >
                Sign up
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;