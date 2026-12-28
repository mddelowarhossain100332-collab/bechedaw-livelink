"use client";
import Stats from "@/components/Stats";
import { taka } from "@/lib/constants";
const trend = (a) => a.map((m) => ({ name: m.month, value: m.count }));
export default function Page() {
  return <Stats path="/admin/stats"
    cards={(d) => [["Users", d.totalUsers], ["Approved sellers", d.totalSellers.approved], ["Pending sellers", d.totalSellers.pending], ["Listings", d.totalListings], ["Orders", d.totalOrders], ["Revenue", taka(d.totalRevenue)]]}
    charts={(d) => [["Monthly listings", trend(d.listingTrend)], ["Monthly orders", trend(d.orderTrend)], ["Listing status", d.listingsByStatus.map((x) => ({ name: x.status, value: x.count }))], ["Seller applications", d.applicationsByStatus.map((x) => ({ name: x.status, value: x.count }))], ["Application trend (month, status)", d.applicationTrend.map((x) => ({ name: `${x.month} ${x.status}`, value: x.count }))], ["Popular categories", d.topCategories.map((x) => ({ name: x.name, value: x.count }))]]} />;
}
