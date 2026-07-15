export type PestType = "Locust" | "Armyworm" | "Fall Armyworm" | "Whitefly";
export type Status = "verified" | "pending" | "inactive";

export interface ReportRecord {
  id: string;
  date: string;
  pestType: PestType;
  location: string;
  scoutName: string;
  status: Status;
}

export const reports: ReportRecord[] = [
  { id: "RPT-1009", date: "2025-03-15", pestType: "Locust", location: "Region Alpha, North", scoutName: "J. Santos", status: "verified" },
  { id: "RPT-1008", date: "2025-03-14", pestType: "Armyworm", location: "Region Beta, East", scoutName: "M. Cruz", status: "pending" },
  { id: "RPT-1007", date: "2025-03-13", pestType: "Fall Armyworm", location: "Region Gamma, South", scoutName: "R. Bautista", status: "verified" },
  { id: "RPT-1006", date: "2025-03-12", pestType: "Whitefly", location: "Region Alpha, West", scoutName: "L. Reyes", status: "verified" },
  { id: "RPT-1005", date: "2025-03-11", pestType: "Locust", location: "Region Delta, Central", scoutName: "A. Mercado", status: "pending" },
];
