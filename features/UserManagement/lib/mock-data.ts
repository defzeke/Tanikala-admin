export type UserStatus = "active" | "inactive";
export type UserRole = "Field Staff (Scouts)" | "Verifiers (BATs/Coop Leads)" | "Administrators";

export interface UserRecord {
  id: string;
  name: string;
  role: string;
  jurisdiction: string;
  status: UserStatus;
  lastLogin: string;
}

export const users: UserRecord[] = [
  { id: "U-001", name: "J. Santos", role: "Field Scout", jurisdiction: "Region Alpha, North", status: "active", lastLogin: "2025-03-15 08:30" },
  { id: "U-002", name: "M. Cruz", role: "BAT Technician", jurisdiction: "Region Beta, East", status: "active", lastLogin: "2025-03-14 14:15" },
  { id: "U-003", name: "L. Reyes", role: "Cooperative Lead", jurisdiction: "Region Alpha, West", status: "inactive", lastLogin: "2025-02-28 09:00" },
];

export type TabId = "scouts" | "verifiers" | "admins";

export interface Tab {
  id: TabId;
  label: string;
  count: number;
}

export const tabs: Tab[] = [
  { id: "scouts", label: "Field Staff (Scouts)", count: 48 },
  { id: "verifiers", label: "Verifiers (BATs/Coop Leads)", count: 24 },
  { id: "admins", label: "Administrators", count: 6 },
];
