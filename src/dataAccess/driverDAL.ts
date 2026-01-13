import type { ApiResponse } from "../type/api";
import type { CreateDriverPayload, Driver, UpdateDriverPayload } from "../type/drivers";
import type { AssignedVehicle } from "../type/vehicle";
import { AxiosGet, AxiosPost, AxiosPut, AxiosDelete } from "../utils/axios";

const ENDPOINT = "api/Driver";

export const GetAllDrivers = async (companyId: number): Promise<ApiResponse<Driver[]>> => {
    const res = await AxiosGet(`/api/driver?companyId=${companyId}`);
    return res.data;
  };

export const GetDriverById = async (driverId: number): Promise<ApiResponse<Driver>> => {
    const res = await AxiosGet(`${ENDPOINT}/GetDriverById/${driverId}`);
    return res.data;
};

export const CreateDriver = async (payload: CreateDriverPayload) => {
  const res = await AxiosPost(`${ENDPOINT}/CreateDriver`, payload);
  return res.data;
};

export const UpdateDriver = async (payload: UpdateDriverPayload) => {
  const res = await AxiosPut(`${ENDPOINT}/UpdateDriver`, payload);
  return res.data;
};

export const DeleteDriver = async (driverId: number) => {
  const res = await AxiosDelete(`${ENDPOINT}/DeleteDriver/${driverId}`);
  return res.data;
};

export const getAssignedVehicles = async (driverId: number): Promise<AssignedVehicle[]> => {
  const res = await AxiosGet(`/api/Driver/AssignedVehicles/${driverId}`);
  return res.data ?? [];
};