import { getLeads } from "@/services/leads.service";
import type { LeadFilters } from "@shared/types";
import { useQuery } from "@tanstack/react-query";

export function useLeads(filters?: LeadFilters) {
  return useQuery({
    queryKey: ["leads", filters],
    queryFn: () => getLeads(filters),
  });
}
