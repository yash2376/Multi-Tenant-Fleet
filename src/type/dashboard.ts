export interface VehicleSummary {
    total: number;
    active: number;
  }
  
  export interface TripSummary {
    completed: number;
    inProgress: number;
  }
  
  export interface TripStatistic {
    status: string;
    count: number;
  }
  
  export interface ExpiryAlert {
    title: string;
    description: string;
    daysLeft: number;
  }
  
  export interface RecentActivity {
    title: string;
    description: string;
    createdAt: string;
  }
  
  export interface CompanyDashboardResponse {
    vehicles: VehicleSummary;
    trips: TripSummary;
    tripStatistics: TripStatistic[];
    expiryAlerts: ExpiryAlert[];
    recentActivities: RecentActivity[];
  }

  type TripStopStatus = "completed" | "current" | "pending";

   export interface TripStop {
    location: string;
    status: TripStopStatus;
    time: string;
    }

    export interface TodayTrip {
    vehicle: string;
    route: string;
    status: string;
    pickupTime: string;
    estimatedDelivery: string;
    distance: string;
    cargo: string;
    progress: number;
    stops: TripStop[];
    }

    export interface DriverStats {
        completedTrips: number;
        totalTrips: number;
        driverStatus: string;
        lastTripStatus: string;
      }      

    export interface TripHistoryItem {
    date: string;
    route: string;
    distanceKm: number;
    status: string;
    }

    export interface DriverDashboardResponse {
    stats: DriverStats;
    todayTrip: TodayTrip | null;
    tripHistory: TripHistoryItem[];
    }

    export interface DispatcherCounts {
        activeTrips: number;
        scheduledTrips: number;
        availableDrivers: number;
      }
      
      export interface ActiveTrip {
        tripId: number;
        vehicle: string;
        driver: string;
        route: string;
        status?: string;
        progress?: number;
        eta?: string;
      }
      
      export interface ScheduledTrip {
        tripId: number;
        vehicle: string;
        driver: string;
        route: string;
        scheduledTime: string;
        dateLabel: string;
      }
      
      export interface DispatcherDriver {
        driverId: number;
        name: string;
        status: 'active' | 'available';
        vehicle: string | null;
        currentTrip: string | null;
      }
      
      export interface DispatcherDashboardResponse {
        counts: DispatcherCounts;
        activeTrips: ActiveTrip[];
        scheduledTrips: ScheduledTrip[];
        drivers: DispatcherDriver[];
      }      

      export interface ActiveTripUI {
        id: number;
        vehicle: string;
        driver: string;
        route: string;
        status: string;
        progress: number;
        eta: string;
      }

      export interface ScheduledTripUI {
        id: number;
        vehicle: string;
        driver: string;
        route: string;
        scheduledTime: string;
        date: string;
      }

      export interface DispatcherDriverUI {
        id: number;
        name: string;
        status: 'active' | 'available';
        vehicle: string | null;
        currentTrip: string | null;
      }