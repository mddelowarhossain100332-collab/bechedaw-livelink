"use client";
import { use } from "react";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox, fmt } from "@/components/ui";
import { taka } from "@/lib/constants";
export default function Page({ params }) {
  const { id } = use(params);
  const { data: o, loading, error, reload } = useFetch(() => api(`/admin/orders/${id}`), [id]);
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  const rows = [["Item", o.listingSnapshot.title], ["Amount", taka(o.amount)], ["Status", o.status], ["Payment", o.paymentStatus], ["Buyer", `${o.buyer?.name} (${o.buyer?.email})`], ["Seller", `${o.seller?.name} (${o.seller?.email})`], ["Address", o.shippingAddress], ["Transaction", o.payment?.transactionId || "-"], ["Refund reason", o.refundReason || "-"], ["Placed", fmt(o.createdAt)]];
  return <div className="max-w-xl"><h1 className="mb-4 text-2xl font-extrabold">Order {o._id}</h1>{rows.map(([k, v]) => <p key={k} className="border-b py-2"><b>{k}:</b> {v}</p>)}</div>;
}
