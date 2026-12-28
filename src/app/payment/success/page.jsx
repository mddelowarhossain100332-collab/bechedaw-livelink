"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/auth-client";

export default function Success() {
  const [msg, setMsg] = useState("Verifying your payment...");
  useEffect(() => {
    const sessionId = new URLSearchParams(location.search).get("session_id");
    api("/payments/verify", { method: "POST", body: { sessionId } })
      .then((r) => setMsg(r.paid ? "Payment successful. Your order is confirmed." : r.refunded ? "This item was already sold. Your payment was refunded." : "Payment is not confirmed yet."))
      .catch((e) => setMsg(e.message));
  }, []);
  return <div className="container-x py-20 text-center"><h1 className="section-title">{msg}</h1><Link href="/listings" className="btn-primary mt-6">Back to listings</Link></div>;
}
