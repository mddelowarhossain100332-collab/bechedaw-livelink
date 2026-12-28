"use client";
import { useState } from "react";
import Data, { Btn } from "@/components/Data";
export default function Page() {
  const [edit, setEdit] = useState(null);
  const [version, setVersion] = useState(0);
  return (<>
    <form key={edit?._id || version} className="mb-6 flex flex-wrap gap-2" onSubmit={async (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      const { api } = await import("@/lib/auth-client");
      const { toast } = await import("sonner");
      try {
        toast.success((await api(edit ? `/admin/categories/${edit._id}` : "/admin/categories", { method: edit ? "PATCH" : "POST", body: { ...f, isActive: f.isActive === "on" } })).message);
        setEdit(null); setVersion((v) => v + 1);
      } catch (err) { toast.error(err.message); }
    }}>
      <input name="name" required defaultValue={edit?.name} placeholder="Name" className="input max-w-48" />
      <input name="description" defaultValue={edit?.description} placeholder="Description" className="input max-w-72" />
      <input name="image" type="url" defaultValue={edit?.image} placeholder="Image URL" className="input max-w-72" />
      <label><input name="isActive" type="checkbox" defaultChecked={edit?.isActive !== false} /> Active</label>
      <button className="btn-primary">{edit ? "Update" : "Add"}</button>
    </form>
    <Data key={version} title="Categories" path="/admin/categories" heads={["Name", "Description", "Active", "Actions"]}
      row={(c, act) => [c.name, c.description, c.isActive ? "Yes" : "No", <><Btn onClick={() => setEdit(c)}>Edit</Btn><Btn onClick={() => act(`/admin/categories/${c._id}`, "DELETE", undefined, "Delete category?")}>Delete</Btn></>]} />
  </>);
}
