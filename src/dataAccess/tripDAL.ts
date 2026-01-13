import axios from "axios";
import { AxiosDelete, AxiosGet, AxiosInstance, AxiosPost, AxiosPut } from "../utils/axios";
import type { ApiResponse, AssignedTripDto, AvailableResourcesPayload, CreateTripPayload, DriverSelect, Trip, TripReportRequest, UpdateTripPayload } from "../utils/trip";

const ENDPOINT = "api/Trip";

export const getAvailableResources = (payload: AvailableResourcesPayload) => {
    return AxiosGet(`${ENDPOINT}/AvailableResources`, payload);
};

export const getLicensePlates = async (companyId: number) => {
    const response = await AxiosGet(`${ENDPOINT}/GetLicensePlates/${companyId}`, null, true);
    return response?.data;
};

export const getAvailableDrivers = async (companyId: number) => {
    const response = await AxiosGet(`${ENDPOINT}/AvailableDriver/${companyId}`, null, true);
    return response?.data as ApiResponse<DriverSelect[]>;
};

export const createTrip = async (payload: CreateTripPayload) => {
    const response = await AxiosPost(`${ENDPOINT}/CreateTrip`, payload);
    return response.data;
};

export const getTripsByCompany = async (companyId: number) => {
    const response = await AxiosGet(`${ENDPOINT}/GetTrips`, { companyId }, true);
    return response?.data as ApiResponse<Trip[]>;
};

export const getTripById = async (tripId: number): Promise<ApiResponse<Trip>> => {
    const response = await AxiosGet(`${ENDPOINT}/${tripId}`, null, true);
    return response.data;
};

export const updateTrip = async (tripId: number, payload: UpdateTripPayload): Promise<ApiResponse<boolean>> => {
    const response = await AxiosPut(`${ENDPOINT}/UpdateTrip/${tripId}`, payload, true);
    return response.data;
};

export const deleteTrip = async (tripId: number): Promise<ApiResponse<boolean>> => {
    const response = await AxiosDelete(`${ENDPOINT}/DeleteTrip/${tripId}`, true);
    return response.data;
};

export const getAssignedTripsByDriver = async (driverId: number): Promise<ApiResponse<AssignedTripDto[]>> => {
    const response = await AxiosGet(`${ENDPOINT}/driver/${driverId}/GetAssignedTripsByDriver`, null, true);
    return response.data;
};

export const acceptTrip = async (driverId: number, tripId: number): Promise<ApiResponse<boolean>> => {
    const response = await AxiosPut(`${ENDPOINT}/driver/${driverId}/accept/${tripId}`, {}, true);
    return response.data;
};

export const cancelTrip = async (tripId: number, driverId: number): Promise<ApiResponse<boolean>> => {
    const response = await AxiosPut(`${ENDPOINT}/driver/${driverId}/cancel/${tripId}`, {}, true);
    return response.data;
};

export const getStartedTripByDriver = async (driverId: number): Promise<ApiResponse<any>> => {
    const res = await AxiosGet(`${ENDPOINT}/driver/${driverId}/started`, null, true);
    return res.data;
};

export const startTrip = async (driverId: number, tripId: number): Promise<ApiResponse<boolean>> => {
    const res = await AxiosPut(`${ENDPOINT}/driver/${driverId}/start/${tripId}`, {}, true);
    return res.data;
};

export const finishTrip = async (driverId: number, tripId: number): Promise<ApiResponse<boolean>> => {
    const res = await AxiosPut(`${ENDPOINT}/driver/${driverId}/finish/${tripId}`, {}, true);
    return res.data;
};

export const downloadTripsPdf = (payload: TripReportRequest) => {
    return AxiosInstance.post(
      `${ENDPOINT}/DownloadTripsPdf`,
      payload,
      { responseType: "blob" }
    );
  };
  
  export const downloadTripsCsv = (payload: TripReportRequest) => {
    return AxiosInstance.post(
      `${ENDPOINT}/DownloadTripsCsv`,
      payload,
      { responseType: "blob" }
    );
  };