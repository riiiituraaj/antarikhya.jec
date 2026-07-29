import Link from "next/link";

export default function NavLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-xl">
        <span className="text-lg font-bold text-blue-400">
          A
        </span>
      </div>

      <div>
        <p className="font-space text-lg font-semibold tracking-wide">
          ANTARIKHYA
        </p>

        <p className="text-xs uppercase tracking-[0.35em] text-white/60">
          Space Forum
        </p>
      </div>
    </Link>
  );
}