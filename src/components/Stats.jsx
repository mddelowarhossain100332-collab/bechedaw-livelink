"use client";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox, StatCard, StatsChart, PageTitle } from "./ui";

export default function Stats({ path, cards, charts, extra }) {
  const { data, loading, error, reload } = useFetch(() => api(path));
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  return (
    <>
      <PageTitle>Overview</PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards(data).map(([l, v]) => <StatCard key={l} label={l} value={v} />)}</div>
      {charts(data).map(([t, rows]) => <div key={t} className="mt-6"><h2 className="font-bold">{t}</h2><StatsChart data={rows} /></div>)}
      {extra?.(data)}
    </>
  );
}
