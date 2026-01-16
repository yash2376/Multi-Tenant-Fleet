import { useEffect, useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";

import Navbar from "../../shared/components/Navbar";
import Sidebar from "../../shared/components/Sidebar";

import type { UserRole, UiRole } from "../../type/user";
import { authRoleToUiRoleMap } from "../../utils/roleMapper";
import { removeToken } from "../../utils/auth";

const DashboardLayout = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState<UserRole | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const storedRole = localStorage.getItem("role") as UserRole | null;
    if (!storedRole) {
      navigate("/login");
    } else {
      setRole(storedRole);
    }
  }, [navigate]);

  if (!role) return null;

  const uiRole: UiRole = authRoleToUiRoleMap[role];

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar
        role={uiRole}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onProfileClick={() => navigate("/profile")}
        onLogout={handleLogout}
      />  

      <div className="relative w-full min-h-screen overflow-hidden">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 p-4 lg:p-6 lg:ml-64 overflow-x-auto w-full">
          <div className="mx-auto min-w-0 lg:pr-[223px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
