type StatusVariant = "verified" | "active" | "pending" | "inactive" | "error";

interface StatusPillProps {
  variant: StatusVariant;
  label: string;
}

const variantStyles: Record<StatusVariant, string> = {
  verified: "bg-secondary-container text-on-secondary-container",
  active: "bg-secondary-container text-on-secondary-container",
  pending: "bg-amber-100 text-amber-800",
  inactive: "bg-error-container text-on-error-container",
  error: "bg-error-container text-on-error-container",
};

export function StatusPill({ variant, label }: StatusPillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-sm py-0.5 text-label-md font-semibold ${variantStyles[variant]}`}
    >
      {label}
    </span>
  );
}
