import { Bell, Building2, Car, LayoutDashboard, Route, Truck, User, Users } from "lucide-react";
import { getUser } from "../../utils/auth";
import { useNavigate, useLocation } from "react-router-dom";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const Sidebar = ({ isOpen, onClose }: Props) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getUser();
  const role = user?.role;
  let driverId = 0;

  if (role == "Driver") {
    driverId = Number(user?.driverId);
  }

  const isDashboardActive =
    location.pathname === "/dashboard" ||
    location.pathname.startsWith("/dashboard/dispatcher") ||
    location.pathname.startsWith("/dashboard/driver");

  const isVehiclesActive = location.pathname.startsWith("/vehicles");
  const isDriversActive = location.pathname.startsWith("/drivers");
  const isDispatchersActive = location.pathname.startsWith("/dispatchers");

  const isTripsActive =
    location.pathname === "/trips" ||
    location.pathname.startsWith("/trips/add") ||
    location.pathname.startsWith("/trips/edit");

  const isDriverTripActive =
    location.pathname.startsWith("/trips/") &&
    location.pathname.endsWith("/action");

  const isCurrentTripsActive =
    location.pathname.startsWith("/trips/driver");
  console.log(location.pathname)

  return (
    <>
      <aside
  className={`
    fixed top-0 lg:top-16 bottom-0 left-0 z-30 w-64 bg-white
    transform transition-transform duration-300
    ${isOpen ? "translate-x-0" : "-translate-x-full"}
    lg:translate-x-0
  `}
>
        <div className="p-4 space-y-2">
          {role != "SuperAdmin" && (<button
            onClick={() => {
              if (role === "Driver") {
                navigate("/dashboard/driver");
              } else if (role === "Dispatcher") {
                navigate("/dashboard/dispatcher");
              } else {
                navigate("/dashboard");
              }
              onClose();
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg
              ${isDashboardActive
                ? "bg-teal-50 text-teal-700 font-medium"
                : "text-gray-700 hover:bg-gray-100"
              }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>)}

          {role === "CompanyOwner" && (
            <>
              <button
                onClick={() => {
                  navigate("/vehicles");
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg
        ${isVehiclesActive
                    ? "bg-teal-50 text-teal-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                <Truck className="w-5 h-5" />
                Vehicles
              </button>

              <button onClick={() => {
                navigate("/drivers");
                onClose();
              }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg
        ${isDriversActive
                    ? "bg-teal-50 text-teal-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                <User className="w-5 h-5" />
                Drivers
              </button>

              <button
                onClick={() => {
                  navigate("/dispatchers");
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg
        ${isDispatchersActive
                    ? "bg-teal-50 text-teal-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                <Users className="w-5 h-5" />
                Dispatchers
              </button>
            </>
          )}

          {(role === "CompanyOwner" || role === "Dispatcher") && (
            <button
              onClick={() => {
                navigate("/trips");
                onClose();
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg
              ${isTripsActive
                  ? "bg-teal-50 text-teal-700 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              <Route className="w-5 h-5" />
              Trips
            </button>
          )}

          {role === "Driver" && (
            <>
              <button
                onClick={() => {
                  navigate(`/trips/${driverId}/action`);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg
                ${isDriverTripActive
                    ? "bg-teal-50 text-teal-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                <Bell className="w-5 h-5" />
                Trip
              </button> 

              <button
                onClick={() => {
                  navigate(`/trips/driver/${driverId}/started`);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg
                ${isCurrentTripsActive
                    ? "bg-teal-50 text-teal-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                <Bell className="w-5 h-5" />
                Current Trip
              </button>

              <button
                onClick={() => navigate("/drivers/assignedvehicles")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
              >
                <Car className="w-5 h-5" />
                Assigned Vehicles
              </button>
            </>
          )}

          {role === "SuperAdmin" && (
            <>
            <button
              onClick={() => navigate("/superadmin/users")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              <Building2 className="w-5 h-5" />
              View Data
            </button>
            <button
              onClick={() => navigate("/superadmin/companies")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              <Building2 className="w-5 h-5" />
              Company Active / Deactive
            </button>
            </>
          )}

        </div>
      </aside>

      {isOpen && (
  <div
    className="fixed inset-0 bg-opacity-40 z-20 lg:hidden"
    onClick={onClose}
  />
)}
    </>
  );
};

export default Sidebar;