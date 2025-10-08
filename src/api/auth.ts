import { axiosInstance } from './axios';
import { config } from '@/utils/config';
import type {
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  ForgotPinRequest,
  SetPinRequest,
  ApiResponse,
} from '@/types/api';

export const authApi = {
  register: async (data: RegisterRequest): Promise<RegisterResponse> => {
    const response = await axiosInstance.post(`/${config.authUrl}`, data);
    return response.data;
  },

  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await axiosInstance.post(`/${config.authUrl}/pin`, data);
    return response.data;
  },

  forgotPin: async (data: ForgotPinRequest): Promise<ApiResponse> => {
    const response = await axiosInstance.post(`/${config.authUrl}/forgot-pin`, data);
    return response.data;
  },

  setPin: async (data: SetPinRequest): Promise<ApiResponse> => {
    const response = await axiosInstance.put(`/${config.authUrl}/set-pin`, data);
    return response.data;
  },
};
