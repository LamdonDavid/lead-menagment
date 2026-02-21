import { LeadSelectProps } from "@/types/leadSelect.types";

export default function LeadSelect({ options, ...props }: LeadSelectProps) {
  return (
    <select {...props}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
