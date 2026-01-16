export type UserRole = 'CompanyOwner' | 'Dispatcher' | 'Driver' | 'SuperAdmin';
export type UiRole = "company" | "dispatcher" | "driver" | "SuperAdmin";

export interface CompanyRegistrationPayload {
    fullName: string;
    email: string;
    password: string;
    phoneNumber: string;
    companyName: string;
    businessAddress: string;
    taxId: string;
  }

  export interface DriverRegistrationRequest {
    fullName: string;
    email: string;
    password: string;
    phoneNumber: string;
    role: 'Driver';
    companyId: string;
    licenseNumber: string;
    licenseExpiryDate: string;
  }
  
  export interface DispatcherRegistrationRequest {
    fullName: string;
    email: string;
    password: string;
    phoneNumber: string;
    role: 'Dispatcher';
    companyId: string;
    employeeId: string;
  }

  export interface DispatcherRegistrationRequest {
    fullName: string;
    email: string;
    password: string;
    phoneNumber: string;
    role: 'Dispatcher';
    companyId: string;
    employeeId: string;
  }

  export interface LoginPayload {
    email: string;
    password: string;
    role: UserRole;
  }

  export interface LoginData {
    message: string;
    token: string;
    user: AuthUser;
  }
  
  export interface AuthUser {
    userId: number;
    fullName: string;
    email: string;
    role: string;
    companyId: number;
    driverId: number | null;
  }

  export interface DispatcherApiResponse {
    userId: number;
    fullName: string;
    email: string;
    companyId: number;
    companyName: string;
  }
  
  export interface DispatcherProfileState {
    name: string;
    email: string;
    companyName: string;
    address: string;
    department: string;
    employeeId: string;
  }

  export interface CompanyProfileApiResponse {
    companyId: number;
    ownerUserId: number;
    ownerName: string;
    ownerEmail: string;
    companyName: string;
    phoneNumber: string | null;
    businessAddress: string | null;
    taxId: string | null;
  }
  
  export interface CompanyOwnerProfileState {
    ownerName: string;
    email: string;
    phone: string;
    address: string;
    companyName: string;
    businessAddress: string;
    taxId: string;
  }

  export interface UpdateCompanyProfilePayload {
    companyId: number;
    ownerUserId : number;
    ownerName: string;
    ownerEmail: string;
    phoneNumber: string;
    companyName: string;
    businessAddress: string;
    taxId: string;
  }

  export interface UpdateDriverProfilePayload {
    driverId: number;
    userId: number;
    fullName: string;
    email: string;
    phoneNumber: string;
    companyId: number;
    licenseNumber: string;
    licenseExpiryDate: string;
    availabilityStatus: string;
  }

  export interface UpdateDispatcherProfilePayload {
    userId: number;
    fullName: string;
    email: string;
    companyId: number;
    companyName : string;
  }