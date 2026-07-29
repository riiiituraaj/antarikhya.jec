"use client";

export default function ObservatoryBackground() {
    return (
        <>
            <div className="absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />
            </div>

            <div
                className="
                absolute
                inset-0
                bg-[radial-gradient(circle_at_center,transparent_35%,#02030A_100%)]
                "
            />
        </>
    );
}