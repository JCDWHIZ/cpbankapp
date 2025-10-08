import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "@/api/user";
import type { AddBeneficiaryRequest } from "@/types/api";

export const useFetchBeneficiaries = () => {
  return useQuery({
    queryKey: ["beneficiaries"],
    queryFn: () => userApi.getBeneficiaries(),
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
};

export const useAddBeneficiary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AddBeneficiaryRequest) => userApi.addBeneficiary(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["beneficiaries"] });
    },
  });
};
export const useRemoveBeneficiary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (beneficiaryId: string) =>
      userApi.removeBeneficiary(beneficiaryId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["beneficiaries"] });
    },
  });
};

export const useFindUser = (accountNumber: number, enabled = false) => {
  return useQuery({
    queryKey: ["user", accountNumber],
    queryFn: () => userApi.findUser(accountNumber),
    enabled,
  });
};

export const useFindAccountDetails = () => {
  return useQuery({
    queryKey: ["me"],
    queryFn: () => userApi.findMe(),
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
};

export const useFetchHistory = () => {
  return useQuery({
    queryKey: ["history"],
    queryFn: () => userApi.getHistory(),
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
};
