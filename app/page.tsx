import Link from "next/link";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: string;
};

type Feature = {
  title: string;
  description: string;
  icon: string;
};

const steps: Step[] = [
  {
    number: "STEP 01",
    title: "Secure Account Connection",
    description:
      "Users connect their account through an authorized OAuth flow with consent-based access.",
    icon: "👤",
  },
  {
    number: "STEP 02",
    title: "User Completes Step",
    description:
      "The required task or activity is completed directly by the user.",
    icon: "🔗",
  },
  {
    number: "STEP 03",
    title: "System Validation",
    description:
      "Sharemitra validates activity through authorized read-only verification checks.",
    icon: "🔍",
  },
  {
    number: "STEP 04",
    title: "Instant Confirmation",
    description:
      "A secure verification status is returned to the user dashboard.",
    icon: "✅",
  },
];

const features: Feature[] = [
  {
    title: "Reliable Validation",
    description:
      "Fast verification workflows designed for accurate activity validation.",
    icon: "⚡",
  },
  {
    title: "Secure Access",
    description:
      "OAuth-based access with secure permission handling for every account connection.",
    icon: "🔒",
  },
  {
    title: "User Control",
    description:
      "Users stay in control of their connected account, consent, and data access.",
    icon: "🛡️",
  },
  {
    title: "Scalable Infrastructure",
    description:
      "A clean system architecture designed to support growing verification requests.",
    icon: "🗄️",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section
        id="trust"
        className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28 lg:px-8"
      >
        <div>
          <div className="mb-5 inline-flex rounded-full bg-emerald-50 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-emerald-500">
            Enterprise-Grade Verification
          </div>

          <h1 className="max-w-2xl text-5xl font-black leading-[0.95] tracking-[-0.06em] text-slate-950 sm:text-6xl lg:text-7xl">
            Secure and Reliable{" "}
            <span className="block text-emerald-500">Verification Platform</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Validate user-based activities through authorized integrations with a
            focus on security, transparency, and compliance.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              Get Started
            </Link>

            <Link
              href="/privacy-policy"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-extrabold text-slate-950 transition hover:bg-slate-50"
            >
              View Security Docs
            </Link>
          </div>
        </div>

        <HeroMockup />
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-7 text-center text-sm font-bold text-slate-600 md:grid-cols-3 lg:px-8">
          <div>🛡️ Built with secure integrations</div>
          <div>🔒 Privacy-first architecture</div>
          <div>🗄️ Trusted system design</div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionTitle
          title="How It Works"
          description="Our streamlined process ensures every validation is handled with security and precision."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article key={step.title} className="text-center">
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-2xl text-white shadow-lg shadow-emerald-500/20">
                {step.icon}
              </div>
              <p className="text-xs font-black text-emerald-500">
                {step.number}
              </p>
              <h3 className="mt-2 text-base font-black text-slate-950">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle
          title="Core Platform Features"
          description="Designed for scale and built for modern verification requirements."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-emerald-50 text-xl text-emerald-500">
                {feature.icon}
              </div>
              <h3 className="text-lg font-black text-slate-950">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <SplitSection
        eyebrow="Protocols"
        title="Security First Approach"
        description="Our defense-in-depth strategy uses multiple layers of protection around data access, authentication, and verification."
        points={[
          "Encrypted data transmission through HTTPS",
          "Controlled access management and monitoring",
          "Read-only validation design for supported integrations",
          "Secure authentication with explicit user consent",
        ]}
        visual={<SecurityVisual />}
      />

      <SplitSection
        eyebrow="Governance"
        title="Built for Compliance"
        description="Sharemitra is designed around clear usage policies, limited access, and user-controlled consent."
        points={[
          "Limited authorized access with audit-friendly design",
          "No automated actions on behalf of users",
          "Users may disconnect accounts at any time",
          "Prohibits bots, scripts, and fraudulent activity",
        ]}
        visual={<DocumentVisual />}
        reverse
      />

      <SplitSection
        eyebrow="Transparency"
        title="Privacy and Transparency"
        description="Users stay informed about what data is used, why access is requested, and how verification works."
        points={[
          "Minimal data collection for verification purposes",
          "No selling or advertising use of personal data",
          "Full user control over account connection and deletion",
          "Clear privacy and terms pages available publicly",
        ]}
        visual={<PhoneVisual />}
      />

      <section className="bg-emerald-50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-2xl shadow-slate-200/70 sm:p-14">
          <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Start with a Secure and Transparent System
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500">
            Join users who trust Sharemitra for clear, consent-based
            verification.
          </p>
          <Link
            href="/login"
            className="mt-8 inline-flex rounded-xl bg-emerald-500 px-8 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-600"
          >
            Connect Account Now
          </Link>
          <p className="mt-5 text-xs font-medium text-slate-400">
            Verified provider • No credit card required
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-black text-emerald-500">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500 text-sm text-white">
            S
          </span>
          Sharemitra
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-bold text-slate-500 md:flex">
          <a href="#trust" className="hover:text-slate-950">
            Trust
          </a>
          <a href="#how" className="hover:text-slate-950">
            How It Works
          </a>
          <a href="#features" className="hover:text-slate-950">
            Features
          </a>
          <Link href="/privacy-policy" className="hover:text-slate-950">
            Privacy
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-xl border border-slate-200 px-4 py-2 text-sm font-extrabold text-slate-950 transition hover:bg-slate-50 sm:inline-flex"
          >
            Log In
          </Link>
          <Link
            href="/login"
            className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-emerald-600"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroMockup() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-2xl shadow-slate-200/80">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-slate-200 to-slate-100 p-6">
        <div className="mb-8 flex gap-2">
          <span className="h-3 w-3 rounded-full bg-slate-400" />
          <span className="h-3 w-3 rounded-full bg-slate-400" />
          <span className="h-3 w-3 rounded-full bg-slate-400" />
        </div>

        <div className="relative grid min-h-64 grid-cols-[110px_1fr] items-center gap-6 rounded-xl bg-slate-800 p-6 text-white">
          <div className="grid h-28 w-28 place-items-center rounded-full border-8 border-emerald-500 text-sm font-black">
            99.9%
          </div>

          <div className="space-y-4">
            <div className="h-4 rounded-full bg-slate-600" />
            <div className="h-4 w-4/5 rounded-full bg-slate-600" />
            <div className="h-4 w-3/5 rounded-full bg-slate-600" />
          </div>

          <div className="absolute bottom-[-32px] left-1/2 grid h-20 w-20 -translate-x-1/2 place-items-center rounded-full bg-white text-3xl text-emerald-500 shadow-xl">
            🔒
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-slate-500">{description}</p>
    </div>
  );
}

