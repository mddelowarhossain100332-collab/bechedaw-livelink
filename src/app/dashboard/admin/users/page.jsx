"use client";
import { useState } from "react";
import Data, { Btn } from "@/components/Data";
export default function Page() {
  const [q, setQ] = useState("");
  const [role, setRole] = useState("user");
  return (<>
    <div className="mb-4 flex gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or email" className="input max-w-sm" />
      <select value={role} onChange={(e) => setRole(e.target.value)} className="input max-w-32"><option value="user">Users</option><option value="seller">Sellers</option></select></div>
    <Data title="Manage Users" path={`/admin/users?role=${role}&q=${encodeURIComponent(q)}`} heads={["Name", "Email", "Banned", "Actions"]}
      row={(u, act) => [<a href={`/dashboard/admin/users/${u._id}`} className="underline">{u.name}</a>, u.email, u.isBanned ? "Yes" : "No", <>
        <Btn onClick={() => act(`/admin/users/${u._id}/ban`, "PATCH", { isBanned: !u.isBanned }, "Are you sure?")}>{u.isBanned ? "Unban" : "Ban"}</Btn>
        {u.role === "user" && <Btn onClick={() => act(`/admin/users/${u._id}/promote`, "PATCH")}>Make seller</Btn>}</>]} />
  </>);
}
