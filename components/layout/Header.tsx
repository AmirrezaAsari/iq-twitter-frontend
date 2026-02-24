"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export function Header() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="border-b">
      <div className="flex items-center justify-between px-4 h-14">
        <Link href="/feed" className="font-semibold">
          IQ Twitter
        </Link>
        <nav className="flex gap-4 items-center">
          <Link href="/feed">Feed</Link>
          <Link href="/iq-test">IQ Test</Link>
          {isAuthenticated && user ? (
            <>
              <Link href={`/profile/${user.username}`}>{user.username}</Link>
              <button type="button" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <Link href="/login">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
