import { useEffect, useState } from "react";
import {
  getAllUsers,
  updateUserStatus,
} from "../../dataAccess/superAdminDAL";
import type { SuperAdminUser } from "../../type/superAdmin";

const SuperAdminUsers = () => {
  const [users, setUsers] = useState<SuperAdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    const data = await getAllUsers();
    setUsers(data);
    setLoading(false);
  };

  const toggleStatus = async (user: SuperAdminUser) => {
    if (user.role === "SuperAdmin") {
      alert("SuperAdmin account cannot be modified");
      return;
    }

    await updateUserStatus(user.userId, !user.isActive);
    loadUsers();
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            System Users
          </h1>
          <p className="text-sm text-gray-500">
            Manage all users across the platform
          </p>
        </div>
      </div>
  
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        {loading ? (
          <div className="p-6 text-gray-500">Loading users...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr className="text-gray-600 uppercase text-xs tracking-wide">
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Role</th>
                  <th className="px-4 py-3 text-left">Company</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
  
              <tbody>
                {users.map((u, index) => (
                  <tr
                    key={u.userId}
                    className={`border-t transition ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-blue-50`}
                  >
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {u.fullName}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {u.email}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 rounded-md text-xs font-medium bg-indigo-100 text-indigo-700">
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {u.companyId ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          u.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {u.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default SuperAdminUsers;