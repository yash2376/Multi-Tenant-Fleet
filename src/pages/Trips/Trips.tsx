import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { Plus, Edit2, Trash2, Calendar, MapPin, Download } from 'lucide-react';
import type { Trip } from '../../utils/trip';
import { getUser } from '../../utils/auth';
import { deleteTrip, downloadTripsCsv, downloadTripsPdf, getTripsByCompany } from '../../dataAccess/tripDAL';
import ConfirmDeleteModal from '../../shared/components/ConfirmDeleteModal';
import { toast } from 'react-toastify';

const Trips = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const navigate = useNavigate();
  const user = getUser();
  const companyId = user?.companyId;
  const role = user?.role;

  useEffect(() => {
    if (!companyId) return;

    const fetchTrips = async () => {
      try {
        setLoading(true);

        const response = await getTripsByCompany(Number(companyId));
        if (response?.success) {
          const mappedTrips: Trip[] = response.data.map((t: any) => ({
            id: t.tripId.toString(),
            trip_id: `TRP-${t.tripId}`,
            companyName: t.companyName ?? '',
            company_id: t.company_id ?? '',
            vehicleId: t.vehicle_id ?? '',
            driverId: t.driver_id ?? '',
            driverName: t.driverName ?? '',
            origin: t.origin,
            destination: t.destination,
            scheduledStartTime: t.scheduledStartTime,
            scheduledEndTime: t.scheduledEndTime,
            tripStatus: t.tripStatus,
            created_at: '',
            licensePlate : t.licensePlate
          }));
          setTrips(mappedTrips);
        } else {
          setError(response?.message ?? "Failed to load trips");
        }
      } catch (err) {
        setError("Something went wrong while fetching trips");
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [companyId]);

  const filteredTrips = trips.filter(
    (trip) =>
      trip.trip_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.driverId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleAddTrip() {
    navigate("/trips/add");
  }

  function handleEditTrip(trip: Trip) {
    navigate(`/trips/edit/${trip.id}`);
  }

  const handleDeleteClick = (tripId: number) => {
    setSelectedTripId(tripId);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedTripId) return;

    try {
      setDeleteLoading(true);

      const result = await deleteTrip(selectedTripId);

      if (result.success) {
        toast.success(result.message);

        setTrips((prev) =>
          prev.filter((t) => Number(t.id) !== selectedTripId)
        );

        setIsDeleteOpen(false);
        setSelectedTripId(null);
      } else {
        toast.error(result.message);
      }
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to delete trip"
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleCancelDelete = () => {
    setIsDeleteOpen(false);
    setSelectedTripId(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Planned":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
  
      case "Assigned":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
  
      case "Accepted":
        return "bg-blue-50 text-blue-700 border-blue-200";
  
      case "Started":
        return "bg-purple-50 text-purple-700 border-purple-200";
  
      case "Completed":
        return "bg-green-50 text-green-700 border-green-200";
  
      case "Cancelled":
        return "bg-red-50 text-red-700 border-red-200";
  
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Planned":
        return "📅";
      case "Assigned":
        return "👤";
      case "Accepted":
        return "👍";
      case "Started":
        return "🚚";
      case "Completed":
        return "✓";
      case "Cancelled":
        return "✕";
      default:
        return "•";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getFilteredTripIds = () => filteredTrips.map(t => Number(t.id));

  const handleDownloadPdf = async () => {
    if (!companyId) return;
  
    const tripIds = getFilteredTripIds();
  
    if (tripIds.length === 0) {
      toast.warn("No trips to download");
      return;
    }
  
    try {
      const response = await downloadTripsPdf({
        companyId,
        tripIds
      });
  
      const blob = new Blob([response.data], {
        type: "application/pdf",
      });
  
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
  
      a.href = url;
      a.download = `Trips_Report_${companyId}.pdf`;
      document.body.appendChild(a);
      a.click();
  
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error("Failed to download PDF");
    }
  };

  const handleDownloadCSV = async () => {
    if (!companyId) return;
  
    const tripIds = getFilteredTripIds();
  
    if (tripIds.length === 0) {
      toast.warn("No trips to download");
      return;
    }
  
    try {
      const response = await downloadTripsCsv({
        companyId,
        tripIds
      });
  
      const blob = new Blob([response.data], {
        type: "text/csv;charset=utf-8;",
      });
  
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
  
      link.href = url;
      link.download = `Trips_Report_${companyId}.csv`;
      document.body.appendChild(link);
      link.click();
  
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error("Failed to download CSV");
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Trips</h1>
          <p className="text-gray-600 mt-1">Manage and track all your trips</p>
        </div>
        <div className='flex gap-4'>
          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-2 px-4 py-2
             bg-teal-600 text-white rounded-lg
             hover:bg-teal-700 transition-colors"
          >
            <Download className="w-5 h-5" />
            Download CSV
          </button>
          <button
            onClick={handleDownloadPdf}
            className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Download className="w-5 h-5" />
            Download PDF
          </button>
          {role === "Dispatcher" && <button
            onClick={handleAddTrip}
            className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Trip
          </button>} 
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <input
            type="text"
            placeholder="Search by Trip ID, location, or driver..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Trip ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Vehicle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Driver
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Route
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Schedule
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                {role == "Dispatcher" && <th className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Actions
                </th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTrips.length > 0 ? (
                filteredTrips.map((trip) => (
                  <tr key={trip.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-medium text-gray-900">{trip.trip_id}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {trip.companyName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {trip.licensePlate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {trip.driverName}
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <div className="text-gray-900 font-medium">{trip.origin}</div>
                          <div className="text-gray-500">→ {trip.destination}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-2">
                        <Calendar className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <div className="text-gray-900">
                            {formatDate(trip.scheduledStartTime)}
                          </div>
                          <div className="text-gray-500">
                            {formatTime(trip.scheduledStartTime)} - {formatTime(trip.scheduledEndTime)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${getStatusColor(
                          trip.tripStatus
                        )}`}
                      >
                        <span>{getStatusIcon(trip.tripStatus)}</span>
                        {trip.tripStatus}
                      </span>
                    </td>
                    {role == "Dispatcher" && <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEditTrip(trip)}
                          className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                          title="Edit trip"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(Number(trip.id))}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete trip"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                    No trips found. Try adjusting your search or add a new trip.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 text-sm text-gray-600">
          Showing {filteredTrips.length} of {trips.length} trips
        </div>
      </div>

      <ConfirmDeleteModal
        open={isDeleteOpen}
        title="Delete Trip"
        description="Are you sure you want to delete this trip? This action cannot be undone."
        loading={deleteLoading}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default Trips;