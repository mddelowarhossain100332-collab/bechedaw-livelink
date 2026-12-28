"use client";
import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { CONDITIONS } from "@/lib/constants";
import ListingCard, { Skeletons } from "@/components/ListingCard";

function Browse() {
  const router = useRouter();
  const qs = useSearchParams().toString();
  const q = Object.fromEntries(new URLSearchParams(qs));
  const cats = useFetch(() => api("/categories", { auth: false }));
  const { data, loading, error, reload } = useFetch(() => api(`/listings?${qs}`, { auth: false }), [qs]);
  const go = (next) => router.push(`/listings?${new URLSearchParams(Object.entries(next).filter(([, v]) => v))}`);
  const submit = (e) => { e.preventDefault(); go(Object.fromEntries(new FormData(e.currentTarget))); };

  return (
    <div className="container-x py-8">
      <h1 className="section-title mb-6">Browse Listings</h1>
      <form key={qs + !!cats.data} onSubmit={submit} className="mb-6 grid gap-3 sm:grid-cols-4">
        <input name="q" defaultValue={q.q} placeholder="Search" className="input" />
        <select name="category" defaultValue={q.category} className="input"><option value="">All categories</option>{cats.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
        <select name="condition" defaultValue={q.condition} className="input"><option value="">Any condition</option>{CONDITIONS.map((c) => <option key={c}>{c}</option>)}</select>
        <input name="location" defaultValue={q.location} placeholder="Location" className="input" />
        <input name="minPrice" type="number" min="0" defaultValue={q.minPrice} placeholder="Min price" className="input" />
        <input name="maxPrice" type="number" min="0" defaultValue={q.maxPrice} placeholder="Max price" className="input" />
        <select name="sort" defaultValue={q.sort} className="input"><option value="newest">Newest</option><option value="popular">Most viewed</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select>
        <button className="btn-primary">Apply</button>
      </form>
      {loading ? <Skeletons /> : error ? <p role="alert">{error} <button onClick={reload} className="underline">Try again</button></p> : !data.items.length ? <p>No listings found.</p> : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((i) => <ListingCard key={i._id} item={i} />)}</div>
          <div className="mt-8 flex justify-center gap-2">{Array.from({ length: data.pages }, (_, i) => <button key={i} onClick={() => go({ ...q, page: i + 1 })} className={data.page === i + 1 ? "btn-primary" : "btn-outline"}>{i + 1}</button>)}</div>
        </>
      )}
    </div>
  );
}
export default function Page() { return <Suspense fallback={<Skeletons />}><Browse /></Suspense>; }
