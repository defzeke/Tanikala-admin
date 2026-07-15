export interface Technician {
  id: string;
  name: string;
  jurisdiction: string;
  reportsProcessed: number;
  avgTime: string;
  status: "active" | "inactive";
}

export const technicians: Technician[] = [
  { id: "T-001", name: "K. Ramirez", jurisdiction: "Region Alpha", reportsProcessed: 142, avgTime: "3.2 hrs", status: "active" },
  { id: "T-002", name: "D. Fernandez", jurisdiction: "Region Beta", reportsProcessed: 98, avgTime: "4.8 hrs", status: "active" },
  { id: "T-003", name: "S. Villanueva", jurisdiction: "Region Gamma", reportsProcessed: 67, avgTime: "6.1 hrs", status: "inactive" },
  { id: "T-004", name: "M. Torres", jurisdiction: "Region Delta", reportsProcessed: 115, avgTime: "3.9 hrs", status: "active" },
];

export interface RegionAid {
  region: string;
  aidType: string;
  status: "delivered" | "in-transit" | "pending";
}

export const regionAids: RegionAid[] = [
  { region: "Region Alpha", aidType: "Bio-pesticides", status: "delivered" },
  { region: "Region Beta", aidType: "Traps & monitors", status: "in-transit" },
  { region: "Region Gamma", aidType: "Spray equipment", status: "pending" },
];

export interface InactiveArea {
  region: string;
  description: string;
}

export const inactiveAreas: InactiveArea[] = [
  { region: "Region Gamma - South", description: "No reports filed in 14 days" },
  { region: "Region Delta - East", description: "Scout reassignment pending" },
];
