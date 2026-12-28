"use client";
import Link from "next/link";
export default function Error({ reset }) {
  return <div className="container-x py-20 text-center"><h1 className="section-title">Something went wrong</h1><button onClick={reset} className="btn-primary mt-4">Try again</button> <Link href="/" className="btn-outline">Home</Link></div>;
}
