"use client";

import { forwardRef } from "react";
import { Menu, X } from "lucide-react";

type NavMobileProps = {
  open: boolean;
  onToggle: () => void;
};

const NavMobile = forwardRef<HTMLButtonElement, NavMobileProps>(function NavMobile(
  { open, onToggle },
  ref,
) {
  return (
    <button
      ref={ref}
      className="menu-toggle"
      type="button"
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
      aria-controls="mobile-navigation"
      onClick={onToggle}
    >
      {open ? <X size={19} /> : <Menu size={19} />}
    </button>
  );
});

export default NavMobile;
