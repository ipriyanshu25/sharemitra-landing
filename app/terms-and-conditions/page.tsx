import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions | Sharemitra",
  description: "Sharemitra Terms and Conditions.",
};

export default function TermsPage() {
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
            Terms and Conditions
          </h1>

          <LegalSection title="1. Acceptance of Terms">
            <p>
              By accessing or using our platform, you agree to comply with and be
              bound by these Terms and Conditions. If you do not agree with these
              terms, you should not use our services.
            </p>
          </LegalSection>

          <LegalSection title="2. Description of Service">
            <p>
              Our platform provides a system designed to verify user-based
              activities using authorized integrations with third-party services
              such as Google and YouTube. The platform is intended solely for
              verification and validation purposes.
            </p>
          </LegalSection>

          <LegalSection title="3. User Responsibilities">
            <ul>
              <li>Provide accurate and complete information</li>
              <li>Use the platform in a lawful and responsible manner</li>
              <li>
                Comply with all applicable laws and third-party platform
                policies
              </li>
              <li>Maintain the security of their accounts</li>
            </ul>
          </LegalSection>

          <LegalSection title="4. Prohibited Activities">
            <ul>
              <li>Use bots, scripts, or automated tools</li>
              <li>Attempt to bypass system safeguards or security measures</li>
              <li>Engage in fraudulent, misleading, or abusive behavior</li>
              <li>Violate any third-party platform policies</li>
            </ul>
          </LegalSection>

          <LegalSection title="5. Compliance with Third-Party Platforms">
            <p>
              Users must comply with the terms and policies of third-party
              platforms, including Google and YouTube. Our platform does not
              support or encourage automated or artificial activity,
              manipulation of platform metrics, or any activity that violates
              external platform policies.
            </p>
          </LegalSection>

          <LegalSection title="6. Account Access and Permissions">
            <p>
              Users may connect third-party accounts such as Google or YouTube to
              access certain features. Users may disconnect their accounts at any
              time. We do not modify, control, or perform actions on user
              accounts.
            </p>
          </LegalSection>

          <LegalSection title="7. Limitation of Liability">
            <p>
              We are not responsible for misuse of the platform by users, service
              interruptions, technical issues, actions taken by third-party
              platforms, or loss of data due to external factors. Use of the
              platform is at your own risk.
            </p>
          </LegalSection>

          <LegalSection title="8. Termination">
            <p>
              We reserve the right to suspend or terminate accounts that violate
              these Terms and Conditions or engage in suspicious or non-compliant
              behavior.
            </p>
          </LegalSection>

          <LegalSection title="9. Changes to Terms">
            <p>
              We may update these Terms and Conditions from time to time.
              Continued use of the platform after changes constitutes acceptance
              of the updated terms.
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