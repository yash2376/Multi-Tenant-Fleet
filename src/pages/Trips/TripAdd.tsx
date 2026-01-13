import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { createTrip, getAvailableDrivers, getAvailableResources, getLicensePlates, getTripById, updateTrip } from "../../dataAccess/tripDAL";
import { getUser } from "../../utils/auth";
import { toast } from "react-toastify";

export interface Trip {
  trip_id: string;
  company_id: string;
  vehicle_id: string;
  driver_id: string;
  origin: string;
  destination: string;
  scheduledStartTime: string;
  scheduledEndTime: string;
  tripStatus: "Planned" | "In Progress" | "Completed" | "Cancelled";
}

const emptyForm: Trip = {
  trip_id: "",
  company_id: "",
  vehicle_id: "",
  driver_id: "",
  origin: "",
  destination: "",
  scheduledStartTime: "",
  scheduledEndTime: "",
  tripStatus: "Planned",
};

const TripAdd = () => {
  const user = getUser();
  const comapanyId = user?.companyId;
  const navigate = useNavigate();
  const { tripId } = useParams();
  const isEditMode = Boolean(tripId);
  const [vehicles, setVehicles] = useState<{ vehicleId: number; licensePlate: string }[]>([]);
  const [drivers, setDrivers] = useState<{ driverId: number; fullName: string }[]>([]);
  const [formData, setFormData] = useState<Trip>(emptyForm);
  const [errors, setErrors] = useState<{
    origin?: string;
    destination?: string;
    scheduledStartTime?: string;
    scheduledEndTime?: string;
  }>({});

  // useEffect(() => {
  //   if (!comapanyId) return;

  //   const loadVehicles = async () => {
  //     try {
  //       const res = await getLicensePlates(comapanyId);
  //       const resDriver = await getAvailableDrivers(comapanyId);
  //       if (res?.success) {
  //         setVehicles(res.data);
  //       }
  //       if (res?.success) {
  //         setDrivers(resDriver.data);
  //       }
  //     } catch (error) {
  //       console.error("Failed to load vehicles", error);
  //     }
  //   };

  //   loadVehicles();
  // }, [isEditMode, comapanyId]);  

  useEffect(() => {
    debugger
    if (!comapanyId) return;

    const loadResources = async () => {
      const payload = {
        companyId: Number(comapanyId),
        startTime: formData.scheduledStartTime || undefined,
        endTime: formData.scheduledEndTime || undefined,
      }
      try {
        const res = await getAvailableResources(payload);

        if (res.data.success) {
          setVehicles(res.data.data.vehicles);
          setDrivers(res.data.data.drivers);
        }
      } catch (err) {
        console.error(err);
      }
    };

    loadResources();
  }, [
    comapanyId,
    formData.scheduledStartTime,
    formData.scheduledEndTime
  ]);

  // useEffect(() => {
  //   if (!isEditMode || !tripId) return;

  //   const loadTrip = async () => {
  //     try {
  //       const response = await getTripById(Number(tripId));
  //       debugger
  //       if (response?.success) {
  //         const t = response.data;
  //         setFormData({
  //           trip_id: tripId.toString(),
  //           company_id: comapanyId?.toString() ?? "",
  //           vehicle_id: t.vehicleId ? t.vehicleId.toString() : "",
  //           driver_id: t.driverId ? t.driverId.toString() : "",
  //           origin: t.origin,
  //           destination: t.destination,
  //           scheduledStartTime: t.scheduledStartTime,
  //           scheduledEndTime: t.scheduledEndTime,
  //           tripStatus: t.tripStatus || 'Planned',
  //         });
  //       }
  //     } catch (err) {
  //       console.error("Failed to load trip", err);
  //     }
  //   };

  //   loadTrip();
  // }, [isEditMode, tripId, comapanyId]);

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!formData.origin.trim()) {
      newErrors.origin = "Origin is required";
    }

    if (!formData.destination.trim()) {
      newErrors.destination = "Destination is required";
    }

    if (!formData.scheduledStartTime) {
      newErrors.scheduledStartTime = "Start time is required";
    }

    if (!formData.scheduledEndTime) {
      newErrors.scheduledEndTime = "End time is required";
    } else if (
      formData.scheduledStartTime &&
      new Date(formData.scheduledEndTime) <= new Date(formData.scheduledStartTime)
    ) {
      newErrors.scheduledEndTime = "End time must be after start time";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const payload = {
        companyId: Number(comapanyId),
        vehicleId: formData.vehicle_id ? Number(formData.vehicle_id) : null,
        driverId: formData.driver_id ? Number(formData.driver_id) : null,
        origin: formData.origin,
        destination: formData.destination,
        scheduledStartTime: formData.scheduledStartTime,
        scheduledEndTime: formData.scheduledEndTime,
        tripStatus: formData.tripStatus
      };

      const result = isEditMode ? await updateTrip(Number(tripId), payload) : await createTrip(payload);
      toast.success(result.message);
      navigate("/trips");
    } catch (error: any) {
      console.error("Create Trip failed", error);
      alert(error?.response?.data?.message || "Failed to create trip");
    }
  };

  return (
    <div className="mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/trips")}
          className="h-9 w-9 rounded-lg border border-gray-300
                     flex items-center justify-center
                     hover:bg-gray-100"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            {isEditMode ? "Edit Trip" : "Add Trip"}
          </h1>
          <p className="text-sm text-gray-500">
            {isEditMode ? "Update trip details" : "Create a new trip"}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">

            <div>
              <label className="block mb-1.5 text-sm font-medium text-gray-700">
                Vehicle
              </label>

              <select
                value={formData.vehicle_id}
                onChange={(e) =>
                  setFormData({ ...formData, vehicle_id: e.target.value })
                }
                className="w-full h-12 rounded-lg border border-gray-200
               px-4 text-sm shadow-sm
               focus:border-teal-500
               focus:ring-1 focus:ring-teal-500
               outline-none"
              >
                <option value="">Select Vehicle</option>

                {vehicles.map((v) => (
                  <option key={v.vehicleId} value={v.vehicleId}>
                    {v.licensePlate}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-medium text-gray-700">
                Driver
              </label>
              <select
                value={formData.driver_id}
                onChange={(e) =>
                  setFormData({ ...formData, driver_id: e.target.value })
                }
                className="w-full h-12 rounded-lg border px-4 text-sm"
              >
                <option value="">Select Driver</option>

                {drivers.map((d) => (
                  <option key={d.driverId} value={d.driverId}>
                    {d.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-medium text-gray-700">
                Origin *
              </label>
              <input
                placeholder="Origin Location"
                value={formData.origin}
                onChange={(e) => {
                  setFormData({ ...formData, origin: e.target.value });
                  setErrors({ ...errors, origin: undefined });
                }}
                className={`w-full h-12 rounded-lg border px-4 ${errors.origin ? "border-red-500" : "border-gray-200"} focus:ring-1 focus:ring-teal-500`}
              />
              {errors.origin && (
                <p className="text-sm text-red-600 mt-1">{errors.origin}</p>
              )}
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-medium text-gray-700">
                Destination *
              </label>
              <input
                placeholder="Destination Location"
                value={formData.destination}
                onChange={(e) => {
                  setFormData({ ...formData, destination: e.target.value });
                  setErrors({ ...errors, destination: undefined });
                }}
                className={`w-full h-12 rounded-lg border px-4 text-sm ${errors.destination ? "border-red-500" : "border-gray-200"} focus:ring-1 focus:ring-teal-500`}
              />
              {errors.destination && (
                <p className="text-sm text-red-600 mt-1">
                  {errors.destination}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-medium text-gray-700">
                Start Time *
              </label>
              <input
                type="datetime-local"
                value={formData.scheduledStartTime}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    scheduledStartTime: e.target.value,
                  });
                  setErrors({ ...errors, scheduledStartTime: undefined });
                }}
                className={`w-full h-12 rounded-lg border px-4 text-sm ${errors.scheduledStartTime ? "border-red-500" : "border-gray-200"} focus:ring-1 focus:ring-teal-500`}
              />
              {errors.scheduledStartTime && (
                <p className="text-sm text-red-600 mt-1">
                  {errors.scheduledStartTime}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-medium text-gray-700">
                End Time *
              </label>
              <input
                type="datetime-local"
                value={formData.scheduledEndTime}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    scheduledEndTime: e.target.value,
                  });
                  setErrors({ ...errors, scheduledEndTime: undefined });
                }}
                className={`w-full h-12 rounded-lg border px-4 text-sm ${errors.scheduledEndTime ? "border-red-500" : "border-gray-200"} focus:ring-1 focus:ring-teal-500`} />
              {errors.scheduledEndTime && (
                <p className="text-sm text-red-600 mt-1">
                  {errors.scheduledEndTime}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-medium text-gray-700">
                Trip Status
              </label>
              <select
                value={formData.tripStatus}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tripStatus: e.target.value as any,
                  })
                }
                className="w-full h-12 rounded-lg border border-gray-200
                           px-4 text-sm shadow-sm
                           focus:border-teal-500
                           focus:ring-1 focus:ring-teal-500
                           outline-none"
              >
                <option value="Planned">Planned</option>
                <option value="Assigned">Assigned</option>
                {/* <option value="Accepted">Accepted</option>
                <option value="Started">Started</option> */}
                {/* <option value="Cancelled">Cancelled</option> */}
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate("/trips")}
              className="px-4 py-2 rounded-lg border border-gray-300
                         text-sm hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-teal-600 text-white
                         text-sm hover:bg-teal-700"
            >
              {isEditMode ? "Update Trip" : "Create Trip"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TripAdd;
