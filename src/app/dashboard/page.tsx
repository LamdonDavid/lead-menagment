"use client";

import LeadButton from "@/components/common/LeadButton";
import LeadSelect from "@/components/common/LeadSelect";
import AddLeadModal from "@/components/leads/AddLeadModal";
import { useDeleteLead } from "@/hooks/useDeleteLead";
import { useLeads } from "@/hooks/useLeads";
import { useUpdateLeadStatus } from "@/hooks/useUpdateLeadStatus";
import { LEAD_SOURCES, LEAD_STATUSES } from "@/lib/constants/leadConstants";
import { LeadFilters, LeadStatus } from "@shared/types";
import { useState } from "react";

export default function DashboardPage() {
  const [leadFilter, setLeadFilter] = useState<LeadFilters>();
  const [open, setOpen] = useState(false);

  const { data, isLoading, error } = useLeads(leadFilter);
  const updateMutation = useUpdateLeadStatus();
  const deleteMutation = useDeleteLead();

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this lead?")) return;

    await deleteMutation.mutateAsync(id);
  };

  const handleFilterChange = (field: keyof LeadFilters, value: string) => {
    setLeadFilter((prev) => ({
      ...prev,
      [field]: value || undefined,
    }));
  };

  if (isLoading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6">Error loading leads</div>;

  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-bold">Leads</h1>
      <LeadButton
        onClick={() => setOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Add Lead
      </LeadButton>

      <AddLeadModal open={open} onClose={() => setOpen(false)} />
      <div className="mb-4 flex gap-3">
        <LeadSelect
          className="border p-2"
          value={leadFilter?.status || ""}
          onChange={(e) => handleFilterChange("status", e.target.value)}
          options={[{ value: "", label: "All Status" }, ...LEAD_STATUSES]}
        />

        <LeadSelect
          className="border p-2"
          value={leadFilter?.source || ""}
          onChange={(e) => handleFilterChange("source", e.target.value)}
          options={[{ value: "", label: "All Sources" }, ...LEAD_SOURCES]}
        />
      </div>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Source</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Delete Lead</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((lead) => (
            <tr key={lead.id}>
              <td className="border p-2">
                {lead.firstName} {lead.lastName}
              </td>

              <td className="border p-2">{lead.email}</td>

              <td className="border p-2">{lead.phone}</td>

              <td className="border p-2">{lead.source}</td>

              <td className="border p-2">
                <LeadSelect
                  value={lead.status}
                  onChange={(e) =>
                    updateMutation.mutate({
                      id: lead.id,
                      status: e.target.value as LeadStatus,
                    })
                  }
                  className="border p-1"
                  options={LEAD_STATUSES}
                />
              </td>

              <td className="border p-2 text-center">
                <LeadButton
                  onClick={() => handleDelete(lead.id)}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Delete
                </LeadButton>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
