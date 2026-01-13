import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  Users,
} from "lucide-react";
import { getUser } from "../../utils/auth";
import {
  DeleteDispatcher,
  GetAllDispatchers,
} from "../../dataAccess/dispatcherDAL";
import type { Dispatcher } from "../../type/dispatcher";
import ConfirmDeleteModal from "../../shared/components/ConfirmDeleteModal";

const PAGE_SIZE = 5;

const Dispatchers = () => {
  const navigate = useNavigate();
  const [dispatchers, setDispatchers] = useState<Dispatcher[]>([]);
  const [loading, setLoading] = useState(true);

  const [deleteUserId, setDeleteUserId] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [filters, setFilters] = useState({
    name: "",
    email: "",
    status: "",
  });

  const [page, setPage] = useState(1);

  const user = getUser();
  const companyId = user?.companyId;

  useEffect(() => {
    fetchDispatchers();
  }, []);

  const fetchDispatchers = async () => {
    try {
      setLoading(true);
      const response = await GetAllDispatchers(companyId ?? 0);
      if (response.success) {
        setDispatchers(response.data ?? []);
      } else {
        setDispatchers([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteUserId) return;

    try {
      setDeleteLoading(true);
      await DeleteDispatcher(deleteUserId);
      setDeleteUserId(null);
      fetchDispatchers();
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleCancelDelete = () => {
    setDeleteUserId(null);
  };

  const filteredDispatchers = useMemo(() => {
    return dispatchers.filter((d) => {
      const nameMatch = d.fullName
        .toLowerCase()
        .includes(filters.name.toLowerCase());

      const emailMatch = d.email
        .toLowerCase()
        .includes(filters.email.toLowerCase());

      const statusMatch =
        filters.status === ""
          ? true
          : filters.status === "active"
          ? d.isActive
          : !d.isActive;

      return nameMatch && emailMatch && statusMatch;
    });
  }, [dispatchers, filters]);

  const totalPages = Math.ceil(filteredDispatchers.length / PAGE_SIZE);

  const paginatedDispatchers = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredDispatchers.slice(start, start + PAGE_SIZE);
  }, [filteredDispatchers, page]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  return (
    /* 🔑 KEY FIX: allow horizontal overflow inside flex layouts */
    <div className="min-w-0 w-full">
      <div className="space-y-6">
        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dispatchers</h1>
            <p className="text-gray-500 mt-1">Manage dispatcher accounts</p>
          </div>

          <button
            onClick={() => navigate("/dispatchers/add")}
            className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition"
          >
            <Plus className="w-5 h-5" />
            Add Dispatcher
          </button>
        </div>

        {/* FILTER BAR */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            placeholder="Search Name"
            className="border rounded-lg px-3 py-2"
            onChange={(e) =>
              setFilters({ ...filters, name: e.target.value })
            }
          />

          <input
            placeholder="Search Email"
            className="border rounded-lg px-3 py-2"
            onChange={(e) =>
              setFilters({ ...filters, email: e.target.value })
            }
          />

          <select
            className="border rounded-lg px-3 py-2"
            onChange={(e) =>
              setFilters({ ...filters, status: e.target.value })
            }
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* TABLE */}
        {loading ? (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-500">
            Loading dispatchers...
          </div>
        ) : filteredDispatchers.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center">
            <Users className="w-14 h-14 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No dispatchers found</p>
          </div>
        ) : (
          /* 🔑 KEY FIX: explicit horizontal scroll container */
          <div className="w-full overflow-x-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
              <table className="w-full min-w-[700px]">
                <thead className="bg-gray-50">
                  <tr className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    <th className="px-6 py-4 text-left">Name</th>
                    <th className="px-6 py-4 text-left">Email</th>
                    <th className="px-6 py-4 text-left">Status</th>
                    <th className="px-6 py-4 text-left">Created</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {paginatedDispatchers.map((d) => (
                    <tr key={d.userId} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {d.fullName}
                      </td>

                      <td className="px-6 py-4 text-gray-700">
                        {d.email}
                      </td>

                      <td className="px-6 py-4">
                        {d.isActive ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                            <CheckCircle className="w-4 h-4" />
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                            <XCircle className="w-4 h-4" />
                            Inactive
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {new Date(d.createdAt).toLocaleDateString()}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-3">
                          <button
                            onClick={() =>
                              navigate(`/dispatchers/edit/${d.userId}`)
                            }
                            className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => setDeleteUserId(d.userId)}
                            className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition"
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
          open={deleteUserId !== null}
          title="Delete Dispatcher"
          description="Are you sure you want to delete this dispatcher? This action cannot be undone."
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          loading={deleteLoading}
        />
      </div>
    </div>
  );
};

export default Dispatchers;
