
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the privacy policy of Gosip Highlight Media and learn how we handle visitor information, cookies and analytics.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <div className="bg-[#f5d000] px-4 py-3 text-center text-xs font-black tracking-widest text-black">
        YOUR DAILY DOSE OF NBA & WNBA BASKETBALL
      </div>

      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-6">
          <Link href="/" className="text-xl font-black tracking-tighter">
            GOSIP<span className="text-[#f5d000]">HIGHLIGHT</span>
          </Link>
          <Link href="/" className="text-xs font-black text-[#f5d000]">
            HOME
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-16">
        <p className="text-sm font-black tracking-[0.25em] text-[#f5d000]">
          YOUR PRIVACY MATTERS
        </p>

        <h1 className="mt-5 text-4xl font-black sm:text-6xl">
          PRIVACY POLICY
        </h1>

        <p className="mt-5 text-sm text-gray-500">
          Last updated: December 3, 2026
        </p>

        <div className="mt-10 space-y-10 leading-8 text-gray-300">
          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              1. Introduction
            </h2>
            <p>
              Welcome to Gosip Highlight Media. We respect your
              privacy and are committed to explaining how
              information may be collected and used when you visit
              our website.
            </p>
            <p className="mt-3">
              This policy applies to visitors of our website and
              explains our use of analytics, cookies and, where
              applicable, advertising services.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              2. Information We Collect
            </h2>
            <p>
              We may collect information automatically when you
              visit our website, including your browser type,
              device information, pages visited, approximate
              location, referring website and interactions with
              website content.
            </p>
            <p className="mt-3">
              If you contact us through Instagram, information you
              choose to share with us will be handled through
              Instagram and its privacy practices.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              3. Google Analytics
            </h2>
            <p>
              We use Google Analytics to understand how visitors
              use our website, measure traffic and improve our
              content and user experience.
            </p>
            <p className="mt-3">
              Google Analytics may use cookies and similar
              technologies to collect information about website
              usage. Google processes information according to
              its own privacy policies.
            </p>
            <p className="mt-3">
              Learn more:
              {" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f5d000] underline"
              >
                Google Privacy Policy
              </a>
            </p>
            <p className="mt-3">
              You can also learn about the Google Analytics
              opt-out browser add-on:
              {" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f5d000] underline"
              >
                Google Analytics Opt-out
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              4. Cookies and Similar Technologies
            </h2>
            <p>
              Cookies are small files stored on your device.
              Websites and third-party services may use cookies
              to support website functionality, understand
              visitor activity, measure performance and improve
              services.
            </p>
            <p className="mt-3">
              You can manage or disable cookies through your
              browser settings. Some website features may not
              work as intended if cookies are disabled.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              5. Advertising and Third-Party Services
            </h2>
            <p>
              We may use Google AdSense or other advertising
              partners to display advertisements on our website
              in the future.
            </p>
            <p className="mt-3">
              If advertising services are enabled, Google and
              other third-party vendors may use cookies, web
              beacons, IP addresses or similar technologies to
              serve advertisements, measure advertising
              performance and, where permitted, personalize ads
              based on visits to this or other websites.
            </p>
            <p className="mt-3">
              Users can manage Google's personalized advertising
              preferences here:
              {" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f5d000] underline"
              >
                Google Ads Settings
              </a>
            </p>
            <p className="mt-3">
              More information about Google's use of data:
              {" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f5d000] underline"
              >
                How Google uses information from partner sites
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              6. Third-Party Websites
            </h2>
            <p>
              Our website may contain links to external websites
              and services, including social media platforms.
              We do not control their privacy policies or
              practices. Please review their policies when
              visiting those websites.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              7. Data Security
            </h2>
            <p>
              We take reasonable steps to protect our website
              and the information handled through it. However,
              no internet transmission or electronic storage
              system can be guaranteed to be completely secure.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              8. Children's Privacy
            </h2>
            <p>
              Our website is intended for a general audience.
              We do not knowingly collect personal information
              from children in violation of applicable privacy
              laws.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              9. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to
              time. Any changes will be published on this page
              with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-black text-[#f5d000]">
              10. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy,
              contact Gosip Highlight Media through our official
              Instagram account:
            </p>
            <a
              href="https://www.instagram.com/gosiphighlight/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[#f5d000] underline"
            >
              @gosiphighlight
            </a>
          </section>
        </div>
      </article>

<footer className="border-t border-white/10 bg-black px-5 py-10">
  <div className="mx-auto max-w-5xl">
    <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs font-bold">
      <Link href="/about" className="text-gray-400 hover:text-[#f5d000]">
        ABOUT US
      </Link>

      <Link href="/contact" className="text-gray-400 hover:text-[#f5d000]">
        CONTACT
      </Link>

      <Link
        href="/privacy-policy"
        className="text-gray-400 hover:text-[#f5d000]"
      >
        PRIVACY POLICY
      </Link>
    </nav>

    <p className="mt-8 text-center text-xs text-gray-500">
      © 2026 Gosip Highlight Media. All rights reserved.
    </p>
  </div>
</footer>
</main>
);
}
