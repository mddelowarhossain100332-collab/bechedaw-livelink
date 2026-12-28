"use client";
import Shell from "@/components/Shell";
export default function Layout({ children }) {
  return <Shell role="admin" nav={[["Overview", ""], ["Applications", "/applications"], ["Listings", "/listings"], ["Categories", "/categories"], ["Users", "/users"], ["Sellers", "/sellers"], ["Orders", "/orders"], ["Transactions", "/transactions"], ["Reviews", "/reviews"], ["Profile", "/profile"]]}>{children}</Shell>;
}
