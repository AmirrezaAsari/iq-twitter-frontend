"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

const navItems = (username?: string | null) => [
  { href: "/feed", label: "Feed" },
  { href: "/iq-test", label: "IQ Test" },
  { href: username ? `/profile/${username}` : "/profile/me", label: "Profile" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const items = navItems(user?.username);

  return (
    <aside className="w-56 border-r border-gray-200 bg-white min-h-[calc(100vh-3.5rem)] p-3">
      <nav className="flex flex-col gap-1">
        {items.map(({ href, label }) => {
          const isActive =
            pathname === href ||
            (href !== "/feed" && pathname?.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`rounded-2xl px-3 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary text-white shadow-lg"
                  : "text-text hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
