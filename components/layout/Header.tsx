"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui";

export function Header() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="border-b border-gray-200 bg-white shadow-soft">
      <div className="flex items-center justify-between px-4 h-14">
        <Link
          href="/feed"
          className="font-semibold text-text text-lg hover:text-primary transition-colors"
        >
          IQ Twitter
        </Link>
        <nav className="flex gap-2 items-center">
          <Link
            href="/feed"
            className="rounded-2xl px-3 py-2 text-sm font-medium text-text hover:bg-primary/10 hover:text-primary transition-all"
          >
            Feed
          </Link>
          <Link
            href="/iq-test"
            className="rounded-2xl px-3 py-2 text-sm font-medium text-text hover:bg-primary/10 hover:text-primary transition-all"
          >
            IQ Test
          </Link>
          {isAuthenticated && user ? (
            <>
              <Link
                href={`/profile/${user.username}`}
                className="rounded-2xl px-3 py-2 text-sm font-medium text-text hover:bg-primary/10 hover:text-primary transition-all"
              >
                {user.username}
              </Link>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={logout}
              >
                Logout
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button type="button" variant="primary" size="sm">
                Login
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
