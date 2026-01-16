import type { CompanyProfileApiResponse, UpdateCompanyProfilePayload, UpdateDispatcherProfilePayload, UpdateDriverProfilePayload } from "../type/user";
import { AxiosGet, AxiosPost } from "../utils/axios";

const ENDPOINT = "api/User";

export const GetDispatcherData = async (userId: number): Promise<any> => {
    const response = await AxiosGet(`${ENDPOINT}/GetDispatcher/${userId}`, false);
    return response.data;
};

export const GetCompanyData = async (companyId: number): Promise<CompanyProfileApiResponse> => {
    const response = await AxiosGet(`${ENDPOINT}/GetCompany/${companyId}`,false);
    return response.data;
};

export const GetDriverData = async (driverId: number) => {
    const response = await AxiosGet(`${ENDPOINT}/GetDriver/${driverId}`, false);
    return response.data;
};

export const UpdateCompanyProfile = async (payload: UpdateCompanyProfilePayload): Promise<any> => {
    return await AxiosPost(`${ENDPOINT}/UpdateCompany`, payload, false);
};

export const UpdateDriverProfile = async (payload: UpdateDriverProfilePayload): Promise<{ message: string }> => {
    const response = await AxiosPost(`${ENDPOINT}/UpdateDriver`,payload,false) as { data: { message: string } };
    return response.data;
  };

export const UpdateDispatcherProfile = async (payload: UpdateDispatcherProfilePayload): Promise<{ message: string }> => {
    const response = await AxiosPost("api/User/UpdateDispatcher",payload,false);
    return response.data;
};