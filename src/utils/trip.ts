export type Trip = {
  id: string;
  trip_id: string;
  company_id: string;
  companyName: string;
  vehicleId: string;
  driverId: string;
  driverName: string;
  origin: string;
  destination: string;
  scheduledStartTime: string;
  scheduledEndTime: string;
  tripStatus: "Planned" | "In Progress" | "Completed" | "Cancelled";
  created_at?: string;
  trip_log_id?: string;
  status?: string;
  odometer_reading?: number;
  logged_at?: string;
  licensePlate?: string
};

export interface CreateTripPayload {
  companyId: number;
  vehicleId: number | null;
  driverId: number | null;
  origin: string;
  destination: string;
  scheduledStartTime: string;
  scheduledEndTime: string;
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  method: string;
  data: T;
}

export interface DriverSelect {
  driverId: number;
  fullName: string;
}

export interface TripResponseDto {
  tripId: number;
  tripNumber: string;
  startLocation: string;
  endLocation: string;
  startTime: string;
  endTime: string;
  tripStatus: string;
}

export interface UpdateTripPayload {
  companyId: number;
  vehicleId: number | null;
  driverId: number | null;
  origin: string;
  destination: string;
  scheduledStartTime: string;
  scheduledEndTime: string;
  tripStatus: string;
}

export type AssignedTripDto = {
  tripId: number;
  origin: string;
  destination: string;
  scheduledStartTime: string;
  scheduledEndTime: string;
  tripStatus: string;
  companyId: number;
  companyName: string;
  vehicleId?: number;
  licensePlate?: string;
  driverId?: number;
  driverName?: string;
};

export type DriverAcceptTrip = {
  id: string;
  trip_id: string;
  company_name: string;
  vehicle: string;
  driver: string;
  origin: string;
  destination: string;
  scheduledStartTime: string;
  scheduledEndTime: string;
  trip_status: string;
};

export interface AvailableResourcesPayload {
  companyId: number;
  startTime?: string
  endTime?: string
}

export interface TripReportRequest {
  companyId: number;
  tripIds: number[];
}