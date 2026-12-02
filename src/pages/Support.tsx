import { SITE } from "../site";

/** Support page: how to reach EWJ LLC about any of its apps. */
export default function Support() {
  return (
    <article className="max-w-2xl pb-24 pt-16">
      <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Support</h1>
      <p className="mt-6 text-lg text-slate-300">
        Need help with {SITE.productName} or any other {SITE.legalName} app? Email us and we will
        get back to you, usually within two business days.
      </p>
      <a
        href={`mailto:${SITE.supportEmail}`}
        className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-200"
      >
        {SITE.supportEmail}
      </a>
      <h2 className="mt-14 text-xl font-semibold text-white">Helpful details to include</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
        <li>The app name and what you were trying to do</li>
        <li>Your device and operating system version</li>
        <li>A screenshot, if something looks wrong</li>
      </ul>
      <p className="mt-10 text-slate-300">
        You can also learn more about {SITE.productName} at{" "}
        <a
          className="text-cyan-200 underline underline-offset-4 hover:text-white"
          href={SITE.productUrl}
        >
          promptuary.school
        </a>
        .
      </p>
    </article>
  );
}
