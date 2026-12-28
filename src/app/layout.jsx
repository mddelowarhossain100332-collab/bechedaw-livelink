import "./globals.css";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Assistant from "@/components/Assistant";
import Footer from "@/components/Footer";

export const metadata = { title: "Bechedaw.com | Buy & Sell Pre-Owned Goods", description: "A moderated community marketplace for second-hand goods." };

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning lang="en">
      <body suppressHydrationWarning className="flex min-h-screen flex-col">
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}" }} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Assistant />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
