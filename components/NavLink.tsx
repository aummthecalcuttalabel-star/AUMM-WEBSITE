"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Header ka link: jis page pe ho, uske neeche gold line rehti hai.
export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const path = usePathname() ?? "";
  const active = path === href || path.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`nav-link ${active ? "nav-link-active" : ""}`}
    >
      {children}
    </Link>
  );
}
