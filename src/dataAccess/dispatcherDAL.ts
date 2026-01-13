import { AxiosGet, AxiosPost, AxiosPut, AxiosDelete } from "../utils/axios";
import type {Dispatcher,CreateDispatcherPayload,UpdateDispatcherPayload} from "../type/dispatcher";
import type { ApiResponse } from "../type/api";

const ENDPOINT = "api/Dispatcher";

export const GetAllDispatchers = async (companyId: number): Promise<ApiResponse<Dispatcher[]>> => {
  const response = await AxiosGet(
    `${ENDPOINT}/GetAllDispatchers/${companyId}`
  );
  return response.data;
};

export const GetDispatcherById = async (userId: number): Promise<ApiResponse<Dispatcher>> => {
  const response = await AxiosGet(`${ENDPOINT}/GetById/${userId}`);
  return response.data;
};

export const CreateDispatcher = async (payload: CreateDispatcherPayload) => {
  const response = await AxiosPost(`${ENDPOINT}/Create`, payload, false);
  return response.data;
};

export const UpdateDispatcher = async (payload: UpdateDispatcherPayload) => {
  const response = await AxiosPut(`${ENDPOINT}/Update`, payload, false);
  return response.data;
};

export const DeleteDispatcher = async (userId: number) => {
  const response = await AxiosDelete(`${ENDPOINT}/Delete/${userId}`);
  return response.data;
};
