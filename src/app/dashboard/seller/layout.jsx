"use client";
import Shell from "@/components/Shell";
export default function Layout({ children }) {
  return <Shell role="seller" nav={[["Overview", ""], ["My Listings", "/listings"], ["Create Listing", "/listings/create"], ["My Sales", "/sales"], ["My Purchases", "/purchases"], ["Profile", "/profile"]]}>{children}</Shell>;
}
