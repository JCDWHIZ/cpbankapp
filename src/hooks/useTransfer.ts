import { useMutation, useQueryClient } from "@tanstack/react-query";
import { transferApi } from "@/api/transfer";
import type { TransferRequest } from "@/types/api";

export const useTransferMoney = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TransferRequest) => transferApi.sendMoney(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["history"] });
      queryClient.invalidateQueries({ queryKey: ["me"] });
      queryClient.invalidateQueries({ queryKey: ["beneficiaries"] });
    },
  });
};
