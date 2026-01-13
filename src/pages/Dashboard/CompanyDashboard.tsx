import { Building2, Truck, TrendingUp, AlertTriangle, Clock, CheckCircle } from 'lucide-react';
import { getUser } from '../../utils/auth';
import { useEffect, useState } from 'react';
import { getCompanyDashboard } from '../../dataAccess/dashboardDAL';
import type { CompanyDashboardResponse, ExpiryAlert, RecentActivity } from '../../type/dashboard';

const CompanyDashboard = () => {
  const user = getUser();
  const companyId = user?.companyId;

  const [dashboard, setDashboard] = useState<CompanyDashboardResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getCompanyDashboard(Number(companyId))
      .then((data) => setDashboard(data))
      .finally(() => setLoading(false));
  }, []);
  
  if (loading) return <p>Loading...</p>;
  if (!dashboard) return <p>No data available</p>;

  const stats = {
    totalVehicles: dashboard.vehicles.total,
    activeVehicles: dashboard.vehicles.active,
    completedTrips: dashboard.trips.completed,
    inProgressTrips: dashboard.trips.inProgress,
    plannedTrips:
      dashboard.tripStatistics.find(
        (t: any) => t.status === "Planned"
      )?.count || 0,
  };

  const alerts : ExpiryAlert[] = dashboard.expiryAlerts;
  const recentActivity : RecentActivity[] = dashboard.recentActivities;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Company Owner Dashboard</h1>
        <p className="text-gray-600">Overview of your fleet and operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Vehicles</p>
              <p className="text-3xl font-bold text-gray-800">{stats.totalVehicles}</p>
            </div>
            <div className="bg-teal-50 p-3 rounded-lg">
              <Truck className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Vehicles</p>
              <p className="text-3xl font-bold text-teal-600">{stats.activeVehicles}</p>
            </div>
            <div className="bg-teal-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-teal-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed Trips</p>
              <p className="text-3xl font-bold text-gray-800">{stats.completedTrips}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-3xl font-bold text-blue-600">{stats.inProgressTrips}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Trip Statistics</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-green-50 p-2 rounded">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-gray-700">Completed</span>
              </div>
              <span className="font-semibold text-gray-800">{stats.completedTrips}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-50 p-2 rounded">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-700">In Progress</span>
              </div>
              <span className="font-semibold text-gray-800">{stats.inProgressTrips}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-amber-50 p-2 rounded">
                  <Building2 className="w-5 h-5 text-amber-600" />
                </div>
                <span className="text-gray-700">Planned</span>
              </div>
              <span className="font-semibold text-gray-800">{stats.plannedTrips}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 text-amber-600 mr-2" />
            Expiry Alerts
          </h2>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div
                key={index}
                className="p-3 bg-amber-50 rounded-lg border border-amber-200"
              >
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium text-sm">{alert.title}</p>
                    <p className="text-xs text-gray-600">
                      {alert.description}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-amber-600">
                    {alert.daysLeft}d
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="border-l-2 border-teal-500 pl-3 py-1"
              >
                <p className="text-sm font-medium">{activity.title}</p>
                <p className="text-xs text-gray-600">
                  {activity.description}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(activity.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;