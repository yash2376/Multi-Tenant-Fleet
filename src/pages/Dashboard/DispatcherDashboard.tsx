import { Navigation, Calendar, Users, MapPin, Clock } from 'lucide-react';
import { getUser } from '../../utils/auth';
import { useEffect, useState } from 'react';
import { getDispatcherDashboard } from '../../dataAccess/dashboardDAL';
import type { ActiveTripUI, DispatcherDriverUI, ScheduledTripUI } from '../../type/dashboard';

const DispatcherDashboard = () => {
  const user = getUser();
  const dispatcherUserId = user?.userId;
  
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!dispatcherUserId) return;
    getDispatcherDashboard(dispatcherUserId)
      .then(data => setDashboard(data))
      .finally(() => setLoading(false));
  }, [dispatcherUserId]);

  if (loading) return <p>Loading...</p>;
  if (!dashboard) return <p>No data</p>;

  const activeTrips : ActiveTripUI[] = dashboard.activeTrips.map((t: any) => ({
    id: t.tripId,
    vehicle: t.vehicle,
    driver: t.driver,
    route: t.route,
    status: t.status ?? 'On Route',
    progress: t.progress ?? 0,
    eta: t.eta ?? '--'
  }));

  const upcomingTrips : ScheduledTripUI[] = dashboard.scheduledTrips.map((t: any) => ({
    id: t.tripId,
    vehicle: t.vehicle,
    driver: t.driver,
    route: t.route,
    scheduledTime: t.scheduledTime,
    date: t.dateLabel
  }));

  const drivers : DispatcherDriverUI[] = dashboard.drivers.map((d: any) => ({
    id: d.driverId,
    name: d.name,
    status: d.status,
    vehicle: d.vehicle,
    currentTrip: d.currentTrip
  })); 

  return ( 
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dispatcher Dashboard</h1>
          <p className="text-gray-600">Manage trips and coordinate drivers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Trips</p>
              <p className="text-3xl font-bold text-blue-600">{dashboard.counts.activeTrips}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Navigation className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Scheduled Trips</p>
              <p className="text-3xl font-bold text-amber-600">{dashboard.counts.scheduledTrips}</p>
            </div>
            <div className="bg-amber-50 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Available Drivers</p>
              <p className="text-3xl font-bold text-teal-600">
                {dashboard.counts.availableDrivers}
              </p>
            </div>
            <div className="bg-teal-50 p-3 rounded-lg">
              <Users className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Navigation className="w-5 h-5 text-blue-600 mr-2" />
          Active Trips Overview
        </h2>
        <div className="space-y-4">
          {activeTrips.map((trip) => (
            <div key={trip.id} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center space-x-3">
                    <span className="font-semibold text-gray-800">{trip.vehicle}</span>
                    <span className="text-sm px-2 py-1 bg-blue-100 text-blue-700 rounded">{trip.status}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Driver: {trip.driver}</p>
                  <p className="text-sm text-gray-700 mt-1 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {trip.route}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">ETA</p>
                  <p className="font-semibold text-gray-800">{trip.eta}</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${trip.progress}%` }}
                />
              </div>
              <p className="text-xs text-gray-600 mt-1">{trip.progress}% Complete</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Calendar className="w-5 h-5 text-amber-600 mr-2" />
            Upcoming Scheduled Trips
          </h2>
          <div className="space-y-3">
            {upcomingTrips.map((trip) => (
              <div key={trip.id} className="p-4 border border-gray-200 rounded-lg hover:border-teal-500 transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-800">{trip.vehicle}</span>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">{trip.date}</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-1 flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {trip.route}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Driver: <span className={trip.driver === 'Unassigned' ? 'text-amber-600 font-medium' : ''}>{trip.driver}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {trip.scheduledTime}
                    </p>
                    {trip.driver === 'Unassigned' && (
                      <button className="mt-2 text-xs bg-teal-600 hover:bg-teal-700 text-white px-3 py-1 rounded">
                        Assign
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Users className="w-5 h-5 text-teal-600 mr-2" />
            Driver Availability Status
          </h2>
          <div className="space-y-3">
            {drivers.map((driver) => (
              <div key={driver.id} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${driver.status === 'active' ? 'bg-blue-500' : 'bg-green-500'}`} />
                    <div>
                      <p className="font-medium text-gray-800">{driver.name}</p>
                      {driver.status === 'active' ? (
                        <p className="text-xs text-gray-600">{driver.vehicle} - {driver.currentTrip}</p>
                      ) : (
                        <p className="text-xs text-green-600">Available for assignment</p>
                      )}
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    driver.status === 'active'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {driver.status === 'active' ? 'Active' : 'Available'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DispatcherDashboard;