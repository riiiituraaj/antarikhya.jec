"use client";

import Link from "next/link";

export default function ObservatoryCTA() {
    return (
        <div className="mt-24 flex justify-center">
            <Link
                href="/observatory"
                className="
                rounded-full
                border
                border-cyan-400/40
                bg-cyan-400/10
                px-10
                py-5
                text-lg
                font-medium
                text-cyan-300
                transition
                hover:bg-cyan-400
                hover:text-black
                "
            >
                Launch Observatory →
            </Link>
        </div>
    );
}