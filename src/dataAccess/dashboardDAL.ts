import { AxiosGet } from "../utils/axios";

const ENDPOINT = "api/Dashboard"

export const getCompanyDashboard = async (companyId: number) => {
    const response = await AxiosGet(`${ENDPOINT}/${companyId}`);
    return response.data;
};

export const getDriverDashboard = async (driverUserId: number) => {
    const response = await AxiosGet(`${ENDPOINT}/GetDriverDashboard/${driverUserId}`);
    return response.data;
};

export const getDispatcherDashboard = async (dispatcherUserId: number) => {
    const response = await AxiosGet(`${ENDPOINT}/GetDispatcherDashboard/${dispatcherUserId}`);
    return response.data;
  };