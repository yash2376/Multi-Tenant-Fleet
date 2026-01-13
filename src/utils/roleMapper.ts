import type { UserRole, UiRole } from "../type/user";

export const authRoleToUiRoleMap: Record<UserRole, UiRole> = {
  CompanyOwner: "company",
  Dispatcher: "dispatcher",
  Driver: "driver",
  SuperAdmin : "SuperAdmin"
};