"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { accountNavigation, activeRoute, guestNavigation, publicNavigation } from "@/constants/navigation";

export function Navbar({ area = "public", hasSession = false }: { area?: "public" | "account"; hasSession?: boolean }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const toggle = useRef<HTMLDivElement>(null);

  const links = area === "account"
    ? accountNavigation
    : [...publicNavigation, ...(hasSession ? [{ href: "/dashboard", label: "Mon espace" }] : guestNavigation)];

  return (
    <div
      className={area === "account" ? "border-b border-border bg-white lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-r" : "border-b border-border bg-white"}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !isOpen) return;
        setIsOpen(false);
        toggle.current?.querySelector("button")?.focus();
      }}
    >
      <div className={`mx-auto flex max-w-shell flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 ${area === "account" ? "lg:flex-col lg:items-stretch lg:p-5" : ""}`}>
        <Link href="/" className="text-lg font-bold tracking-tight text-emerald-900" onClick={() => setIsOpen(false)}>
          S7hab.ma
        </Link>
        <div ref={toggle} className="lg:hidden">
          <Button variant="outline" aria-expanded={isOpen} aria-controls={menuId} onClick={() => setIsOpen(!isOpen)}>
            <span aria-hidden="true">☰</span> Menu
          </Button>
        </div>
        <nav id={menuId} aria-label={area === "public" ? "Navigation principale" : "Espace membre"} className={`${isOpen ? "block" : "hidden"} w-full lg:block lg:w-auto`}>
          <ul className={`mt-3 flex flex-col gap-1 lg:mt-0 ${area === "public" ? "lg:flex-row" : ""}`}>
            {links.map(({ href, label }) => {
              const current = activeRoute(pathname, href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={current}
                    onClick={() => setIsOpen(false)}
                    className={`flex min-h-11 items-center rounded-control border px-3 text-sm font-semibold hover:bg-emerald-50 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-emerald-800 ${current ? "border-primary/20 bg-emerald-50 text-emerald-900" : "border-transparent text-stone-700"}`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
