import type { InputHTMLAttributes } from "react";

type LeadInputProps = InputHTMLAttributes<HTMLInputElement>;

export default function LeadInput({ ...props }: LeadInputProps) {
  return <input {...props} />;
}
