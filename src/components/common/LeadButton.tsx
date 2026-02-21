import { LeadButtonProps } from "@/types/buttonProps.types";

export default function LeadButton({
  children,
  type = "button",
  ...props
}: LeadButtonProps) {
  return (
    <button type={type} {...props}>
      {children}
    </button>
  );
}
