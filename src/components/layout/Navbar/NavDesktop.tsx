import NavLink from "./NavLink";

import { navigation } from "@/constants/navigation";

export default function NavDesktop() {
  return (
    <nav className="hidden items-center gap-10 lg:flex">
      {navigation.map((item) => (
        <NavLink
          key={item.name}
          href={item.href}
        >
          {item.name}
        </NavLink>
      ))}
    </nav>
  );
}