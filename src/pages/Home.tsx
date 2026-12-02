import { motion } from "framer-motion";
import { SITE } from "../site";

const transition = (i: number) => ({ duration: 0.6, delay: i * 0.08, ease: "easeOut" as const });

/** Hero entrance: plays on load so above-the-fold text never depends on scroll. */
const rise = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: transition(i),
});

/** Scroll reveal for below-the-fold cards. */
const reveal = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: transition(i),
});

/** Landing page: hero, product card for Promptuary, and a contact card. */
export default function Home() {
  return (
    <>
      <section className="pb-24 pt-20 sm:pt-28">
        <motion.h1
          {...rise(1)}
          className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-7xl"
        >
          We build software that{" "}
          <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">
            makes learning personal.
          </span>
        </motion.h1>
        <motion.p {...rise(2)} className="mt-6 max-w-xl text-lg text-slate-300">
          {SITE.legalName} designs and ships thoughtful apps. Our first product is{" "}
          {SITE.productName}.
        </motion.p>
        <motion.div {...rise(3)} className="mt-10 flex flex-wrap gap-4">
          <a href={SITE.productUrl} className="btn-primary">
            Visit {SITE.productName}
          </a>
          <a href="/support/" className="btn-secondary">
            Get support
          </a>
        </motion.div>
      </section>

      <section className="grid gap-6 pb-24 md:grid-cols-5">
        <motion.a
          {...reveal(0)}
          href={SITE.productUrl}
          className="card-link relative rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur md:col-span-3"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[calc(1.5rem-1px)] [clip-path:inset(0_round_calc(1.5rem-1px))]"
          >
            <div className="card-glow absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">Product</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">{SITE.productName}</h2>
          <p className="mt-3 max-w-md text-slate-300">
            Personalized learning materials, made for your child. Learn more at promptuary.school.
          </p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200">
            promptuary.school{" "}
            <span aria-hidden className="card-arrow">
              →
            </span>
          </span>
        </motion.a>

        <motion.div
          {...reveal(1)}
          className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur md:col-span-2"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">Contact</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Say hello</h2>
          <p className="mt-3 text-slate-300">
            Questions, feedback, or help with an app? We read every message.
          </p>
          <a
            href={`mailto:${SITE.supportEmail}`}
            className="link mt-6 inline-block break-all text-sm font-semibold text-indigo-200"
          >
            {SITE.supportEmail}
          </a>
        </motion.div>
      </section>
    </>
  );
}
