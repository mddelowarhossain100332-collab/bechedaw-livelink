import Link from "next/link";
import { taka } from "@/lib/constants";

export default function ListingCard({ item }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition hover:shadow-md">
      <img src={item.images?.[0]} alt={item.title} className="aspect-[4/3] w-full object-cover" />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs text-stone-500">{item.categoryName} · {item.location}</p>
        <h3 className="line-clamp-1 font-bold">{item.title}</h3>
        <p className="line-clamp-2 text-sm text-stone-600">{item.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-extrabold text-brand">{taka(item.price)}</span>
          <span className="rounded bg-amber-100 px-2 py-0.5 text-xs capitalize">{item.condition}</span>
        </div>
        <Link href={`/listings/${item._id}`} className="btn-outline mt-3">View Details</Link>
      </div>
    </article>
  );
}
export const Skeletons = () => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map((i) => <div key={i} className="h-80 animate-pulse rounded-lg bg-stone-200" />)}</div>
);
