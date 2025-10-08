import { axiosInstance } from "./axios";
import { config } from "@/utils/config";
import type {
  AddBeneficiaryRequest,
  ApiResponse,
  BeneficiariesResponse,
  FindMeResponse,
  FindUserResponse,
  GetHistory,
  Transaction,
} from "@/types/api";

export const userApi = {
  addBeneficiary: async (data: AddBeneficiaryRequest): Promise<ApiResponse> => {
    const response = await axiosInstance.post(
      `/${config.userUrl}/beneficiary`,
      data
    );
    return response.data;
  },

  getBeneficiaries: async (): Promise<BeneficiariesResponse> => {
    const response = await axiosInstance.get(
      `/${config.userUrl}/beneficiaries`
    );
    return response.data;
  },
  removeBeneficiary: async (
    beneficiaryId: string
  ): Promise<{ message: string }> => {
    const response = await axiosInstance.put(
      `/${config.userUrl}/beneficiaries/${beneficiaryId}/remove`
    );
    return response.data;
  },

  findUser: async (accountNumber: number): Promise<FindUserResponse> => {
    const response = await axiosInstance.get(
      `/${config.userUrl}/${accountNumber}`
    );
    return response.data;
  },

  findMe: async (): Promise<FindMeResponse> => {
    const response = await axiosInstance.get(`/${config.userUrl}`);
    return response.data;
  },

  getHistory: async (): Promise<GetHistory> => {
    const response = await axiosInstance.get(`/${config.userUrl}/history`);
    return response.data;
  },
};
