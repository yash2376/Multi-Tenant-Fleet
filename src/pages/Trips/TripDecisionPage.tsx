import { useNavigate } from "react-router-dom";
import { MapPin, Calendar, Truck, Check, X, Route } from "lucide-react";
import { useEffect, useState } from "react";
import { acceptTrip, cancelTrip, getAssignedTripsByDriver } from "../../dataAccess/tripDAL";
import { getUser } from "../../utils/auth";
import type { DriverAcceptTrip } from "../../utils/trip";
import { toast } from "react-toastify";

const TripDecisionPage = () => {
  const navigate = useNavigate();
  const user = getUser();
  const driverId = user?.driverId;

  const [trips, setTrips] = useState<DriverAcceptTrip[]>([]);
  const [selectedTrip, setSelectedTrip] = useState<DriverAcceptTrip | null>(null);
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!driverId) return;

    const loadTrips = async () => {
      try {
        const res = await getAssignedTripsByDriver(driverId);

        if (res.success) {
          const mappedTrips: DriverAcceptTrip[] = res.data.map((t) => ({
            id: t.tripId.toString(),
            trip_id: `TRP-${t.tripId}`,
            company_name: t.companyName ?? "—",
            vehicle: t.licensePlate ?? "—",
            driver: t.driverName ?? "—",
            origin: t.origin,
            destination: t.destination,
            scheduledStartTime: t.scheduledStartTime,
            scheduledEndTime: t.scheduledEndTime,
            trip_status: t.tripStatus,
          }));

          setTrips(mappedTrips);
          setSelectedTrip(mappedTrips[0] ?? null);
        }
      } finally {
        setLoading(false);
      }
    };

    loadTrips();
  }, [driverId]);

  const handleAcceptTrip = async () => {
    if (!selectedTrip) return;
    try {
        const res = await acceptTrip(driverId || 0, Number(selectedTrip.id));
      debugger
      if (res.success) {
        toast.success("Trip accepted successfully");
        navigate("/dashboard/driver");
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Failed to accept trip");
    }
  };

  const handleCancelTrip = async () => {
    if (!selectedTrip || !driverId) return;
  
    try {
      const res = await cancelTrip(Number(selectedTrip.id), driverId);
  
      if (res.success) {
        toast.success("Trip cancelled successfully");
        navigate("/trips");
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Failed to cancel trip");
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!selectedTrip) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm
                        max-w-md w-full text-center p-8">
          
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center
                          rounded-full bg-teal-50">
            <Route className="h-7 w-7 text-teal-600" />
          </div>
  
          <h2 className="text-lg font-semibold text-gray-900">
            No Assigned Trips
          </h2>
  
          <p className="mt-2 text-sm text-gray-500">
            You don’t have any trips assigned at the moment.
            Once a dispatcher assigns a trip, it will appear here.
          </p>
  
          <div className="mt-6">
            <button
              onClick={() => navigate("/dashboard")}
              className="inline-flex items-center gap-2 px-5 py-2
                         rounded-lg bg-teal-600 text-white text-sm
                         hover:bg-teal-700 transition"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }  

  return (
    <div className="mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">
          Trip Assignment
        </h1>
        <p className="text-sm text-gray-500">
          Review trip details before accepting
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-5">
        <div>
          <p className="text-sm text-gray-500">Company</p>
          <p className="font-medium text-gray-900">
            {selectedTrip.company_name}
          </p>
        </div>

        <div className="flex gap-3">
          <MapPin className="w-5 h-5 text-teal-600 mt-1" />
          <div>
            <p className="font-medium text-gray-900">
              {selectedTrip.origin}
            </p>
            <p className="text-sm text-gray-500">
              → {selectedTrip.destination}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Calendar className="w-5 h-5 text-teal-600 mt-1" />
          <div className="text-sm">
            <p className="text-gray-900">
              {new Date(
                selectedTrip.scheduledStartTime
              ).toLocaleString()}
            </p>
            <p className="text-gray-500">
              to{" "}
              {new Date(
                selectedTrip.scheduledEndTime
              ).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Truck className="w-5 h-5 text-teal-600 mt-1" />
          <div>
            <p className="font-medium text-gray-900">
              {selectedTrip.vehicle}
            </p>
          </div>
        </div>

        <span className="inline-flex px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium">
          {selectedTrip.trip_status}
        </span>
      </div>

      <div className="flex justify-end gap-4">
        <button
          onClick={() => setShowDeclineModal(true)}
          className="flex items-center gap-2 px-5 py-2 rounded-lg
                     border border-red-200 text-red-700 hover:bg-red-50"
        >
          <X className="w-4 h-4" />
          Decline
        </button>

        <button
          onClick={handleAcceptTrip}
          className="flex items-center gap-2 px-5 py-2 rounded-lg
                     bg-green-600 text-white hover:bg-green-700"
        >
          <Check className="w-4 h-4" />
          Accept Trip
        </button>
      </div>

      {showDeclineModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl w-full max-w-sm p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-900">
              Cancel Trip?
            </h2>

            <p className="text-sm text-gray-600">
              Are you sure you want to cancel this trip?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeclineModal(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-sm"
              >
                Keep Continue
              </button>

            <button
                onClick={handleCancelTrip}
                className="px-4 py-2 rounded-lg bg-red-600 text-white
                            text-sm hover:bg-red-700"
                >
            Cancel Trip
            </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TripDecisionPage;