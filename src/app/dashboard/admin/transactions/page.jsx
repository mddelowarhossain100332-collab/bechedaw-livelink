"use client";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox, Table, PageTitle, StatusBadge } from "@/components/ui";
import { taka } from "@/lib/constants";
export default function Page() {
  const { data, loading, error, reload } = useFetch(() => api("/admin/transactions"));
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  return (<><PageTitle>Transactions · Revenue {taka(data.revenue)}</PageTitle>
    <Table heads={["Transaction", "Order", "Buyer", "Seller", "Amount", "Method", "Status"]}>{data.items.map((t) => <tr key={t._id}>{[t.transactionId, t.orderId, t.buyer, t.seller, taka(t.amount), t.method, <StatusBadge status={t.status} />].map((c, i) => <td key={i} className="px-4 py-3">{c}</td>)}</tr>)}</Table></>);
}
