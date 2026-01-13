export interface SuperAdminUser {
    userId: number;
    companyId: number | null;
    fullName: string;
    email: string;
    role: string;
    isActive: boolean;
    createdAt: string;
  }

  export interface SuperAdminCompany {
    companyId: number;
    companyName: string;
    isActive: boolean;
    createdAt: string;
    phoneNumber?: string;
    businessAddress?: string;
    taxId?: string;
  }