import { axiosInstance } from './axios';
import { config } from '@/utils/config';
import type { TransferRequest, TransferResponse } from '@/types/api';

export const transferApi = {
  sendMoney: async (data: TransferRequest): Promise<TransferResponse> => {
    const response = await axiosInstance.post(`/${config.transferUrl}`, data);
    return response.data;
  },
};
