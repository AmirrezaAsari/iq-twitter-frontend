"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

const LAYOUT_ROUTES = ["/feed", "/iq-test", "/profile"];
const AUTH_ROUTES = ["/login", "/register"];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isAuthPage = AUTH_ROUTES.some((route) => pathname?.startsWith(route));
  const showLayout =
    LAYOUT_ROUTES.some((route) => pathname?.startsWith(route)) ||
    pathname === "/";

  if (isAuthPage) {
    return <>{children}</>;
  }

  if (showLayout) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-3">{children}</main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 p-3">{children}</main>
    </div>
  );
}
