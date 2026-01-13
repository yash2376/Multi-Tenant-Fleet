import { useEffect, useState } from "react";
import { MapPin, Clock, Route, Flag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { finishTrip, getStartedTripByDriver, startTrip } from "../../dataAccess/tripDAL";
import { getUser } from "../../utils/auth";
import { toast } from "react-toastify";

type StartedTrip = {
  tripId: number;
  origin: string;
  destination: string;
  scheduledStartTime: string;
  scheduledEndTime: string;
  tripStatus: "Accepted" | "Started" | "Completed";
};

const StartedTripPage = () => {
  const navigate = useNavigate();
  const user = getUser();
  const driverId = user?.driverId;
  const role = user?.role;
  const [trip, setTrip] = useState<StartedTrip | null>(null);
  const [loading, setLoading] = useState(true);
  const [elapsedMinutes, setElapsedMinutes] = useState(0);

  useEffect(() => {
    if (!driverId) return;

    const loadTrip = async () => {
      try {
        const res = await getStartedTripByDriver(driverId);
        if (res.success) {
          setTrip(res.data);
        } else {
          setTrip(null);
        }
      } finally {
        setLoading(false);
      }
    };

    loadTrip();
  }, [driverId]);

  useEffect(() => {
    if (!trip || trip.tripStatus !== "Started") return;

    const startedTime = new Date(trip.scheduledStartTime).getTime();

    const interval = setInterval(() => {
      const diffMs = Date.now() - startedTime;
      setElapsedMinutes(Math.max(Math.floor(diffMs / 60000), 0));
    }, 60000);

    return () => clearInterval(interval);
  }, [trip]);

  const handleStartTrip = async () => {
    if (!trip || !driverId) return;
  
    try {
      const res = await startTrip(driverId, trip.tripId);
  
      if (res.success) {
        setTrip({
          ...trip,
          tripStatus: "Started",
        });
      } else {
        alert(res.message);
      }
    } catch (error) {
      alert("Failed to start trip");
    }
  };  

  const handleFinishTrip = async () => {
    if (!trip || !driverId) return;
  
    try {
      const res = await finishTrip(driverId, trip.tripId);
        
      if (res.success) {
        toast.success("Trip completed successfully");
        if(role === "Driver"){
            navigate("/dashboard/driver");
        }else if(role === "Dispatcher"){
            navigate("/dashboard/dispatcher");
        }else{
            navigate("/dashboard");
        }
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Failed to finish trip");
    }
  };

  if (loading) return <div>Loading...</div>;

  if (!trip) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="bg-white border border-gray-200 rounded-xl
                        shadow-sm max-w-md w-full p-8 text-center">
          <h2 className="text-lg font-semibold text-gray-900">
            No Active Trip
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            You don’t have any accepted or started trip.
          </p>
        </div>
      </div>
    );
  }

  if (trip.tripStatus === "Accepted") {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="bg-white border border-gray-200 rounded-xl
                        shadow-sm max-w-md w-full p-8 text-center space-y-4">

          <div className="mx-auto flex h-14 w-14 items-center justify-center
                          rounded-full bg-teal-50">
            <Route className="h-7 w-7 text-teal-600" />
          </div>

          <h2 className="text-lg font-semibold text-gray-900">
            Trip Ready to Start
          </h2>

          <p className="text-sm text-gray-500">
            Route: <b>{trip.origin}</b> → <b>{trip.destination}</b>
          </p>

          <button
            onClick={handleStartTrip}
            className="mt-4 w-full px-6 py-2 rounded-lg
                       bg-teal-600 text-white
                       hover:bg-teal-700 transition"
          >
            Start Trip
          </button>
        </div>
      </div>
    );
  }

  const estimatedMinutes = 1440; 
  const remainingMinutes = Math.max(
    estimatedMinutes - elapsedMinutes,
    0
  );

  const progressPercent = Math.min(
    (elapsedMinutes / estimatedMinutes) * 100,
    100
  );

  return (
    <div className="mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Trip in Progress
        </h1>
        <p className="text-sm text-gray-500">
          Live trip tracking and timing details
        </p>
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50">
            <Route className="h-6 w-6 text-teal-600" />
          </div>

          <div>
            <p className="text-sm text-gray-500">Route</p>
            <p className="font-medium text-gray-900">
              {trip.origin} → {trip.destination}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex gap-3">
            <Clock className="h-5 w-5 text-indigo-600 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Elapsed Time</p>
              <p className="font-medium">
                {Math.floor(elapsedMinutes / 60)}h {elapsedMinutes % 60}m
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <MapPin className="h-5 w-5 text-orange-600 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Remaining Time</p>
              <p className="font-medium">
                {Math.floor(remainingMinutes / 60)}h {remainingMinutes % 60}m
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Flag className="h-5 w-5 text-green-600 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <span className="inline-flex px-3 py-1 rounded-full
                               bg-blue-50 text-blue-700 text-xs font-medium">
                Started
              </span>
            </div>
          </div>
        </div>

        {/* <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Progress</span>
            <span>{Math.floor(progressPercent)}%</span>
          </div>

          <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-600 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div> */}
      </div>

      <div className="flex justify-end">
      <button
        onClick={handleFinishTrip}
        className="px-6 py-2 rounded-lg
                    bg-green-600 text-white
                    hover:bg-green-700 transition"
        >
        Finish Trip
        </button>
      </div>
    </div>
  );
};

export default StartedTripPage;