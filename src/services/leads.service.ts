import { api } from "@/lib/api";
import type {
  CreateLeadDto,
  Lead,
  LeadFilters,
  LeadStatus,
} from "@shared/types";

export async function getLeads(filters?: LeadFilters) {
  const response = await api.get("/leads", {
    params: filters,
  });

  return response.data as Lead[];
}

export async function createLead(data: CreateLeadDto) {
  const response = await api.post("/leads", data);
  return response.data;
}

export async function updateLeadStatus(id: string, status: LeadStatus) {
  const response = await api.patch(`/leads/${id}`, { status });
  return response.data;
}

export async function deleteLead(id: string) {
  await api.delete(`/leads/${id}`);
}
