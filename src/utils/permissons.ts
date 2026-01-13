type UserRole = 'super_admin' | 'company_owner' | 'dispatcher' | 'driver';

type Permission = {
  canViewDashboard: boolean;
  canManageVehicles: boolean;
  canManageDrivers: boolean;
  canManageDispatchers: boolean;
  canCreateTrips: boolean;
  canEditTrips: boolean;
  canDeleteTrips: boolean;
  canViewAllTrips: boolean;
  canViewOwnTrips: boolean;
  canAcceptTrips: boolean;
  canStartTrips: boolean;
  canCompleteTrips: boolean;
  canViewReports: boolean;
  canExportReports: boolean;
  canManageCompanySettings: boolean;
  canViewAllCompanies: boolean;
};

const rolePermissions: Record<UserRole, Permission> = {
  super_admin: {
    canViewDashboard: true,
    canManageVehicles: false,
    canManageDrivers: false,
    canManageDispatchers: false,
    canCreateTrips: false,
    canEditTrips: false,
    canDeleteTrips: false,
    canViewAllTrips: false,
    canViewOwnTrips: false,
    canAcceptTrips: false,
    canStartTrips: false,
    canCompleteTrips: false,
    canViewReports: false,
    canExportReports: false,
    canManageCompanySettings: false,
    canViewAllCompanies: true,
  },
  company_owner: {
    canViewDashboard: true,
    canManageVehicles: true,
    canManageDrivers: true,
    canManageDispatchers: true,
    canCreateTrips: true,
    canEditTrips: true,
    canDeleteTrips: true,
    canViewAllTrips: true,
    canViewOwnTrips: true,
    canAcceptTrips: false,
    canStartTrips: false,
    canCompleteTrips: false,
    canViewReports: true,
    canExportReports: true,
    canManageCompanySettings: true,
    canViewAllCompanies: false,
  },
  dispatcher: {
    canViewDashboard: true,
    canManageVehicles: true,
    canManageDrivers: false,
    canManageDispatchers: false,
    canCreateTrips: true,
    canEditTrips: true,
    canDeleteTrips: false,
    canViewAllTrips: true,
    canViewOwnTrips: false,
    canAcceptTrips: false,
    canStartTrips: false,
    canCompleteTrips: false,
    canViewReports: true,
    canExportReports: true,
    canManageCompanySettings: false,
    canViewAllCompanies: false,
  },
  driver: {
    canViewDashboard: true,
    canManageVehicles: false,
    canManageDrivers: false,
    canManageDispatchers: false,
    canCreateTrips: false,
    canEditTrips: false,
    canDeleteTrips: false,
    canViewAllTrips: false,
    canViewOwnTrips: true,
    canAcceptTrips: true,
    canStartTrips: true,
    canCompleteTrips: true,
    canViewReports: false,
    canExportReports: false,
    canManageCompanySettings: false,
    canViewAllCompanies: false,
  },
};

export function getUserPermissions(role: UserRole): Permission {
  return rolePermissions[role];
}

export function hasPermission(
  role: UserRole,
  permission: keyof Permission
): boolean {
  return rolePermissions[role][permission];
}

export function canAccessRoute(role: UserRole, route: string): boolean {
  const routePermissions: Record<string, keyof Permission> = {
    '/dashboard': 'canViewDashboard',
    '/vehicles': 'canManageVehicles',
    '/drivers': 'canManageDrivers',
    '/trips': 'canViewAllTrips',
    '/my-trips': 'canViewOwnTrips',
    '/reports': 'canViewReports',
    '/settings': 'canManageCompanySettings',
    '/admin': 'canViewAllCompanies',
  };

  const requiredPermission = routePermissions[route];
  if (!requiredPermission) return true;

  return hasPermission(role, requiredPermission);
}
