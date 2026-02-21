import { updateLeadStatus } from "@/services/leads.service";
import { LeadStatus } from "@shared/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateLeadStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: LeadStatus }) =>
      updateLeadStatus(id, status),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
  });
}
