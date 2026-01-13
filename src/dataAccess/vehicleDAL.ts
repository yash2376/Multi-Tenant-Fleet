import type { ApiResponse } from "../type/api";
import type { AssignDriverRequestDto, AssignedVehicle, AvailableDriverDto, CreateVehiclePayload, UpdateVehiclePayload, Vehicle, VehicleReportRequest } from "../type/vehicle";
import { AxiosGet, AxiosDelete, AxiosPost, AxiosPut, AxiosInstance } from "../utils/axios";

const ENDPOINT = "api/Vehicle";

export const GetVehiclesByCompany = async (companyId: number) => {
    const res = await AxiosGet(`${ENDPOINT}/company/${companyId}`);
    return res.data.data;
};

export const GetVehicleById = async (vehicleId: number): Promise<ApiResponse<Vehicle>> => {
    const res = await AxiosGet(`${ENDPOINT}/GetById/${vehicleId}`);
    return res.data;
};
  
// export const GetVehicleById = async (vehicleId: number): Promise<Vehicle> => {
//     const res = await AxiosGet(`${ENDPOINT}/GetById/${vehicleId}`);
//     return res.data;
// }

export const DeleteVehicle = async (vehicleId: number) => {
    const res = await AxiosDelete(`${ENDPOINT}/Delete/${vehicleId}`);
    return res.data;
};

export const CreateVehicle = async (payload: CreateVehiclePayload): Promise<ApiResponse<any>> => {
    const res = await AxiosPost(`${ENDPOINT}/Create`, payload);
    return res.data;
};
  
export const UpdateVehicle = async (payload: UpdateVehiclePayload) => {
    const res = await AxiosPut(`${ENDPOINT}/Update`, payload, false);
    return res.data;
};

export const downloadVehiclesCsv = (payload: VehicleReportRequest) => {
    return AxiosInstance.post(`api/Vehicle/DownloadVehiclesCsv`,payload,{ responseType: "blob" });
};

export const GetAvailableAssignDrivers = async (companyId: number): Promise<AvailableDriverDto[]> => {
    const res = await AxiosGet(`api/Driver/GetAvailableAssignDrivers/${companyId}`);
    return res.data;
  };

export const AssignDrivers = async (payload: AssignDriverRequestDto): Promise<{ message: string }> => {
    const res = await AxiosPost("/api/Driver/AssignDrivers", payload);
    return res.data;
  };