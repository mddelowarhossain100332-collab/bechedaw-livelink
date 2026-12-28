import { redirect } from "next/navigation";
export default async function Page({ params }) { redirect(`/listings?category=${(await params).id}`); }
