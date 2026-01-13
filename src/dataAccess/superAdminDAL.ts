import type { SuperAdminCompany, SuperAdminUser } from "../type/superAdmin";
import { AxiosGet, AxiosPatch } from "../utils/axios";

export const getAllUsers = async (): Promise<SuperAdminUser[]> => {
  const res = await AxiosGet("/api/SuperAdmin/Users");
  return res.data ?? [];
};

export const updateUserStatus = async (userId: number,isActive: boolean) => {
  return AxiosPatch("/api/SuperAdmin/User/Status", {userId,isActive,});
};
export const getAllCompanies = async (): Promise<SuperAdminCompany[]> => {
    try {
      const res = await AxiosGet("/api/SuperAdmin/Companies");
      console.log("API response:", res);
      return res?.data ?? [];
    } catch (err) {
      console.error("API error:", err);
      throw err;
    }
  };
  
export const updateCompanyStatus = async (companyId: number,isActive: boolean) => {
    return AxiosPatch("/api/SuperAdmin/Company/Status", {companyId,isActive,});
  };