import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | TattooWorlds",
  description: "How TattooWorlds collects, uses and protects visitor information, including advertising cookies used by Google AdSense.",
  alternates: { canonical: "https://www.tattooworlds.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-neutral-200">
      <h1 className="mb-6 text-4xl font-bold text-white">Privacy Policy</h1>
      <p className="mb-4">Last updated: December 31, 2026.</p>
      <p className="mb-4">
        TattooWorlds (tattooworlds.com) publishes tattoo ideas, design guides and
        aftercare information. This policy explains what information is collected
        when you visit the site and how it is used.
      </p>
      <h2 className="mb-3 mt-8 text-2xl font-semibold text-white">Information we collect</h2>
      <p className="mb-4">
        We do not require an account to read our guides. Like most websites, our
        hosting and analytics providers automatically log technical information
        such as your IP address, browser type, device type, pages visited and
        referring pages. If you contact us, we receive the details you choose to send.
      </p>
      <h2 className="mb-3 mt-8 text-2xl font-semibold text-white">Advertising cookies</h2>
      <p className="mb-4">
        This site uses Google AdSense to display advertising. Google and its
        partners use cookies, including the DoubleClick cookie, to serve ads based
        on your visits to this and other websites. Google&apos;s use of advertising
        cookies enables it and its partners to serve ads to you based on your
        visit to this site and/or other sites on the Internet.
      </p>
      <p className="mb-4">
        You may opt out of personalized advertising by visiting Google Ads
        Settings (adssettings.google.com). You can also opt out of some
        third-party vendors&apos; use of cookies for personalized advertising at
        aboutads.info/choices. Third-party ad networks may also place cookies;
        their use is governed by their own privacy policies.
      </p>
      <h2 className="mb-3 mt-8 text-2xl font-semibold text-white">Analytics</h2>
      <p className="mb-4">
        We use Google Analytics to understand which guides are read and how the
        site performs. Analytics data is aggregated and is not used to identify
        individual visitors.
      </p>
      <h2 className="mb-3 mt-8 text-2xl font-semibold text-white">Your choices</h2>
      <p className="mb-4">
        You can block or delete cookies in your browser settings at any time;
        the site will continue to work. Depending on where you live, you may have
        rights to access, correct or delete personal information we hold about
        you — contact us to exercise them.
      </p>
      <h2 className="mb-3 mt-8 text-2xl font-semibold text-white">Changes</h2>
      <p className="mb-4">
        We may update this policy from time to time. The date at the top shows
        when it last changed.
      </p>
    </main>
  );
}
