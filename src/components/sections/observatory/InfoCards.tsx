"use client";

import {
    Moon,
    Telescope,
    Stars
} from "lucide-react";

const cards = [
    {
        icon: Moon,
        title: "Moon Phase",
        value: "Waxing Gibbous"
    },
    {
        icon: Telescope,
        title: "Observation",
        value: "Next Session"
    },
    {
        icon: Stars,
        title: "Visible Tonight",
        value: "Saturn • Jupiter"
    }
];

export default function InfoCards() {
    return (
        <div className="mt-16 grid gap-8 md:grid-cols-3">
            {cards.map((card) => (
                <div
                    key={card.title}
                    className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:border-cyan-400/40"
                >
                    <card.icon className="h-8 w-8 text-cyan-400" />

                    <h4 className="mt-6 text-xl font-semibold text-white">
                        {card.title}
                    </h4>

                    <p className="mt-3 text-slate-400">
                        {card.value}
                    </p>
                </div>
            ))}
        </div>
    );
}