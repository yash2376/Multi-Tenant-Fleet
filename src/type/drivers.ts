export interface Driver {
    driverId: number;
    companyId: number;
    userId: number;
    fullName: string;
    email: string;
    licenseNumber: string;
    licenseExpiryDate: string;
    availabilityStatus: "Available" | "Unavailable";
    isActive: boolean;
    createdAt: string;
}

export interface CreateDriverPayload {
    companyId: number;
    fullName: string;
    email: string;
    password: string;
    licenseNumber: string;
    licenseExpiryDate: string;
    availabilityStatus: "Available" | "Unavailable";
}

export interface UpdateDriverPayload {
    driverId: number;
    fullName: string;
    email: string;
    password?: string;
    licenseNumber: string;
    licenseExpiryDate: string;
    availabilityStatus: "Available" | "Unavailable";
    isActive: boolean;
}

export interface DriverForm {
    fullName: string;
    email: string;
    password?: string;
    licenseNumber: string;
    licenseExpiryDate: string;
    availabilityStatus: "Available" | "Unavailable";
}