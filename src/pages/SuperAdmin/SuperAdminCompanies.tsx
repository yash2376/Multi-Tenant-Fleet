import { useEffect, useState } from "react";
import type { SuperAdminCompany } from "../../type/superAdmin";
import { getAllCompanies, updateCompanyStatus } from "../../dataAccess/superAdminDAL";

const SuperAdminCompanies = () => {
  const [companies, setCompanies] = useState<SuperAdminCompany[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async () => {
    setLoading(true);
    const data = await getAllCompanies();
    setCompanies(data);
    setLoading(false);
  };

  const toggleStatus = async (company: SuperAdminCompany) => {
    await updateCompanyStatus(company.companyId, !company.isActive);
    loadCompanies();
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Companies
        </h1>
        <p className="text-sm text-gray-500">
          Activate or deactivate company accounts
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        {loading ? (
          <div className="p-6 text-gray-500">Loading companies...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50">
                <tr className="text-xs uppercase text-gray-600">
                  <th className="px-4 py-3 text-left">Company</th>
                  <th className="px-4 py-3 text-left">Phone</th>
                  <th className="px-4 py-3 text-left">GST / Tax</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {companies.map((c, index) => (
                  <tr
                    key={c.companyId}
                    className={`border-t transition ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-blue-50`}
                  >
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {c.companyName}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {c.phoneNumber ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {c.taxId ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          c.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {c.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleStatus(c)}
                        className={`px-4 py-1.5 rounded-md text-xs font-semibold text-white ${
                          c.isActive
                            ? "bg-red-600 hover:bg-red-700"
                            : "bg-green-600 hover:bg-green-700"
                        }`}
                      >
                        {c.isActive ? "Deactivate" : "Activate"}
                      </button>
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

export default SuperAdminCompanies;