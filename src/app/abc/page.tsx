import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "ABC · Antarikhya" };

export default function Page() {
  return (
    <main className="section-shell utility-page">
      <h1 className="section-title">ABC</h1>
      <Link className="text-link" href="/">
        <ArrowLeft size={16} /> Back to the forum
      </Link>
    </main>
  );
}
