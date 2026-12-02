import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Aurora from "./Aurora";
import { SITE } from "../site";

/** Page chrome: aurora background, top nav, content slot, footer. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Aurora />
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <a href="/" className="text-lg font-semibold tracking-tight text-white">
          {SITE.legalName}
        </a>
        <nav className="flex gap-6 text-sm text-slate-300">
          <a className="transition hover:text-white" href="/support/">
            Support
          </a>
          <a className="transition hover:text-white" href="/privacy/">
            Privacy
          </a>
        </nav>
      </header>
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto w-full max-w-5xl flex-1 px-6"
      >
        {children}
      </motion.main>
      <footer className="mx-auto w-full max-w-5xl px-6 py-10 text-sm text-slate-400">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
          <span>
            © {SITE.year} {SITE.legalName}. All rights reserved.
          </span>
          <a className="transition hover:text-white" href={`mailto:${SITE.supportEmail}`}>
            {SITE.supportEmail}
          </a>
        </div>
      </footer>
    </div>
  );
}
