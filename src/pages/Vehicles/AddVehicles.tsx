import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { CreateVehicle, GetVehicleById, UpdateVehicle } from "../../dataAccess/vehicleDAL";
import { getUser } from "../../utils/auth";
import { toast } from "react-toastify";

const emptyForm = {
  licensePlate: "",
  make: "",
  model: "",
  manufacturingYear: new Date().getFullYear() || 0,
  vin: "",
  insuranceExpiryDate: "",
  isActive: true,
};

const AddVehicles = () => {
  const navigate = useNavigate();
  const user = getUser();
  const companyId = user?.companyId;
  const { vehicleId } = useParams<{ vehicleId: string }>();

  const isEditMode = Boolean(vehicleId);

  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    licensePlate?: string;
    vin?: string;
    make?: string;
    model?: string;
    manufacturingYear?: string;
    insuranceExpiryDate?: string;
  }>({});

  useEffect(() => {
    if (!isEditMode) return;

    const loadVehicle = async () => {
      try {
        setPageLoading(true);
        const response = await GetVehicleById(Number(vehicleId));
        const data = response.data;
        setFormData({
            licensePlate: data.licensePlate,
            make: data.make,
            model: data.model,
            manufacturingYear: data.manufacturingYear,
            vin: data.vin,
            insuranceExpiryDate: data.insuranceExpiryDate,
            isActive: data.isActive,
        });
      } catch {
        setError("Failed to load vehicle");
      } finally {
        setPageLoading(false);
      }
    };

    loadVehicle();
  }, [isEditMode, vehicleId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};

    if (!formData.licensePlate.trim()) {
      newErrors.licensePlate = "License plate is required";
    }

    if (!formData.vin.trim()) {
      newErrors.vin = "VIN is required";
    }

    if (!formData.make.trim()) {
      newErrors.make = "Make is required";
    }

    if (!formData.model.trim()) {
      newErrors.model = "Model is required";
    }

    if (!formData.manufacturingYear || formData.manufacturingYear < 1900) {
      newErrors.manufacturingYear = "Enter a valid manufacturing year";
    }

    if (!formData.insuranceExpiryDate) {
      newErrors.insuranceExpiryDate = "Insurance expiry date is required";
    }
    
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setError(null);
    try {
      if (isEditMode) {
        const result = await UpdateVehicle({
          vehicleId: Number(vehicleId),
          companyId: Number(companyId),
          ...formData,
        });
        toast.success(result.message ? result.message : "");
        navigate("/vehicles");
      } else {
        const result = await CreateVehicle({
            companyId: Number(companyId),
          ...formData,
        });
        if (result.success) {
          toast.success(result.message);
          navigate("/vehicles");
        } else {
          toast.error(result.message);
        }
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Loading vehicle details...
      </div>
    );
  }

  return (
    <div className="mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/vehicles")}
          className="p-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditMode ? "Edit Vehicle" : "Add Vehicle"}
          </h1>
          <p className="text-gray-500 mt-1">
            {isEditMode
              ? "Update vehicle information"
              : "Register a new vehicle"}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              License Plate
            </label>
            <input
              value={formData.licensePlate}
              onChange={(e) => {
                setFormData({ ...formData, licensePlate: e.target.value });
                setErrors({ ...errors, licensePlate: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.licensePlate ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />

            {errors.licensePlate && (
              <p className="mt-1 text-sm text-red-600">{errors.licensePlate}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              VIN (must be 17 Char)
            </label>
            <input
              value={formData.vin}
              onChange={(e) => {
                setFormData({ ...formData, vin: e.target.value });
                setErrors({ ...errors, vin: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.vin ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />
            {errors.vin && (
              <p className="mt-1 text-sm text-red-600">{errors.vin}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Make
            </label>
            <input
              value={formData.make}
              onChange={(e) => {
                setFormData({ ...formData, make: e.target.value });
                setErrors({ ...errors, make: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.make ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />
            {errors.make && (
              <p className="mt-1 text-sm text-red-600">{errors.make}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Model
            </label>
            <input
              value={formData.model}
              onChange={(e) => {
                setFormData({ ...formData, model: e.target.value });
                setErrors({ ...errors, model: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.model ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />
            {errors.model && (
              <p className="mt-1 text-sm text-red-600">{errors.model}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Manufacturing Year
            </label>
            <input
              type="number"
              value={formData.manufacturingYear || ""}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  manufacturingYear: e.target.value
                    ? Number(e.target.value)
                    : 0,
                });
                setErrors({ ...errors, manufacturingYear: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
  ${errors.manufacturingYear ? "border-red-500" : "border-gray-300"}
  focus:ring-2 focus:ring-teal-500`}
            />
            {errors.manufacturingYear && (
              <p className="mt-1 text-sm text-red-600">
                {errors.manufacturingYear}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Insurance Expiry Date
            </label>
            <input
              type="date"
              value={formData.insuranceExpiryDate}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  insuranceExpiryDate: e.target.value,
                });
                setErrors({ ...errors, insuranceExpiryDate: undefined });
              }}
              className={`w-full px-4 py-2.5 border rounded-lg
    ${errors.insuranceExpiryDate ? "border-red-500" : "border-gray-300"}
    focus:ring-2 focus:ring-teal-500`}
            />
            {errors.insuranceExpiryDate && (
              <p className="mt-1 text-sm text-red-600">
                {errors.insuranceExpiryDate}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) =>
              setFormData({ ...formData, isActive: e.target.checked })
            }
            className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
          />
          <span className="text-sm text-gray-700">
            Vehicle is active
          </span>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={() => navigate("/vehicles")}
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
              ? "Update Vehicle"
              : "Add Vehicle"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddVehicles;