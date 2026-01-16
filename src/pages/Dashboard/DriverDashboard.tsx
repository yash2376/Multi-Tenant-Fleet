import { Clock, CheckCircle, TrendingUp, Navigation } from 'lucide-react';
import { getUser } from '../../utils/auth';
import { useEffect, useState } from 'react';
import { getDriverDashboard } from '../../dataAccess/dashboardDAL';
import type { DriverDashboardResponse, TripHistoryItem } from '../../type/dashboard';

const DriverDashbard = () => {
  const user = getUser();
  const driverId = user?.driverId;

  const [dashboard, setDashboard] = useState<DriverDashboardResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!driverId) return;

    getDriverDashboard(driverId)
    .then((data) => setDashboard(data))
    .finally(() => setLoading(false));
  }, [driverId]);
  
  const todayTrip = dashboard?.todayTrip;

  const tripHistory = dashboard?.tripHistory.map(
    (trip: TripHistoryItem, index: number) => ({
      id: index,
      date: new Date(trip.date).toLocaleDateString(),
      route: trip.route,
      distance: `${trip.distanceKm} km`,
      status: trip.status.toLowerCase(),
    })
  );

  const stats = {
    completedTrips: dashboard?.stats.completedTrips ?? 0,
    totalTrips: dashboard?.stats.totalTrips ?? 0,
    driverStatus: dashboard?.stats.driverStatus ?? "Unknown",
    lastTripStatus: dashboard?.stats.lastTripStatus ?? "No Trips",
  };

  const tripStatusConfig: Record<
    string,
    { emoji: string; bg: string; text: string }
  > = {
    completed: {
      emoji: "✅",
      bg: "bg-green-100",
      text: "text-green-700",
    },
    started: {
      emoji: "🚚",
      bg: "bg-blue-100",
      text: "text-blue-700",
    },
    accepted: {
      emoji: "👍",
      bg: "bg-indigo-100",
      text: "text-indigo-700",
    },
    planned: {
      emoji: "🗓️",
      bg: "bg-yellow-100",
      text: "text-yellow-700",
    },
    cancelled: {
      emoji: "❌",
      bg: "bg-red-100",
      text: "text-red-700",
    },
    inprogress: {
      emoji: "⏳",
      bg: "bg-orange-100",
      text: "text-orange-700",
    },
  };

  if (loading) return <p>Loading...</p>;
  if (!dashboard) return <p>No data</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Driver Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your trip information</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Completed Trips */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed Trips</p>
              <p className="text-3xl font-bold text-gray-800">
                {stats.completedTrips}
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        {/* Total Trips */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Trips</p>
              <p className="text-3xl font-bold text-gray-800">
                {stats.totalTrips}
              </p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Navigation className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Driver Status */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Driver Status</p>
              <p
                className={`text-2xl font-bold ${stats.driverStatus === "Available"
                    ? "text-green-600"
                    : "text-red-500"
                  }`}
              >
                {stats.driverStatus}
              </p>
            </div>
            <div className="bg-teal-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>

        {/* Last Trip Status */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Last Trip Status</p>
              <p className="text-2xl font-bold text-amber-500">
                {stats.lastTripStatus}
              </p>
            </div>
            <div className="bg-amber-50 p-3 rounded-lg">
              <span className="text-2xl">🚚</span>
            </div>
          </div>
        </div>

      </div>


      <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-6 rounded-lg shadow-sm text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold mb-1">Today's Trip</h2>
            <p className="text-teal-50 text-sm">{todayTrip?.vehicle} - {todayTrip?.status}</p>
          </div>
          <span className="bg-white text-teal-600 text-sm font-medium px-3 py-1 rounded-full">Active</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
            <p className="text-teal-50 text-sm mb-1">Pickup Time</p>
            <p className="font-semibold flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              {todayTrip?.pickupTime}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
            <p className="text-teal-50 text-sm mb-1">Estimated Delivery</p>
            <p className="font-semibold">{todayTrip?.estimatedDelivery}</p>
          </div>
          {/* <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
            <p className="text-teal-50 text-sm mb-1">Distance</p>
            <p className="font-semibold">{todayTrip?.distance}</p>
          </div> */}
        </div>

        {/* <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg mb-4">
          <p className="text-teal-50 text-sm mb-1 flex items-center">
            <Package className="w-4 h-4 mr-2" />
            Cargo Details
          </p>
          <p className="font-semibold">{todayTrip?.cargo}</p>
        </div> */}

        <div className="w-full bg-white/20 rounded-full h-2">
          <div
            className="bg-white h-2 rounded-full transition-all"
            style={{ width: `${todayTrip?.progress}%` }}
          />
        </div>
        <p className="text-teal-50 text-sm mt-2">{todayTrip?.progress}% Complete</p>
      </div>

      {/* <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <MapPin className="w-5 h-5 text-teal-600 mr-2" />
          Trip Route & Stops
        </h2>
        <div className="space-y-4">
          {todayTrip?.stops.map((stop, index) => (
            <div key={index} className="flex items-start">
              <div className="flex flex-col items-center mr-4">
                <div className={`w-4 h-4 rounded-full border-2 ${
                  stop.status === 'completed'
                    ? 'bg-green-500 border-green-500'
                    : stop.status === 'current'
                    ? 'bg-blue-500 border-blue-500 animate-pulse'
                    : 'bg-white border-gray-300'
                }`} />
                {index < todayTrip.stops.length - 1 && (
                  <div className={`w-0.5 h-12 ${
                    stop.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className={`font-medium ${
                    stop.status === 'current' ? 'text-blue-600' : 'text-gray-800'
                  }`}>
                    {stop.location}
                  </p>
                  <span className={`text-xs px-2 py-1 rounded ${
                    stop.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : stop.status === 'current'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {stop.status === 'completed' ? 'Completed' : stop.status === 'current' ? 'In Progress' : 'Pending'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{stop.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div> */}

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Trip History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Route</th>
                {/* <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Distance</th> */}
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {tripHistory?.map((trip) => (
                <tr key={trip.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-800">{trip.date}</td>
                  <td className="py-3 px-4 text-sm text-gray-800">{trip.route}</td>
                  {/* <td className="py-3 px-4 text-sm text-gray-600">{trip.distance}</td> */}
                  <td className="py-3 px-4">
                    {(() => {
                      const statusKey = trip.status.toLowerCase();
                      const status = tripStatusConfig[statusKey] ?? {
                        emoji: "ℹ️",
                        bg: "bg-gray-100",
                        text: "text-gray-700",
                      };

                      return (
                        <span
                          className={`text-xs px-2 py-1 rounded inline-flex items-center gap-1 ${status.bg} ${status.text}`}
                        >
                          <span>{status.emoji}</span>
                          <span className="capitalize">{trip.status}</span>
                        </span>
                      );
                    })()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DriverDashbard;