import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function PublicLayout({ children, hasSession = false }: { children: ReactNode; hasSession?: boolean }) {

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:rounded-lg focus:bg-white focus:p-3">
        Aller au contenu
      </a>
      <header><Navbar hasSession={hasSession} /></header>
      <main id="main-content" className="mx-auto w-full min-w-0 max-w-shell flex-1 px-4 py-8 sm:px-8 sm:py-10 lg:py-12">
        {children}
      </main>
      <Footer />
    </div>
  );
}
