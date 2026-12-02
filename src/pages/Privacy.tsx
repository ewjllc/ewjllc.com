import { SITE } from "../site";

/**
 * Privacy policy for this website (ewjllc.com). Product-specific policies
 * (e.g. Promptuary) are linked, not duplicated, so they stay authoritative.
 */
export default function Privacy() {
  const h2 = "mt-10 text-xl font-semibold text-white";
  const p = "mt-3 text-slate-300";
  return (
    <article className="max-w-2xl pb-24 pt-16">
      <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-slate-400">Last updated: December 1, 2026</p>

      <h2 className={h2}>Overview</h2>
      <p className={p}>
        This policy covers the website ewjllc.com, operated by {SITE.legalName}. We keep it simple:
        this website does not ask you to create an account, and we do not sell your personal
        information.
      </p>

      <h2 className={h2}>What we collect on this site</h2>
      <p className={p}>
        This website does not use cookies, advertising trackers, or analytics, and it has no forms.
        Our hosting provider (GitHub Pages) may keep standard server logs, such as IP address and
        browser type, as described in GitHub's privacy statement.
      </p>

      <h2 className={h2}>If you email us</h2>
      <p className={p}>
        If you write to {SITE.supportEmail}, we receive your email address and whatever you include
        in your message. We use it only to respond to you and to improve our products, and we do not
        share it for marketing.
      </p>

      <h2 className={h2}>Our apps</h2>
      <p className={p}>
        Each {SITE.legalName} app has its own privacy practices. For {SITE.productName}, see{" "}
        <a
          className="text-cyan-200 underline underline-offset-4 hover:text-white"
          href={SITE.productUrl}
        >
          promptuary.school
        </a>
        .
      </p>

      <h2 className={h2}>Children's privacy</h2>
      <p className={p}>
        This website is not directed to children under 13 and does not knowingly collect their
        personal information.
      </p>

      <h2 className={h2}>Changes and contact</h2>
      <p className={p}>
        We may update this policy and will change the date above when we do. Questions? Email{" "}
        <a
          className="text-cyan-200 underline underline-offset-4 hover:text-white"
          href={`mailto:${SITE.supportEmail}`}
        >
          {SITE.supportEmail}
        </a>
        .
      </p>
    </article>
  );
}
