import { useState } from 'react';
import { UserPlus, Building2, Users, Truck, Calendar } from 'lucide-react';
import type { CompanyRegistrationPayload, DispatcherRegistrationRequest, DriverRegistrationRequest, UserRole } from '../type/user';
import { RegisterCompany, RegisterDispatcher, RegisterDriver } from '../dataAccess/loginDAL';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

function SignUp() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('CompanyOwner');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [commonFields, setCommonFields] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
  });

  const [companyFields, setCompanyFields] = useState({
    companyName: '',
    businessAddress: '',
    taxId: '',
  });

  const [driverFields, setDriverFields] = useState({
    licenseNumber: '',
    licenseExpiryDate: '',
    companyId: '',
  });

  const [dispatcherFields, setDispatcherFields] = useState({
    companyId: '',
    employeeId: '',
  });

  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    companyName?: string;
    taxId?: string;
    terms?: string;
  }>({});

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isValidPassword = (password: string) => {
    return /^[A-Z].{7,}$/.test(password);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};

    if (selectedRole === "CompanyOwner") {
      if (!commonFields.fullName.trim()) {
        newErrors.fullName = "Full name is required";
      }
  
      if (!commonFields.email.trim()) {
        newErrors.email = "Email address is required";
      } else if (!isValidEmail(commonFields.email)) {
        newErrors.email = "Enter a valid email address";
      }
  
      if (!commonFields.password.trim()) {
        newErrors.password = "Password is required";
      } else if (!isValidPassword(commonFields.password)) {
        newErrors.password =
          "Password must be at least 8 characters and start with a capital letter";
      }
  
      if (!companyFields.companyName.trim()) {
        newErrors.companyName = "Company name is required";
      }

      if (!companyFields.taxId.trim()) {
        newErrors.taxId = "Tax ID is required";
      }

      if (!termsAccepted) {
        newErrors.terms = "You must accept the Terms & Conditions";
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    if (commonFields.password !== commonFields.confirmPassword) {
      toast.error("Password is not match")
      return;
    }
  
    setIsLoading(true);
  
    try {
      // COMPANY OWNER
      if (selectedRole === 'CompanyOwner') {
        const payload: CompanyRegistrationPayload = {
          fullName: commonFields.fullName,
          email: commonFields.email,
          password: commonFields.password,
          phoneNumber: commonFields.phone,
          companyName: companyFields.companyName,
          businessAddress: companyFields.businessAddress,
          taxId: companyFields.taxId,
        };

        try {
          const response = await RegisterCompany(payload);
          if (response.success) {
            toast.success(response.message || "Company registered successfully");
            navigate("/login");
          } else {
            toast.error(response.message || "Registration failed");
          }                                                                                                                           
        } catch (error) {
          toast.error('Registration failed');
        }
      }
  
      // DRIVER
      if (selectedRole === 'Driver') {
        const payload: DriverRegistrationRequest = {
          fullName: commonFields.fullName,
          email: commonFields.email,
          password: commonFields.password,
          phoneNumber: commonFields.phone,
          role: 'Driver',
          companyId: driverFields.companyId,
          licenseNumber: driverFields.licenseNumber,
          licenseExpiryDate: driverFields.licenseExpiryDate,
        };
        try {
          const result = await RegisterDriver(payload);
          toast.success(result.message || 'Driver registered successfully');
        } catch (err: any) {
          toast.error(err?.response?.data?.message || 'Driver registration failed');
        }
      }
  
      // DISPATCHER
      if (selectedRole === 'Dispatcher') {
        const payload: DispatcherRegistrationRequest = {
          fullName: commonFields.fullName,
          email: commonFields.email,
          password: commonFields.password,
          phoneNumber: commonFields.phone,
          role: 'Dispatcher',
          companyId: dispatcherFields.companyId,
          employeeId: dispatcherFields.employeeId,
        };

        try {
          const result = await RegisterDispatcher(payload);
          toast.success(result?.message || "Dispatcher registered successfully");
        } catch (err: any) {
          toast.error(err?.response?.data?.message || "Dispatcher registration failed");
        }
      }
  
    } catch (error) {
      console.error(error);
      alert('Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    { value: 'CompanyOwner' as UserRole, label: 'Company', icon: Building2, color: 'emerald' },
    // { value: 'Dispatcher' as UserRole, label: 'Dispatcher', icon: Users, color: 'blue' },
    // { value: 'Driver' as UserRole, label: 'Driver', icon: Truck, color: 'orange' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
              <UserPlus className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Create Account</h1>
            <p className="text-slate-600">Join our logistics platform today</p>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-slate-700 mb-3">
              I am signing up as a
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
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                      isSelected
                        ? `border-${role.color}-500 bg-${role.color}-50`
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isSelected ? `text-${role.color}-600` : 'text-slate-400'
                      }`}
                    />
                    <span
                      className={`text-sm font-medium ${
                        isSelected ? `text-${role.color}-700` : 'text-slate-600'
                      }`}
                    >
                      {role.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={commonFields.fullName}
                  onChange={(e) => {
                    setCommonFields({ ...commonFields, fullName: e.target.value });
                    setErrors({ ...errors, fullName: undefined });
                  }}
                  className={`w-full px-4 py-3 bg-slate-50 border rounded-lg ${errors.fullName ? "border-red-500" : "border-slate-200"} focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                />

                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={commonFields.phone}
                  onChange={(e) => setCommonFields({ ...commonFields, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder=""
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="text"
                value={commonFields.email}
                onChange={(e) => {
                  setCommonFields({ ...commonFields, email: e.target.value });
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={commonFields.password}
                  onChange={(e) => {
                    setCommonFields({ ...commonFields, password: e.target.value });
                    setErrors({ ...errors, password: undefined });
                  }}
                  className={`w-full px-4 py-3 bg-slate-50 border rounded-lg ${errors.password ? "border-red-500" : "border-slate-200"} focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                />

                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={commonFields.confirmPassword}
                  onChange={(e) =>
                    setCommonFields({ ...commonFields, confirmPassword: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder=""
                />
              </div>
            </div>

            {selectedRole === 'CompanyOwner' && (
              <div className="space-y-5 pt-4 border-t border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-emerald-600" />
                  Company Information
                </h3>

                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Company Name
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={companyFields.companyName}
                    onChange={(e) => {
                      setCompanyFields({ ...companyFields, companyName: e.target.value });
                      setErrors({ ...errors, companyName: undefined });
                    }}
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-lg ${errors.companyName ? "border-red-500" : "border-slate-200"} focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                  />

                  {errors.companyName && (
                    <p className="mt-1 text-sm text-red-600">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="businessAddress"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Business Address
                  </label>
                  <input
                    id="businessAddress"
                    type="text"
                    value={companyFields.businessAddress}
                    onChange={(e) =>
                      setCompanyFields({ ...companyFields, businessAddress: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder=""
                  />
                </div>

                <div>
                  <label htmlFor="taxId" className="block text-sm font-medium text-slate-700 mb-2">
                    Tax ID / Business Number
                  </label>
                  <input
                    id="taxId"
                    type="text"
                    value={companyFields.taxId}
                    onChange={(e) => {
                      setCompanyFields({ ...companyFields, taxId: e.target.value });
                      setErrors({ ...errors, taxId: undefined });
                    }}
                    className={`w-full px-4 py-3 bg-slate-50 border rounded-lg
    ${errors.taxId ? "border-red-500" : "border-slate-200"}
    focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                    placeholder=""
                  />

                  {errors.taxId && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.taxId}
                    </p>
                  )}
                </div>
              </div>
            )}

            {selectedRole === 'Driver' && (
              <div className="space-y-5 pt-4 border-t border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-orange-600" />
                  Driver Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="licenseNumber"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      License Number
                    </label>
                    <input
                      id="licenseNumber"
                      type="text"
                      required
                      value={driverFields.licenseNumber}
                      onChange={(e) =>
                        setDriverFields({ ...driverFields, licenseNumber: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      placeholder=""
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="licenseExpiryDate"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      License Expiry Date
                    </label>
                    <div className="relative">
                      <input
                        id="licenseExpiryDate"
                        type="date"
                        required
                        value={driverFields.licenseExpiryDate}
                        onChange={(e) =>
                          setDriverFields({ ...driverFields, licenseExpiryDate: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      />
                      <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="driverCompanyId"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Company ID / Code
                  </label>
                  <input
                    id="driverCompanyId"
                    type="text"
                    required
                    value={driverFields.companyId}
                    onChange={(e) =>
                      setDriverFields({ ...driverFields, companyId: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="Enter your company code"
                  />
                  <p className="mt-1 text-sm text-slate-500">
                    Enter the company code provided by your employer
                  </p>
                </div>
              </div>
            )}

            {selectedRole === 'Dispatcher' && (
              <div className="space-y-5 pt-4 border-t border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Dispatcher Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="dispatcherCompanyId"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Company ID / Code
                    </label>
                    <input
                      id="dispatcherCompanyId"
                      type="text"
                      required
                      value={dispatcherFields.companyId}
                      onChange={(e) =>
                        setDispatcherFields({ ...dispatcherFields, companyId: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      placeholder="Enter your company code"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="employeeId"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Employee ID
                    </label>
                    <input
                      id="employeeId"
                      type="text"
                      required
                      value={dispatcherFields.employeeId}
                      onChange={(e) =>
                        setDispatcherFields({ ...dispatcherFields, employeeId: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      placeholder="EMP12345"
                    />
                  </div>
                </div>

                <p className="text-sm text-slate-500">
                  Enter the company code and employee ID provided by your employer
                </p>
              </div>
            )}

            <div className="flex items-start pt-4">
              <input
                id="terms"
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => {
                  setTermsAccepted(e.target.checked);
                  setErrors({ ...errors, terms: undefined });
                }}
                className="w-4 h-4 mt-1 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500"
              />
              <label htmlFor="terms" className="ml-3 text-sm text-slate-600">
                I agree to the{' '}
                <a href="#" className="text-emerald-600 hover:text-emerald-700 font-medium">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-emerald-600 hover:text-emerald-700 font-medium">
                  Privacy Policy
                </a>
              </label>
            </div>
              {errors.terms && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.terms}
                </p>
              )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600">
              Already have an account?{' '}
              <span
                onClick={() => navigate("/login")}
                className="text-emerald-600 hover:text-emerald-700 font-semibold cursor-pointer"
              >
                Sign in
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;