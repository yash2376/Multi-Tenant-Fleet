import { useEffect, useState } from "react";
import { getAssignedVehicles } from "../../dataAccess/driverDAL";
import { Car } from "lucide-react";
import type { AssignedVehicle } from "../../type/vehicle";
import { getUser } from "../../utils/auth";

const AssignedVehicles = () => {
  const [vehicles, setVehicles] = useState<AssignedVehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const user = getUser();
  const driverId = user?.driverId;

  useEffect(() => {
    if (!driverId) return;
  
    setLoading(true);
  
    getAssignedVehicles(driverId)
      .then(setVehicles)
      .finally(() => setLoading(false));
  }, [driverId]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">My Assigned Vehicles</h1>

      {loading ? (
        <p>Loading vehicles...</p>
      ) : vehicles.length === 0 ? (
        <p className="text-gray-500">No vehicles assigned.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vehicles.map((v) => (
            <div
              key={v.vehicleId}
              className="border rounded-lg p-4 flex gap-4 items-start"
            >
              <Car className="w-6 h-6 text-blue-600" />

              <div>
                <p className="font-medium">{v.vehicleNumber}</p>
                <p className="text-sm text-gray-600">
                  Type: {v.vehicleType}
                </p>
                <p className="text-xs text-gray-400">
                  Assigned on:{" "}
                  {new Date(v.assignedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AssignedVehicles;