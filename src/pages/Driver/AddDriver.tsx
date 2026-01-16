import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  CreateDriver,
  UpdateDriver,
  GetDriverById,
} from "../../dataAccess/driverDAL";
import { getUser } from "../../utils/auth";
import { toast } from "react-toastify";
import type { DriverForm } from "../../type/drivers";

const emptyForm: DriverForm = {
  fullName: "",
  email: "",
  password: "",
  licenseNumber: "",
  licenseExpiryDate: "",
  availabilityStatus: "Available",
};

const AddDriver = () => {
  const navigate = useNavigate();
  const { driverId } = useParams<{ driverId: string }>();
  const isEditMode = Boolean(driverId);

  const user = getUser();
  const companyId = user?.companyId;

  const [formData, setFormData] = useState<DriverForm>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    licenseNumber?: string;
    licenseExpiryDate?: string;
    availabilityStatus?: string;
  }>({});

  useEffect(() => {
    if (!isEditMode) return;

    const loadDriver = async () => {
      try {
        setPageLoading(true);
        const response = await GetDriverById(Number(driverId));

        if (response.success && response.data) {
          setFormData({
            fullName: response.data.fullName,
            email: response.data.email,
            password: "",
            licenseNumber: response.data.licenseNumber,
            licenseExpiryDate: response.data.licenseExpiryDate,
            availabilityStatus: response.data.availabilityStatus,
          });
        } else {
          setError(response.message || "Failed to load driver details");
        }
      } catch {
        setError("Failed to load driver details");
      } finally {
        setPageLoading(false);
      }
    };

    loadDriver();
  }, [isEditMode, driverId]);

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!formData.fullName.trim())
      newErrors.fullName = "Full name is required";

    if (!formData.email.trim()) {
        newErrors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
        newErrors.email = "Enter a valid email address";
    }

    if (!isEditMode) {
      if (!formData.password || !formData.password.trim()) {
        newErrors.password = "Password is required";
      } else if (!isValidPassword(formData.password)) {
        newErrors.password =
          "Password must be at least 8 characters and start with a capital letter";
      }
    }

    if (isEditMode && formData.password?.trim()) {
      if (!isValidPassword(formData.password)) {
        newErrors.password =
          "Password must be at least 8 characters and start with a capital letter";
      }
    }

    if (!formData.licenseNumber.trim())
      newErrors.licenseNumber = "License number is required";

    if (!formData.licenseExpiryDate)
      newErrors.licenseExpiryDate = "License expiry date is required";

    if (!formData.availabilityStatus)
      newErrors.availabilityStatus = "Availability status is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidPassword = (password: string) => /^[A-Z].{7,}$/.test(password);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validateForm()) return;
    setLoading(true);

    try {
      if (isEditMode) {
        const response = await UpdateDriver({
          driverId: Number(driverId),
          fullName: formData.fullName,
          email: formData.email,
          licenseNumber: formData.licenseNumber,
          licenseExpiryDate: formData.licenseExpiryDate,
          availabilityStatus: formData.availabilityStatus,
          isActive: true,
          ...(formData.password && { password: formData.password }),
        });

        if (!response.success) {
          throw new Error(response.message);
        }

        toast.success("Driver updated successfully");
      } else {
        const response = await CreateDriver({
          companyId: Number(companyId),
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password!,
          licenseNumber: formData.licenseNumber,
          licenseExpiryDate: formData.licenseExpiryDate,
          availabilityStatus: formData.availabilityStatus,
        });

        if (!response.success) {
          throw new Error(response.message);
        }

        toast.success("Driver created successfully");
      }

      navigate("/drivers");
    } catch (err: any) {
      setError(err.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Loading driver details...
      </div>
    );
  }

  return (
    <div className="mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/drivers")}
          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditMode ? "Edit Driver" : "Add Driver"}
          </h1>
          <p className="text-gray-500 mt-1">
            {isEditMode
              ? "Update driver information"
              : "Register a new driver"}
          </p>
        </div>
      </div>

      <form
        noValidate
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
              Email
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
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              License Number
            </label>
            <input
              value={formData.licenseNumber}
              onChange={(e) => {
                setFormData({ ...formData, licenseNumber: e.target.value });
                setErrors({ ...errors, licenseNumber: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.licenseNumber ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />
            {errors.licenseNumber && (
              <p className="text-sm text-red-600 mt-1">{errors.licenseNumber}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              License Expiry Date (must be in the future)
            </label>
            <input
              type="date"
              value={formData.licenseExpiryDate}
              onChange={(e) => {
                setFormData({ ...formData, licenseExpiryDate: e.target.value });
                setErrors({ ...errors, licenseExpiryDate: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.licenseExpiryDate ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />
            {errors.licenseExpiryDate && (
              <p className="text-sm text-red-600 mt-1">
                {errors.licenseExpiryDate}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Availability Status
            </label>
            <select
              value={formData.availabilityStatus}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  availabilityStatus: e.target.value as "Available" | "Unavailable",
                });
                setErrors({ ...errors, availabilityStatus: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.availabilityStatus ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            >
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={() => navigate("/drivers")}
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
                ? "Update Driver"
                : "Create Driver"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddDriver;