interface AvatarBadgeProps {
  name: string;
  color?: string;
}

const colors = [
  "bg-primary text-on-primary",
  "bg-secondary text-on-secondary",
  "bg-tertiary text-white",
  "bg-primary-container text-on-primary-container",
  "bg-secondary-container text-on-secondary-container",
];

export function AvatarBadge({ name, color }: AvatarBadgeProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const colorClass = color ?? colors[name.length % colors.length];
  return (
    <span
      className={`inline-flex size-8 items-center justify-center rounded-full text-label-md font-bold ${colorClass}`}
      title={name}
    >
      {initials}
    </span>
  );
}
