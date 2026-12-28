"use client";
import Data, { Btn } from "@/components/Data";
export default function Page() {
  return <Data title="Manage Reviews" path="/admin/reviews" heads={["Reviewer", "Seller", "Rating", "Comment", "Action"]}
    row={(r, act) => [r.reviewer, r.seller, `★ ${r.rating}`, r.comment, <Btn onClick={() => act(`/admin/reviews/${r._id}`, "DELETE", undefined, "Remove review?")}>Remove</Btn>]} />;
}
