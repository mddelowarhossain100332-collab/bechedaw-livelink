"use client";
import Shell from "@/components/Shell";
export default function Layout({ children }) {
  return <Shell role="user" nav={[["Overview", ""], ["My Orders", "/orders"], ["My Reviews", "/reviews"], ["Wishlist", "/wishlist"], ["Become a Seller", "/become-seller"], ["Profile", "/profile"]]}>{children}</Shell>;
}
