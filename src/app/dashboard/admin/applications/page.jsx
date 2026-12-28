"use client";
import Data, { Btn } from "@/components/Data";
import { StatusBadge } from "@/components/ui";
export default function Page() {
  return <Data title="Seller Applications" path="/admin/applications" heads={["Applicant", "Business", "Document", "Status", "Action"]}
    row={(a, act) => [`${a.user.name} (${a.user.email})`, `${a.businessName}: ${a.businessDescription}`, <a href={a.nidOrDocument} target="_blank" rel="noreferrer" className="underline">View</a>, <StatusBadge status={a.status} />,
      a.status === "pending" && ["approved", "rejected"].map((s) => <Btn key={s} onClick={() => act(`/admin/applications/${a._id}`, "PATCH", { status: s }, `Mark as ${s}?`)}>{s === "approved" ? "Approve" : "Reject"}</Btn>)]} />;
}
