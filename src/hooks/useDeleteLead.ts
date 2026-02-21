import { deleteLead } from "@/services/leads.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteLead(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
  });
}
