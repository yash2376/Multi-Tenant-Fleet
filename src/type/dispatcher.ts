export interface Dispatcher {
    userId: number;
    companyId: number;
    fullName: string;
    email: string;
    isActive: boolean;
    createdAt: string;
}
  
export interface CreateDispatcherPayload {
    companyId: number;
    fullName: string;
    email: string;
    password: string;
}
  
export interface UpdateDispatcherPayload {
    userId: number;
    fullName: string;
    email: string;     
    password?   : string; 
    isActive: boolean;
}   
  
export interface DispatcherForm {
    fullName: string;
    email: string;
    password: string;
}