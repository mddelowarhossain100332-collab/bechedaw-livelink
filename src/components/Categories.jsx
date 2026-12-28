"use client";
import Link from "next/link";
import { api } from "@/lib/auth-client";
import { useFetch } from "@/lib/hooks";
import { Loader, ErrorBox, Empty } from "./ui";

export default function Categories() {
  const { data, loading, error, reload } = useFetch(() => api("/categories", { auth: false }));
  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} retry={reload} />;
  if (!data?.length) return <Empty text="No categories yet" />;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((c) => (
        <Link
          key={c._id}
          href={`/categories/${c._id}`}
          className="overflow-hidden rounded-lg border bg-white transition hover:shadow-md"
        >
          {c.image ? (
            <img
              src={c.image}
              alt={c.name}
              className="aspect-video w-full object-cover"
            />
          ) : (
            <div className="flex aspect-video w-full items-center justify-center bg-neutral-100 text-sm font-medium text-neutral-600">
              {c.name}
            </div>
          )}
          <p className="p-4 font-bold">
            {c.name} ({c.listingCount})
          </p>
        </Link>
      ))}
    </div>
  );
}