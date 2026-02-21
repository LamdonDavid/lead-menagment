"use client";

import { useCreateLead } from "@/hooks/useCreateLead";
import { LEAD_SOURCES } from "@/lib/constants/leadConstants";
import { ModalProps } from "@/types/modalProps.types";
import { CreateLeadDto } from "@shared/types";
import { useState } from "react";
import LeadButton from "../common/LeadButton";
import LeadInput from "../common/LeadInput";
import LeadSelect from "../common/LeadSelect";

export default function AddLeadModal({ open, onClose }: ModalProps) {
  const mutation = useCreateLead();

  const [newLeadData, setNewLeadData] = useState<CreateLeadDto>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    source: "facebook",
  });

  if (!open) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setNewLeadData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    await mutation.mutateAsync(newLeadData);

    onClose();

    setNewLeadData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      source: "facebook",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Add Lead</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <LeadInput
            name="firstName"
            placeholder="First name"
            value={newLeadData.firstName}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          <LeadInput
            name="lastName"
            placeholder="Last name"
            value={newLeadData.lastName}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          <LeadInput
            name="email"
            type="email"
            placeholder="Email"
            value={newLeadData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          <LeadInput
            name="phone"
            placeholder="Phone"
            value={newLeadData.phone}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          <LeadSelect
            name="source"
            value={newLeadData.source}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            options={LEAD_SOURCES}
          />

          {mutation.error && (
            <p className="text-red-500 text-sm">Failed to create lead</p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <LeadButton
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </LeadButton>

            <LeadButton
              type="submit"
              disabled={mutation.isPending}
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
            >
              {mutation.isPending ? "Creating..." : "Create"}
            </LeadButton>
          </div>
        </form>
      </div>
    </div>
  );
}
