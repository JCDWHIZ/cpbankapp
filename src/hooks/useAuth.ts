import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/api/auth';
import { storage } from '@/utils/storage';
import type { LoginRequest, RegisterRequest, ForgotPinRequest, SetPinRequest } from '@/types/api';

export const useLogin = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (data) => {
      storage.setToken(data.token);
      queryClient.invalidateQueries();
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
  });
};

export const useForgotPin = () => {
  return useMutation({
    mutationFn: (data: ForgotPinRequest) => authApi.forgotPin(data),
  });
};

export const useSetPin = () => {
  return useMutation({
    mutationFn: (data: SetPinRequest) => authApi.setPin(data),
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  
  return () => {
    storage.clear();
    queryClient.clear();
    window.location.href = '/login';
  };
};
