import type { AxiosResponse } from "axios";
import type { CompanyRegistrationPayload, DispatcherRegistrationRequest, DriverRegistrationRequest, LoginData, LoginPayload } from "../type/user";
import { AxiosGet, AxiosPost } from "../utils/axios";
import type { Dispatcher } from "../type/dispatcher";
import type { ApiResponse } from "../type/api";

const ENDPOINT = 'api/User';

export const RegisterCompany = async (formData: CompanyRegistrationPayload): Promise<any> => {
    const response = await AxiosPost(`${ENDPOINT}/RegisterCompany`,formData,false);
    return response.data;
};

export const RegisterDriver = async (payload: DriverRegistrationRequest) => {
    const response = await AxiosPost(`${ENDPOINT}/RegisterDriver`,payload,false);
    return response.data;
};

export const RegisterDispatcher = async (payload: DispatcherRegistrationRequest) => {
    const response = await AxiosPost(`${ENDPOINT}/RegisterDispatcher`,payload,false);
    return response.data;
};

export const LoginUser = async (payload: LoginPayload): Promise<ApiResponse<LoginData>> => {
  const response = await AxiosPost(`${ENDPOINT}/login`,payload) as AxiosResponse<ApiResponse<LoginData>>;
  return response.data;
};


export const GetDispatchersByCompany = async (companyId: number): Promise<Dispatcher[]> => {
    const res = await AxiosGet(`${ENDPOINT}/GetByCompany/${companyId}`);
    return res.data;
  };

export const sendResetPasswordLink = (payload: { email: string }) => {
    return AxiosPost(`${ENDPOINT}/ForgotPassword`, payload);
  };

export const resetPasswordApi = async (payload: {email: string;password: string;}) => {
    return AxiosPost(`${ENDPOINT}/ResetPassword`, payload);
};