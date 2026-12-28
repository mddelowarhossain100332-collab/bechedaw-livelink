"use client";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { uploadImage } from "@/lib/upload";
import { Loader, ErrorBox, PageTitle } from "@/components/ui";

export default function Page() {
  const { data: me, loading, error, reload } = useFetch(() => api("/me"));
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  const keys = ["name", "phone", "address", ...(me.role === "seller" ? ["businessName", "businessDescription"] : [])];
  async function save(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const file = fd.get("file"); fd.delete("file");
    try {
      const body = Object.fromEntries(fd);
      if (file.size) body.profileImage = await uploadImage(file);
      toast.success((await api("/profile", { method: "PATCH", body })).message); reload();
    } catch (err) { toast.error(err.message); }
  }
  return (
    <form onSubmit={save} className="max-w-md space-y-3">
      <PageTitle>Profile</PageTitle>
      {me.profileImage && <img src={me.profileImage} alt="" className="h-20 w-20 rounded-full object-cover" />}
      <p>{me.email}</p>
      {keys.map((k) => <label key={k} className="block text-sm capitalize">{k.replace(/([A-Z])/g, " $1")}<input name={k} defaultValue={me[k]} className="input" /></label>)}
      <input name="file" type="file" accept="image/*" className="input" />
      <button className="btn-primary">Save</button>
    </form>
  );
}
