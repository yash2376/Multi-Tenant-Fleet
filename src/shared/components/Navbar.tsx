import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import type { UiRole } from "../../type/user";
import { getUser } from "../../utils/auth";

type Props = {
  role: UiRole;
  userName?: string;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
};

const roleNames: Record<UiRole, string> = {
  company: "Company Owner",
  dispatcher: "Dispatcher",
  driver: "Driver",
  SuperAdmin : "SuperAdmin"
};

const Navbar = ({
  role,
  userName,
  isSidebarOpen,
  onToggleSidebar,
  onProfileClick,
  onLogout,
}: Props) => {
  const displayName = userName || "Profile";
  const user = getUser();
  const userRole = user?.role;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* LEFT */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onToggleSidebar}
              className="lg:hidden text-gray-600"
            >
              {isSidebarOpen ? <X /> : <Menu />}
            </button>

            <LayoutDashboard className="text-teal-600 shrink-0" />
            <div className="truncate">
              <h1 className="font-bold truncate">Fleet Management</h1>
              <p className="text-xs text-gray-500 truncate">
                {roleNames[role]}
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2 sm:gap-4">

            {/* PROFILE */}
            {userRole != "SuperAdmin" && (<button
              onClick={onProfileClick}
              className="flex items-center gap-2 px-2 sm:px-3 py-2 rounded-lg hover:bg-gray-100"
            >
              <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm font-semibold">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium text-gray-700 hidden sm:block">
                {displayName}
              </span>
            </button>)}

            {/* LOGOUT */}
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg
                         text-red-600 hover:bg-red-50 border border-red-100"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:block">Logout</span>
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
