"use client";

import { ExternalLink, Download, Network, BadgeCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/common/navbar";
import { Topbar } from "@/components/common/topbar";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/ui/status-pill";
import { DataTable } from "@/components/ui/data-table";
import { AvatarBadge } from "@/components/ui/avatar-badge";
import {
  ledgerEntries,
  rewardEntries,
  type LedgerEntry,
  type RewardEntry,
} from "@/features/StellarLedger/lib/mock-data";

const ledgerColumns = [
  {
    key: "hash",
    header: "Transaction Hash",
    render: (r: LedgerEntry) => (
      <span className="font-mono text-body-sm font-semibold text-primary">{r.transactionHash}</span>
    ),
  },
  { key: "timestamp", header: "Timestamp", render: (r: LedgerEntry) => <span className="text-body-sm text-on-surface">{r.timestamp}</span> },
  { key: "reportId", header: "Report ID", render: (r: LedgerEntry) => <span className="font-mono text-body-sm text-on-surface">{r.reportId}</span> },
  {
    key: "validation",
    header: "Validation Status",
    render: (r: LedgerEntry) => (
      <div className="flex items-center gap-xs">
        <BadgeCheck size={16} className="text-secondary" />
        <span className="text-body-sm text-on-surface">On-chain Verified</span>
      </div>
    ),
  },
  {
    key: "explorer",
    header: "",
    render: () => (
      <button className="flex items-center gap-xs text-body-sm font-semibold text-primary hover:underline cursor-pointer">
        Verify on Explorer <ExternalLink size={14} />
      </button>
    ),
  },
];

const rewardColumns = [
  {
    key: "user",
    header: "User",
    render: (r: RewardEntry) => (
      <div className="flex items-center gap-sm">
        <AvatarBadge name={r.user} />
        <div>
          <span className="text-body-sm font-semibold text-on-surface block">{r.user}</span>
          <span className="text-body-sm text-on-surface-variant">{r.role}</span>
        </div>
      </div>
    ),
  },
  {
    key: "wallet",
    header: "Wallet Address",
    render: (r: RewardEntry) => <span className="font-mono text-body-sm text-on-surface">{r.walletAddress}</span>,
  },
  {
    key: "amount",
    header: "Amount (XLM)",
    render: (r: RewardEntry) => <span className="text-body-sm font-bold text-on-surface">{r.amount}</span>,
  },
  { key: "date", header: "Date", render: (r: RewardEntry) => <span className="text-body-sm text-on-surface">{r.date}</span> },
  {
    key: "status",
    header: "Status",
    render: (r: RewardEntry) => <StatusPill variant={r.status === "paid" ? "verified" : "pending"} label={r.status === "paid" ? "Paid" : "Pending"} />,
  },
];

export default function StellarLedgerPage() {
  return (
    <div>
      <Navbar activeRoute="/ledger" role="Regional Lead" />
      <Topbar
        searchPlaceholder="Search transactions, hashes..."
        rightSlot={null}
      />

      <div className="flex flex-col gap-lg p-lg">
        {/* Intro banner */}
        <div className="relative overflow-hidden rounded-xl border border-outline-variant bg-primary-container/10 p-lg">
          {/* Dot-grid background */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(circle, #00450d 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
          <div className="relative z-10">
            <h1 className="text-headline-md font-bold text-on-surface">Blockchain-Backed Data Integrity</h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl">
              Our ledger utilizes the Stellar network to ensure immutable, decentralized storage of agricultural reports and incentive disbursements. Every data point is cryptographically signed and publicly verifiable, eliminating fraud and ensuring scout transparency.
            </p>
            <div className="mt-md flex items-center gap-sm">
              <span className="flex items-center gap-xs rounded-full bg-secondary-container px-sm py-0.5 text-label-md font-semibold text-on-secondary-container">
                <BadgeCheck size={14} /> Protocol Status: Active
              </span>
              <Button variant="outline" size="sm"><Network size={16} /> Network Monitor</Button>
            </div>
          </div>
        </div>

        {/* On-chain Transparency Log */}
        <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-md">
          <h2 className="mb-sm text-headline-sm font-bold text-on-surface">On-chain Transparency Log</h2>
          <DataTable columns={ledgerColumns} data={ledgerEntries} keyExtractor={(r) => r.id} />
        </div>

        {/* Reward Disbursement Log */}
        <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-md">
          <div className="mb-sm flex items-center justify-between">
            <h2 className="text-headline-sm font-bold text-on-surface">Reward Disbursement Log</h2>
            <div className="flex items-center gap-sm">
              <span className="text-body-sm text-on-surface-variant">Total Paid (24h): <strong className="text-on-surface">1,240 XLM</strong></span>
              <Button variant="outline" size="sm"><Download size={14} /> Export CSV</Button>
            </div>
          </div>
          <DataTable columns={rewardColumns} data={rewardEntries} keyExtractor={(r) => r.id} />
        </div>
      </div>
    </div>
  );
}
