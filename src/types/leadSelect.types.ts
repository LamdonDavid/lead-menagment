import { SelectHTMLAttributes } from "react";

export type Option = {
  value: string;
  label: string;
};

export type LeadSelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  options: Option[];
};
