export interface ApiResponse<T> {
    success: boolean;
    statusCode: number;
    message: string;
    method: string;
    data: T;
  }  