"use client";

import Link from "next/link";

interface Props {
  href: string;
  children: React.ReactNode;
}

export default function NavLink({
  href,
  children,
}: Props) {
  return (
    <Link
      href={href}
      className="
      group
      relative
      py-2
      text-sm
      font-medium
      text-white/70
      transition-all
      duration-300
      hover:text-white
      "
    >
      {children}

      <span
        className="
        absolute
        bottom-0
        left-0
        h-px
        w-0
        bg-blue-400
        transition-all
        duration-300
        group-hover:w-full
      "
      />
    </Link>
  );
}