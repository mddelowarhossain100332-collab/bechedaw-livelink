"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { uploadImage } from "@/lib/upload";

export default function BecomeSeller() {
  const { data, loading, reload } = useFetch(() => api("/seller/application"));
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    setBusy(true);
    try {
      const nidOrDocument = await uploadImage(f.get("doc"));
      const r = await api("/seller/apply", { method: "POST", body: { businessName: f.get("businessName"), businessDescription: f.get("businessDescription"), nidOrDocument } });
      toast.success(r.message); reload();
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  if (loading) return <p className="container-x py-10">Loading...</p>;
  return (
    <div className="container-x max-w-lg py-10">
      <h1 className="section-title mb-4">Become a Seller</h1>
      {data?.status === "approved" && <Link href="/dashboard/seller" className="underline">Go to seller dashboard</Link>}
      {data && <p className="mb-4">Application status: <b className="capitalize">{data.status}</b></p>}
      {(!data || data.status === "rejected") && (
        <form onSubmit={submit} className="space-y-3">
          <input name="businessName" required placeholder="Business name" className="input" />
          <textarea name="businessDescription" required placeholder="Business description" className="input" />
          <label className="block text-sm">NID or business document (image)<input name="doc" type="file" accept="image/*" required className="input" /></label>
          <button disabled={busy} className="btn-primary w-full">{busy ? "Submitting..." : "Submit application"}</button>
        </form>
      )}
    </div>
  );
}
