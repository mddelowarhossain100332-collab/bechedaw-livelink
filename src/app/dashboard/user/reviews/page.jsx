"use client";
import Data from "@/components/Data";
import { fmt } from "@/components/ui";
export default function Page() {
  return <Data title="My Reviews" path="/reviews/mine" heads={["Item", "Rating", "Comment", "Date"]}
    row={(r) => [r.listing?.title, `★ ${r.rating}`, r.comment, fmt(r.createdAt)]} />;
}
