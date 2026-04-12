"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={
        isActive
          ? "rounded-full bg-[linear-gradient(135deg,var(--accent-coral),var(--accent-sun))] px-4 py-2.5 font-medium text-white shadow-[0_16px_32px_rgba(239,122,83,0.26)] transition duration-200"
          : "rounded-full border border-white/70 bg-white/60 px-4 py-2.5 font-medium text-[var(--ink)] backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white/85"
      }
    >
      {children}
    </Link>
  );
}
