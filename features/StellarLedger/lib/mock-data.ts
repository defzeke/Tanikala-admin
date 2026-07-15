export interface LedgerEntry {
  id: string;
  transactionHash: string;
  timestamp: string;
  reportId: string;
  validationStatus: "verified" | "pending";
}

export interface RewardEntry {
  id: string;
  user: string;
  role: string;
  walletAddress: string;
  amount: string;
  date: string;
  status: "paid" | "pending";
}

export const ledgerEntries: LedgerEntry[] = [
  {
    id: "L-001",
    transactionHash: "0x7a2...f3e8",
    timestamp: "2025-03-15 14:32",
    reportId: "RPT-1009",
    validationStatus: "verified",
  },
  {
    id: "L-002",
    transactionHash: "0x9b1...d4a2",
    timestamp: "2025-03-14 09:15",
    reportId: "RPT-1008",
    validationStatus: "verified",
  },
  {
    id: "L-003",
    transactionHash: "0x3c8...b7f1",
    timestamp: "2025-03-13 16:47",
    reportId: "RPT-1007",
    validationStatus: "verified",
  },
];

export const rewardEntries: RewardEntry[] = [
  {
    id: "R-001",
    user: "J. Santos",
    role: "Field Scout",
    walletAddress: "GA7Q...X3F2",
    amount: "150 XLM",
    date: "2025-03-15",
    status: "paid",
  },
  {
    id: "R-002",
    user: "M. Cruz",
    role: "Field Scout",
    walletAddress: "GB8R...K9L1",
    amount: "120 XLM",
    date: "2025-03-14",
    status: "paid",
  },
  {
    id: "R-003",
    user: "R. Bautista",
    role: "BAT Technician",
    walletAddress: "GC2P...M4N7",
    amount: "200 XLM",
    date: "2025-03-13",
    status: "paid",
  },
];
