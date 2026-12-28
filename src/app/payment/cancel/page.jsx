import Link from "next/link";
export default function Cancel() {
  return <div className="container-x py-20 text-center"><h1 className="section-title">Payment cancelled</h1><Link href="/listings" className="btn-primary mt-6">Back to listings</Link></div>;
}