function SplitSection({
  eyebrow,
  title,
  description,
  points,
  visual,
  reverse = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 lg:px-8">
      <div className={reverse ? "md:order-2" : ""}>
        <p className="text-xs font-black uppercase tracking-widest text-emerald-500">
          {eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          {title}
        </h2>
        <p className="mt-5 text-sm leading-7 text-slate-500">{description}</p>

        <ul className="mt-7 space-y-4 text-sm font-medium text-slate-600">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="mt-0.5 text-emerald-500">✓</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={reverse ? "md:order-1" : ""}>{visual}</div>
    </section>
  );
}

function SecurityVisual() {
  return (
    <div className="grid min-h-80 place-items-center rounded-3xl border border-slate-200 bg-slate-50 p-10 shadow-sm">
      <div className="grid h-36 w-36 place-items-center rounded-3xl bg-white text-6xl shadow-xl shadow-slate-200">
        🔐
      </div>
    </div>
  );
}

function DocumentVisual() {
  return (
    <div className="relative grid min-h-80 place-items-center rounded-3xl border border-slate-200 bg-slate-50 p-10 shadow-sm">
      <div className="h-48 w-64 rotate-[-4deg] rounded-2xl bg-white shadow-xl shadow-slate-200" />
      <div className="absolute grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-4xl font-black text-emerald-500">
        ✓
      </div>
    </div>
  );
}

function PhoneVisual() {
  return (
    <div className="grid min-h-80 place-items-center rounded-3xl border border-slate-200 bg-slate-50 p-10 shadow-sm">
      <div className="grid h-72 w-44 place-items-center rounded-[2rem] border-[10px] border-slate-950 bg-gradient-to-br from-slate-100 to-white text-center shadow-xl">
        <div>
          <p className="mb-5 text-sm font-black text-slate-950">
            Connect Account?
          </p>
          <div className="flex justify-center gap-2">
            <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
              Deny
            </span>
            <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white">
              Allow
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[2fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2 font-black text-emerald-500">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500 text-sm text-white">
              S
            </span>
            Sharemitra
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
            Secure verification and data validation platform for modern
            compliance-focused workflows.
          </p>
          <p className="mt-5 text-sm font-bold text-slate-700">
            support@sharemitra.com
          </p>
        </div>

        <FooterGroup
          title="Platform"
          links={[
            { label: "Trust", href: "#trust" },
            { label: "How It Works", href: "#how" },
            { label: "Features", href: "#features" },
          ]}
        />

        <FooterGroup
          title="Resources"
          links={[
            { label: "Privacy Center", href: "/privacy-policy" },
            { label: "Compliance", href: "/terms-and-conditions" },
          ]}
        />

        <FooterGroup
          title="Legal"
          links={[
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Terms & Conditions", href: "/terms-and-conditions" },
          ]}
        />

        <div className="border-t border-slate-200 pt-6 text-xs text-slate-400 md:col-span-4">
          © {new Date().getFullYear()} Sharemitra. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs font-black uppercase tracking-widest text-slate-950">
        {title}
      </h4>
      <div className="mt-4 space-y-3">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="block text-sm font-medium text-slate-500 hover:text-slate-950"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}