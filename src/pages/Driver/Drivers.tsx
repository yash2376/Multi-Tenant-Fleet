import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Edit2, Trash2, CheckCircle, XCircle } from "lucide-react";
import { GetAllDrivers, DeleteDriver } from "../../dataAccess/driverDAL";
import ConfirmDeleteModal from "../../shared/components/ConfirmDeleteModal";
import { getUser } from "../../utils/auth";
import type { Driver } from "../../type/drivers";

const PAGE_SIZE = 5;

const Drivers = () => {
  const navigate = useNavigate();
  const user = getUser();
  const companyId = user?.companyId;

  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);

  const [deleteDriverId, setDeleteDriverId] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // 🔹 Filters
  const [filters, setFilters] = useState({
    license: "",
    status: "",
  });

  // 🔹 Pagination
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      setLoading(true);
      const response = await GetAllDrivers(Number(companyId));
      if (response?.success && Array.isArray(response.data)) {
        setDrivers(response.data);
      } else {
        setDrivers([]);
      }
    } catch (error) {
      console.error("Error fetching drivers", error);
      setDrivers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteDriverId) return;

    try {
      setDeleteLoading(true);
      await DeleteDriver(deleteDriverId);
      setDeleteDriverId(null);
      fetchDrivers();
    } catch (error) {
      console.error("Error deleting driver", error);
    } finally {
      setDeleteLoading(false);
    }
  };

  // 🔹 FILTER LOGIC
  const filteredDrivers = useMemo(() => {
    return drivers.filter((d) => {
      const licenseMatch = d.licenseNumber
        .toLowerCase()
        .includes(filters.license.toLowerCase());

      const statusMatch =
        filters.status === ""
          ? true
          : filters.status === "active"
          ? d.isActive
          : !d.isActive;

      return licenseMatch && statusMatch;
    });
  }, [drivers, filters]);

  // 🔹 PAGINATION
  const totalPages = Math.ceil(filteredDrivers.length / PAGE_SIZE);

  const paginatedDrivers = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredDrivers.slice(start, start + PAGE_SIZE);
  }, [filteredDrivers, page]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Drivers</h1>
          <p className="text-gray-500 mt-1">Manage your company drivers</p>
        </div>

        <button
          onClick={() => navigate("/drivers/add")}
          className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition"
        >
          <Plus className="w-5 h-5" />
          Add Driver
        </button>
      </div>

      {/* 🔍 FILTER BAR */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          placeholder="Search License No"
          className="border rounded-lg px-3 py-2"
          onChange={(e) =>
            setFilters({ ...filters, license: e.target.value })
          }
        />

        <select
          className="border rounded-lg px-3 py-2"
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
        >
          <option value="">All Status</option>
          <option value="active">Available</option>
          <option value="inactive">Unavailable</option>
        </select>
      </div>

      {/* TABLE */}
      {loading ? (
        <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-500">
          Loading drivers...
        </div>
      ) : filteredDrivers.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
          <XCircle className="w-8 h-8 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No drivers found</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold text-gray-600 uppercase">
                <th className="px-6 py-4 text-left">License No</th>
                <th className="px-6 py-4 text-left">Expiry Date</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Created</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {paginatedDrivers.map((d) => (
                <tr key={d.driverId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">
                    {d.licenseNumber}
                  </td>

                  <td className="px-6 py-4">
                    {new Date(d.licenseExpiryDate).toLocaleDateString()}
                  </td>

                  <td className="px-6 py-4">
                    {d.isActive ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
                        <CheckCircle className="w-4 h-4" />
                        Available
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
                        <XCircle className="w-4 h-4" />
                        Unavailable
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    {new Date(d.licenseExpiryDate).toLocaleDateString()}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex gap-3">
                      <button
                        onClick={() =>
                          navigate(`/drivers/edit/${d.driverId}`)
                        }
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => setDeleteDriverId(d.driverId)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-end items-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-sm">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteDriverId)}
        title="Delete Driver"
        description="Are you sure you want to delete this driver?"
        loading={deleteLoading}
        onCancel={() => setDeleteDriverId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default Drivers;