export const statCards = [
  {
    label: "Total Verified Reports",
    value: "1,248",
    trend: "+4.2%",
    trendUp: true,
  },
  {
    label: "Active Outbreaks",
    value: "14",
    trend: "+2 warning",
    trendUp: false,
  },
  {
    label: "Scouts Active This Week",
    value: "86",
    pulse: true,
  },
  {
    label: "New Sightings 24h",
    value: "32",
    trend: "+8",
    trendUp: true,
  },
] as const;

export interface Alert {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium";
  description: string;
}

export const activeAlerts: Alert[] = [
  {
    id: "1",
    title: "Locust swarm detected",
    severity: "critical",
    description: "Large swarm moving SW towards Region Alpha farmland.",
  },
  {
    id: "2",
    title: "Armyworm infestation",
    severity: "high",
    description: "Larvae reported across 12 barangays in North sector.",
  },
];
