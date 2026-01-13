export interface CreateVehiclePayload {
    companyId : number;
    licensePlate: string;
    make: string;
    model: string;
    manufacturingYear: number;
    vin: string;
    insuranceExpiryDate: string;
    isActive: boolean;
}
  
export interface UpdateVehiclePayload extends CreateVehiclePayload {
    vehicleId: number;
}
  
export interface Vehicle {
    vehicleId: number;
    licensePlate: string;
    make: string;
    model: string;
    manufacturingYear: number;
    vin: string;
    insuranceExpiryDate: string;
    isActive: boolean;
}

export interface ConfirmDeleteModalProps {
  open: boolean;
  title?: string;
  description?: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export interface VehicleReportRequest {
    companyId: number;
    vehicleIds: number[];
}

export interface AvailableDriverDto {
    driverId: number;
    userId: number;
    driverName: string;
    licenseNumber: string;
    licenseExpiryDate: string;
}

// export interface ModelDriver {
//     driverId: number;
//     userId: number;
//     licenseNumber: string;
//     driverName: string;
//     licenseExpiryDate: string;
//   }

export interface AssignDriverRequestDto {
    vehicleId: number;
    driverIds: number[];
  }

export interface AssignedVehicle {
    vehicleId: number;
    vehicleNumber: string;
    vehicleType: string;
    assignedAt: string;
  }