import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  CreateDispatcher,
  UpdateDispatcher,
  GetDispatcherById,
} from "../../dataAccess/dispatcherDAL";
import { getUser } from "../../utils/auth";
import { toast } from "react-toastify";
import type { DispatcherForm } from "../../type/dispatcher";

const AddDispatcher = () => {
  const navigate = useNavigate();
  const { userId } = useParams<{ userId: string }>();

  const isEditMode = Boolean(userId);

  const user = getUser();
  const companyId = user?.companyId;

  const [formData, setFormData] = useState<DispatcherForm>({
    fullName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
  }>({});

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidPassword = (password: string) => /^[A-Z].{7,}$/.test(password);

  useEffect(() => {
    if (!isEditMode) return;

    const loadDispatcher = async () => {
      try {
        setPageLoading(true);
        const response = await GetDispatcherById(Number(userId));
        if (response.success && response.data) {
          setFormData({
            fullName: response.data.fullName ?? "",
            email: response.data.email ?? "",
            password: "",
          });
        }
      } catch {
        setError("Failed to load dispatcher details");
      } finally {
        setPageLoading(false);
      }
    };

    loadDispatcher();
  }, [isEditMode, userId]);

  const validateForm = () => {
    const newErrors: typeof errors = {};
  
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
  
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Enter a valid email address";
    } 
  
    if (!isEditMode) {
      if (!formData.password.trim()) {
        newErrors.password = "Password is required";
      } else if (!isValidPassword(formData.password)) {
        newErrors.password =
          "Password must be at least 8 characters and start with a capital letter";
      }
    } else {
      if (formData.password && !isValidPassword(formData.password)) {
        newErrors.password =
          "Password must be at least 8 characters and start with a capital letter";
      }
    }
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validateForm()) return;
    setLoading(true);

    try {
      if (isEditMode) {
        await UpdateDispatcher({
          userId: Number(userId),
          fullName: formData.fullName,
          email: formData.email,
          ...(formData.password && { password: formData.password }),
          isActive: true,
        });

        toast.success("Dispatcher updated successfully");
      } else {
        const result = await CreateDispatcher({
          companyId: Number(companyId),
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
        });

        toast.success(result.message);
      }

      navigate("/dispatchers");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Loading dispatcher details...
      </div>
    );
  }

  return (
    <div className="mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/dispatchers")}
          className="p-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditMode ? "Edit Dispatcher" : "Add Dispatcher"}
          </h1>
          <p className="text-gray-500 mt-1">
            {isEditMode
              ? "Update dispatcher information"
              : "Create a new dispatcher account"}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6"
      >
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                setErrors({ ...errors, fullName: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.fullName ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />
            {errors.fullName && (
              <p className="text-sm text-red-600 mt-1">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="text"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                setErrors({ ...errors, email: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.email ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isEditMode ? "New Password (optional)" : "Temporary Password"}
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => {
                setFormData({ ...formData, password: e.target.value });
                setErrors({ ...errors, password: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.password ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">{errors.password}</p>
            )}

            <p className="text-xs text-gray-500 mt-1">
              {isEditMode
                ? "Leave empty if you don't want to change the password"
                : "Dispatcher can change password after first login"}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={() => navigate("/dispatchers")}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700
            hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 rounded-lg bg-teal-600 text-white font-medium
            hover:bg-teal-700 transition disabled:opacity-60"
          >
            {loading
              ? "Saving..."
              : isEditMode
              ? "Update Dispatcher"
              : "Create Dispatcher"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddDispatcher;