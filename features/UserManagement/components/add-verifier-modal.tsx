"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AddVerifierModalProps {
  open: boolean;
  onClose: () => void;
}

export function AddVerifierModal({ open, onClose }: AddVerifierModalProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [accessLevel, setAccessLevel] = useState("verifier");

  if (!open) return null;

  const handleSubmit = () => {
    console.log({ name, contact, email, jurisdiction, accessLevel });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full sm:max-w-lg border border-outline-variant bg-surface-container-lowest p-lg shadow-xl flex flex-col sm:rounded-2xl sm:m-4 min-h-screen sm:min-h-0 rounded-none sm:max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-md flex items-center justify-between shrink-0">
          <h2 className="text-headline-sm font-bold text-on-surface">Add New User</h2>
          <button onClick={onClose} className="rounded-lg p-xs text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col gap-md flex-1">
          <div>
            <label className="mb-xs block text-body-sm font-semibold text-on-surface">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-sm py-sm text-body-md text-on-surface outline-none focus:border-primary"
              placeholder="Enter full name"
            />
          </div>
          <div>
            <label className="mb-xs block text-body-sm font-semibold text-on-surface">Contact Number</label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-sm py-sm text-body-md text-on-surface outline-none focus:border-primary"
              placeholder="+63 XXX XXX XXXX"
            />
          </div>
          <div>
            <label className="mb-xs block text-body-sm font-semibold text-on-surface">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-sm py-sm text-body-md text-on-surface outline-none focus:border-primary"
              placeholder="user@example.com"
            />
          </div>
          <div>
            <label className="mb-xs block text-body-sm font-semibold text-on-surface">Assigned Jurisdiction</label>
            <select
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-sm py-sm text-body-md text-on-surface outline-none focus:border-primary cursor-pointer"
            >
              <option value="">Select jurisdiction</option>
              <option value="Region Alpha">Region Alpha</option>
              <option value="Region Beta">Region Beta</option>
              <option value="Region Gamma">Region Gamma</option>
              <option value="Region Delta">Region Delta</option>
            </select>
          </div>
          <div>
            <label className="mb-xs block text-body-sm font-semibold text-on-surface">Initial Access Level</label>
            <div className="flex gap-md">
              <label className="flex items-center gap-xs cursor-pointer">
                <input
                  type="radio"
                  name="accessLevel"
                  value="verifier"
                  checked={accessLevel === "verifier"}
                  onChange={(e) => setAccessLevel(e.target.value)}
                  className="accent-primary"
                />
                <span className="text-body-sm text-on-surface">Verifier Only</span>
              </label>
              <label className="flex items-center gap-xs cursor-pointer">
                <input
                  type="radio"
                  name="accessLevel"
                  value="coop-lead"
                  checked={accessLevel === "coop-lead"}
                  onChange={(e) => setAccessLevel(e.target.value)}
                  className="accent-primary"
                />
                <span className="text-body-sm text-on-surface">Cooperative Lead</span>
              </label>
            </div>
          </div>
        </div>

        <div className="mt-lg flex justify-end gap-sm shrink-0">
          <Button variant="outline" size="md" onClick={onClose}>Cancel</Button>
          <Button variant="primary" size="md" onClick={handleSubmit}>Confirm & Create User</Button>
        </div>
      </div>
    </div>
  );
}
