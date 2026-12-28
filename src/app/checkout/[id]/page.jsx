"use client";
import { use, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox } from "@/components/ui";
import { taka } from "@/lib/constants";
export default function Checkout({ params }) {
  const { id } = use(params);
  const { data: l, loading, error, reload } = useFetch(() => api(`/listings/${id}`, { auth: false }), [id]);
  const [busy, setBusy] = useState(false);
  async function pay(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const shippingAddress = new FormData(e.target).get("address");
      window.location.href = (await api("/payments/checkout", { method: "POST", body: { listingId: id, shippingAddress } })).url;
    } catch (err) { toast.error(err.message); setBusy(false); }
  }
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  return (
    <form onSubmit={pay} className="container-x max-w-md space-y-3 py-10">
      <h1 className="section-title">Checkout</h1>
      <p>{l.title} · <b>{taka(l.price)}</b></p>
      <textarea name="address" required minLength={8} placeholder="Full shipping address" className="input" />
      <button disabled={busy} className="btn-primary w-full">{busy ? "Processing..." : "Pay with Stripe"}</button>
    </form>
  );
}
