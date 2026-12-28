"use client";
import { use } from "react";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox, fmt } from "@/components/ui";
import { taka } from "@/lib/constants";

const STEPS = ["pending", "confirmed", "shipped", "delivered"];

export default function Page({ params }) {
  const { id } = use(params);
  const { data: o, loading, error, reload } = useFetch(() => api(`/orders/${id}`), [id]);
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  const send = async (path, method, body) => {
    try { toast.success((await api(path, { method, body })).message); reload(); } catch (e) { toast.error(e.message); }
  };
  const receipt = () => {
    const text = `Bechedaw.com Receipt\nTransaction: ${o.payment.transactionId}\nOrder: ${o._id}\nItem: ${o.listingSnapshot.title}\nAmount: BDT ${o.amount}\nStatus: ${o.paymentStatus}\nDate: ${fmt(o.payment.createdAt)}`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = `receipt-${o.payment.transactionId}.txt`;
    a.click();
  };
  return (
    <div className="max-w-xl space-y-3">
      <h1 className="text-2xl font-extrabold">{o.listingSnapshot.title}</h1>
      <p>{taka(o.amount)} · payment {o.paymentStatus}</p>
      <p>Seller: {o.seller?.businessName || o.seller?.name} {o.seller?.phone}</p>
      <p>Ship to: {o.shippingAddress}</p>
      <ol className="flex flex-wrap gap-2 text-sm capitalize">{(STEPS.includes(o.status) ? STEPS : ["pending", o.status]).map((s, i, all) => <li key={s} className={`rounded px-3 py-1 ${i <= all.indexOf(o.status) ? "bg-brand text-white" : "bg-stone-200"}`}>{s}</li>)}</ol>
      <p className="text-sm text-stone-500">Ordered {fmt(o.createdAt)} · updated {fmt(o.updatedAt)}</p>
      <div className="flex flex-wrap gap-2">
        {o.status === "shipped" && <button className="btn-primary" onClick={() => send(`/orders/${id}/delivered`, "PATCH")}>Mark as Delivered</button>}
        {o.payment && <button className="btn-outline" onClick={receipt}>Download Receipt</button>}
        {o.paymentStatus === "paid" && ["confirmed", "shipped"].includes(o.status) && !o.refundRequested && <button className="btn-outline" onClick={() => window.confirm("Request a refund?") && send(`/orders/${id}/refund-request`, "POST", {})}>Request Refund</button>}
      </div>
      {o.status === "delivered" && !o.review && (
        <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); send("/reviews", "POST", { orderId: id, ...Object.fromEntries(new FormData(e.target)) }); }}>
          <h2 className="font-bold">Leave a Review</h2>
          <select name="rating" className="input">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star</option>)}</select>
          <textarea name="comment" maxLength={500} placeholder="Your experience" className="input" />
          <button className="btn-primary">Submit review</button>
        </form>
      )}
      {o.review && <p>Your review: ★ {o.review.rating} {o.review.comment}</p>}
    </div>
  );
}
