import ListingForm from "@/components/ListingForm";
export default async function Page({ params }) { return <ListingForm id={(await params).id} />; }
