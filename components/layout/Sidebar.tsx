"use client";

import Link from "next/link";

export function Sidebar() {
  return (
    <aside className="w-56 border-r min-h-[calc(100vh-3.5rem)] p-4">
      <nav className="flex flex-col gap-2">
        <Link href="/feed">Feed</Link>
        <Link href="/iq-test">IQ Test</Link>
        <Link href="/profile/me">Profile</Link>
      </nav>
    </aside>
  );
}
