"use client";
import { toast } from "sonner";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, Empty, ErrorBox, Table, PageTitle } from "./ui";

// Loads a list and shows it as a table; `act` calls the API, toasts and reloads.
export default function Data({ title, path, heads, row }) {
  const { data, loading, error, reload } = useFetch(() => api(path), [path]);
  const act = async (url, method, body, confirmText) => {
    if (confirmText && !window.confirm(confirmText)) return;
    try { toast.success((await api(url, { method, body })).message); reload(); } catch (e) { toast.error(e.message); }
  };
  return (
    <>
      <PageTitle>{title}</PageTitle>
      {loading ? <Loader /> : error ? <ErrorBox message={error} retry={reload} /> : !data.length ? <Empty text="Nothing here yet" /> : <Table heads={heads}>{data.map((x) => <tr key={x._id}>{row(x, act).map((c, i) => <td key={i} className="px-4 py-3">{c}</td>)}</tr>)}</Table>}
    </>
  );
}
export const Btn = (p) => <button {...p} className="mr-3 font-semibold text-brand underline" />;
