import { createLead } from "@/services/leads.service";
import { CreateLeadDto } from "@shared/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateLeadDto) => createLead(data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
  });
}
