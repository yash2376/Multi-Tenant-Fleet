import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Edit2, Trash2, Download, UserPlus, Rss } from "lucide-react";
import type { AvailableDriverDto, Vehicle } from "../../type/vehicle";
import {
    AssignDrivers,
    DeleteVehicle,
    GetAvailableAssignDrivers,
    GetVehiclesByCompany,
    downloadVehiclesCsv,
} from "../../dataAccess/vehicleDAL";
import ConfirmDeleteModal from "../../shared/components/ConfirmDeleteModal";
import { toast } from "react-toastify";
import { getUser } from "../../utils/auth";

const PAGE_SIZE = 5;

export function Vehicles() {
    const user = getUser();
    const companyId = user?.companyId;
    const navigate = useNavigate();

    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);

    const [deleteVehicleId, setDeleteVehicleId] = useState<number | null>(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDrivers, setSelectedDrivers] = useState<number[]>([]);
    const [assignVehicleId, setAssignVehicleId] = useState<number>(0);
    const [modelDriver, setModelDriver] = useState<AvailableDriverDto[]>([]);
    const [modelIsLoading, setModelIsLoading] = useState(false);

    const [filters, setFilters] = useState({
        licensePlate: "",
        make: "",
        model: "",
        year: "",
        vin: "",
        status: "",
    });

    const [page, setPage] = useState(1);

    useEffect(() => {
        fetchVehicles();
    }, []);

    useEffect(() => {
        if (!isModalOpen) return;
      
        setModelIsLoading(true);
      
        GetAvailableAssignDrivers(Number(companyId))
          .then((res) => {
            setModelDriver(res);
          })
          .finally(() => setModelIsLoading(false));
      }, [isModalOpen, companyId]);

    const fetchVehicles = async () => {
        try {
            setLoading(true);
            const data = await GetVehiclesByCompany(Number(companyId));
            setVehicles(data || []);
        } catch {
            setVehicles([]);
        } finally {
            setLoading(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!deleteVehicleId) return;
        try {
            setDeleteLoading(true);
            await DeleteVehicle(deleteVehicleId);
            setDeleteVehicleId(null);
            fetchVehicles();
        } finally {
            setDeleteLoading(false);
        }
    };

    const filteredVehicles = useMemo(() => {
        return vehicles.filter((v) => {
            return (
                v.licensePlate.toLowerCase().includes(filters.licensePlate.toLowerCase()) &&
                v.make.toLowerCase().includes(filters.make.toLowerCase()) &&
                v.model.toLowerCase().includes(filters.model.toLowerCase()) &&
                v.vin.toLowerCase().includes(filters.vin.toLowerCase()) &&
                (filters.year === "" ||
                    v.manufacturingYear.toString().includes(filters.year)) &&
                (filters.status === "" ||
                    (filters.status === "active" && v.isActive) ||
                    (filters.status === "inactive" && !v.isActive))
            );
        });
    }, [vehicles, filters]);

    const totalPages = Math.ceil(filteredVehicles.length / PAGE_SIZE);

    const paginatedVehicles = useMemo(() => {
        const start = (page - 1) * PAGE_SIZE;
        return filteredVehicles.slice(start, start + PAGE_SIZE);
    }, [filteredVehicles, page]);

    useEffect(() => {
        setPage(1);
    }, [filters]);

    const handleDownloadVehiclesCsv = async () => {
        if (!companyId) return;

        const vehicleIds = filteredVehicles.map(v => v.vehicleId);
        if (vehicleIds.length === 0) {
            toast.warn("No vehicles to download");
            return;
        }

        try {
            const response = await downloadVehiclesCsv({ companyId, vehicleIds });
            const blob = new Blob([response.data], { type: "text/csv;charset=utf-8;" });
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "Vehicles_List.csv";
            document.body.appendChild(link);
            link.click();

            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch {
            toast.error("Failed to download vehicle CSV");
        }
    };

    return (
        <div className="space-y-6 px-3 sm:px-4 md:px-6">
            {/* HEADER */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Vehicles</h1>
                    <p className="text-gray-500 mt-1">Manage your fleet vehicles</p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                        onClick={handleDownloadVehiclesCsv}
                        className="flex items-center justify-center gap-2 border border-teal-600 text-teal-600 px-4 py-2 rounded-lg hover:bg-teal-50 transition"
                    >
                        <Download className="w-5 h-5" />
                        Download CSV
                    </button>

                    <button
                        onClick={() => navigate("/vehicles/add")}
                        className="flex items-center justify-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition"
                    >
                        <Plus className="w-5 h-5" />
                        Add Vehicle
                    </button>
                </div>
            </div>

            {/* FILTERS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                <input placeholder="License Plate" className="border p-2 rounded"
                    onChange={(e) => setFilters({ ...filters, licensePlate: e.target.value })} />
                <input placeholder="Make" className="border p-2 rounded"
                    onChange={(e) => setFilters({ ...filters, make: e.target.value })} />
                <input placeholder="Model" className="border p-2 rounded"
                    onChange={(e) => setFilters({ ...filters, model: e.target.value })} />
                <input placeholder="Year" className="border p-2 rounded"
                    onChange={(e) => setFilters({ ...filters, year: e.target.value })} />
                <input placeholder="VIN" className="border p-2 rounded"
                    onChange={(e) => setFilters({ ...filters, vin: e.target.value })} />
                <select className="border p-2 rounded"
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
                    <option value="">Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
            </div>

            {/* TABLE */}
            <div className="relative">
                <div className="w-full overflow-x-auto">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 min-w-[900px]">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr className="text-xs font-semibold text-gray-600 uppercase">
                                    <th className="px-6 py-4 text-left">License Plate</th>
                                    <th className="px-6 py-4 text-left">Make</th>
                                    <th className="px-6 py-4 text-left">Model</th>
                                    <th className="px-6 py-4 text-left">Year</th>
                                    <th className="px-6 py-4 text-left">VIN</th>
                                    <th className="px-6 py-4 text-left">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">
                                {paginatedVehicles.map((v) => (
                                    <tr key={v.vehicleId}>
                                        <td className="px-6 py-4">{v.licensePlate}</td>
                                        <td className="px-6 py-4">{v.make}</td>
                                        <td className="px-6 py-4">{v.model}</td>
                                        <td className="px-6 py-4">{v.manufacturingYear}</td>
                                        <td className="px-6 py-4">{v.vin}</td>
                                        <td className="px-6 py-4">
                                            {v.isActive ? "Active" : "Inactive"}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="inline-flex items-center space-x-4">
                                                <button onClick={() => navigate(`/vehicles/edit/${v.vehicleId}`)}>
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => setDeleteVehicleId(v.vehicleId)}>
                                                    <Trash2 className="w-4 h-4 text-red-600" />
                                                </button>
                                                <button onClick={() => {
                                                    setAssignVehicleId(v.vehicleId);
                                                    setIsModalOpen(true);
                                                }}
                                                    title="Assign Driver">
                                                    <UserPlus className="w-4 h-4 text-blue-600" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* PAGINATION */}
            <div className="flex flex-col sm:flex-row justify-end items-center gap-2">
                <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                >
                    Prev
                </button>
                <span>{page} / {totalPages}</span>
                <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    disabled={page === totalPages}
                    onClick={() => setPage(p => p + 1)}
                >
                    Next
                </button>
            </div>

            <ConfirmDeleteModal
                open={deleteVehicleId !== null}
                loading={deleteLoading}
                onCancel={() => setDeleteVehicleId(null)}
                onConfirm={handleConfirmDelete}
            />

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white rounded-lg w-full max-w-md p-6">
                        <h2 className="text-lg font-semibold mb-4">
                            Select Drivers
                        </h2>

                        {modelIsLoading ? (
                            <p>Loading drivers...</p>
                        ) : (
                            <div className="space-y-3 max-h-60 overflow-y-auto">
                                {Array.isArray(modelDriver) && modelDriver.map((driver) => (
                                    <label
                                        key={driver.driverId}
                                        className="flex items-start gap-3 cursor-pointer border rounded p-3"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedDrivers.includes(driver.driverId)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setSelectedDrivers([...selectedDrivers, driver.driverId]);
                                                } else {
                                                    setSelectedDrivers(
                                                        selectedDrivers.filter((id) => id !== driver.driverId)
                                                    );
                                                }
                                            }}
                                        />

                                        <div>
                                            <p className="font-medium">{driver.driverName}</p>
                                            <p className="text-sm text-gray-500">
                                                License: {driver.licenseNumber}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                Expiry:{" "}
                                                {new Date(driver.licenseExpiryDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        )}

                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                className="px-4 py-2 rounded border"
                                onClick={() => {
                                    setIsModalOpen(false);
                                    setSelectedDrivers([]);
                                }}
                            >
                                Cancel
                            </button>

                            <button
                                className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
                                disabled={selectedDrivers.length === 0}
                                onClick={async () => {
                                    try {
                                        const payload = {
                                            vehicleId: assignVehicleId,
                                            driverIds: selectedDrivers,
                                        };
                                        await AssignDrivers(payload);
                                        setIsModalOpen(false);
                                        setSelectedDrivers([]);
                                        toast.success("Vehicles assign successfully!!")
                                    } catch (error) {
                                        console.error("Assign failed:", error);
                                    }
                                }}
                            >
                                Assign
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}