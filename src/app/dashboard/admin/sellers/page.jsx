"use client";
import { useState } from "react";
import Link from "next/link";
import Data from "@/components/Data";
import { StatusBadge } from "@/components/ui";

export default function Page() {
  const [status, setStatus] = useState("");

  return (
    <>
      <select
        onChange={(e) => setStatus(e.target.value)}
        className="input mb-4 max-w-44"
      >
        <option value="">All statuses</option>
        {["pending", "approved", "rejected"].map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <Data
        title="Manage Sellers"
        path={`/admin/sellers?status=${status}`}
        heads={["Name", "Business", "Status", "Actions"]}
        row={(u, act) => [
          u.name,
          u.businessName,
          <StatusBadge key="status" status={u.sellerStatus} />,
          <div key="actions" className="flex items-center gap-3">
            <Link
              href={`/dashboard/admin/users/${u._id}`}
              className="underline"
            >
              Listings &amp; sales
            </Link>

            {u.sellerStatus !== "approved" && (
              <button
                type="button"
                onClick={() =>
                  act(
                    `/admin/sellers/${u._id}/status`,
                    "PATCH",
                    { sellerStatus: "approved" },
                    "Approve this seller?"
                  )
                }
                className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-emerald-900/40 transition-all hover:bg-emerald-500 active:scale-95 cursor-pointer"
              >
                Approve
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                act(
                  `/admin/users/${u._id}/ban`,
                  "PATCH",
                  { isBanned: !u.isBanned },
                  "Are you sure?"
                )
              }
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all active:scale-95 cursor-pointer ${
                u.isBanned
                  ? "bg-amber-600 shadow-amber-900/40 hover:bg-amber-500"
                  : "bg-red-600 shadow-red-900/40 hover:bg-red-500"
              }`}
            >
              {u.isBanned ? "Unban" : "Ban"}
            </button>
          </div>,
        ]}
      />
    </>
  );
}