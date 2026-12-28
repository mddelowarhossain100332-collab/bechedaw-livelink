"use client";
import Link from "next/link";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
export default function Bell() {
  const { data, reload } = useFetch(() => api("/notifications"));
  return (
    <details className="relative" onToggle={(e) => e.target.open && data?.unread && api("/notifications/read", { method: "PATCH" }).then(reload)}>
      <summary className="cursor-pointer list-none">🔔 {data?.unread || ""}</summary>
      <div className="absolute right-0 z-50 max-h-80 w-72 overflow-y-auto rounded-lg border bg-white p-3 text-sm shadow-lg">
        {data?.items.length ? data.items.map((n) => <Link key={n._id} href={n.link || "/"} className="block border-b py-2">{n.message}</Link>) : "No notifications"}
      </div>
    </details>
  );
}
