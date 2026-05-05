import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Sharemitra",
  description: "Sharemitra Privacy Policy.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-8 flex items-center gap-2 font-black text-emerald-500"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500 text-sm text-white">
            S
          </span>
          Sharemitra
        </Link>

        <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/70 sm:p-12">
          <h1 className="text-4xl font-black tracking-tight text-slate-950">
            Privacy Policy
          </h1>

          <LegalSection title="1. Introduction">
            <p>
              We are committed to protecting your privacy and ensuring
              transparency in how your information is handled. This Privacy
              Policy explains how we collect, use, and safeguard your information
              when you use our platform and connect your Google or YouTube
              account.
            </p>
          </LegalSection>

          <LegalSection title="2. Information We Collect">
            <ul>
              <li>Google account email address</li>
              <li>Basic profile information such as name</li>
              <li>YouTube channel identifier</li>
              <li>Activity verification data for confirming user actions</li>
              <li>
                Device and network information for security and fraud prevention
              </li>
            </ul>
          </LegalSection>

          <LegalSection title="3. How We Use Your Information">
            <ul>
              <li>To verify user-completed activities using authorized APIs</li>
              <li>To provide, operate, and maintain our services</li>
              <li>To detect and prevent fraud, misuse, or unauthorized access</li>
              <li>
                To ensure compliance with platform policies and legal
                requirements
              </li>
              <li>To improve system performance and user experience</li>
            </ul>
            <p>
              We do not sell, rent, or use your personal data for advertising
              purposes.
            </p>
          </LegalSection>

          <LegalSection title="4. Google and YouTube Data Usage">
            <p>
              Our platform uses Google and YouTube APIs with explicit user
              consent. We use read-only access only. We do not create, modify,
              post, like, comment, or automate any activity on behalf of users.
              All actions are performed directly by users. Our system is used
              only for verification purposes.
            </p>
          </LegalSection>

          <LegalSection title="5. Google API Compliance">
            <p>
              We comply with the Google API Services User Data Policy, including
              Limited Use requirements. Data is used only to provide
              user-requested functionality. Data is not used for advertising,
              profiling, or resale.
            </p>
          </LegalSection>

          <LegalSection title="6. Data Security">
            <ul>
              <li>Encrypted data transmission through HTTPS</li>
              <li>Secure authentication mechanisms</li>
              <li>Access control and monitoring systems</li>
            </ul>
          </LegalSection>

          <LegalSection title="7. Data Sharing">
            <p>
              We do not sell, trade, or share your personal information with
              third parties. Data may only be disclosed if required by law or to
              protect the security and integrity of our platform.
            </p>
          </LegalSection>

          <LegalSection title="8. User Rights">
            <ul>
              <li>Disconnect their account at any time</li>
              <li>Request deletion of their data</li>
              <li>Withdraw consent for data processing</li>
            </ul>
          </LegalSection>

          <LegalSection title="9. Third-Party Services">
            <p>
              Our platform integrates with third-party services such as Google
              and YouTube. These services operate under their own privacy
              policies.
            </p>
          </LegalSection>

          <LegalSection title="10. Changes to This Privacy Policy">
            <p>
              We may update this Privacy Policy from time to time. Any updates
              will be posted on this page with a revised date.
            </p>
          </LegalSection>
        </article>
      </div>
    </main>
  );
}

function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-9">
      <h2 className="text-xl font-black text-slate-950">{title}</h2>
      <div className="prose prose-slate mt-4 max-w-none text-slate-600 prose-p:leading-8 prose-li:leading-8">
        {children}
      </div>
    </section>
  );
}