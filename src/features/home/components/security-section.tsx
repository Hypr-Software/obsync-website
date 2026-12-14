import { EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react";

import SecurityShield from "@/components/blocks/security-shield";

const safeguards = [
  {
    icon: ShieldCheck,
    title: "Your notes stay yours",
    desc: "Your vault syncs directly between your phone and your own repository. Obsync never stores, reads, or routes your notes through any third-party cloud.",
  },
  {
    icon: KeyRound,
    title: "Bank-grade login protection",
    desc: "Your GitHub credentials are locked on your device with AES-256-GCM encryption, never written into your vault or Git config.",
  },
  {
    icon: EyeOff,
    title: "Private by default diagnostics",
    desc: "Error logs and diagnostics automatically strip out tokens, email addresses, and file paths so your personal info never leaves your phone.",
  },
  {
    icon: Lock,
    title: "Official GitHub sign-in",
    desc: "Connect securely through GitHub without ever typing your password into Obsync — signing out wipes your stored access immediately.",
  },
];

export function SecuritySection() {
  return (
    <section id="security" className="w-full bg-neutral-950 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid w-full max-w-350 items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            Secure by design.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-400 sm:text-lg">
            Your notes go straight from your phone to your own GitHub repository. No middleman
            server, no third-party cloud.
          </p>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {safeguards.map(({ icon: Icon, title, desc }) => (
              <li key={title}>
                <Icon className="h-5 w-5 text-brand-pink" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-3 text-base font-medium text-white">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
        <SecurityShield />
      </div>
    </section>
  );
}
