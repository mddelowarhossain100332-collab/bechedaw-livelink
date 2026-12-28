"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { uploadImage } from "@/lib/upload";
import { CONDITIONS } from "@/lib/constants";
import { Loader } from "./ui";

export default function ListingForm({ id }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const { data, loading, error } = useFetch(async () => ({ cats: await api("/categories"), l: id ? await api(`/seller/listings/${id}`) : {} }), [id]);
  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;
  const { cats, l } = data;
  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const files = fd.getAll("files").filter((f) => f.size);
    if (!files.length && !l.images) return toast.error("Add at least one image");
    if (files.length > 8) return toast.error("Maximum 8 images");
    setBusy(true);
    try {
      const images = files.length ? await Promise.all(files.map(uploadImage)) : l.images;
      fd.delete("files");
      const r = await api(id ? `/seller/listings/${id}` : "/seller/listings", { method: id ? "PATCH" : "POST", body: { ...Object.fromEntries(fd), images } });
      toast.success(r.message); router.push("/dashboard/seller/listings");
    } catch (err) { toast.error(err.message); setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="max-w-xl space-y-3">
      <input name="title" required minLength={3} defaultValue={l.title} placeholder="Title" className="input" />
      <textarea name="description" required minLength={10} defaultValue={l.description} placeholder="Description" className="input" />
      <select name="categoryId" required defaultValue={l.categoryId} className="input"><option value="">Category</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
      <select name="condition" defaultValue={l.condition} className="input">{CONDITIONS.map((c) => <option key={c}>{c}</option>)}</select>
      <input name="price" type="number" min="1" required defaultValue={l.price} placeholder="Price (BDT)" className="input" />
      <input name="location" required defaultValue={l.location} placeholder="Location" className="input" />
      <input name="files" type="file" accept="image/*" multiple className="input" />
      {id && <p className="text-sm">New images replace the old ones.</p>}
      <button disabled={busy} className="btn-primary">{busy ? "Saving..." : "Save listing"}</button>
    </form>
  );
}
