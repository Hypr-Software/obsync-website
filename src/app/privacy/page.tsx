import { ContactLine } from "@/components/layout/contact-line";
import { LegalPage, type LegalSection } from "@/components/layout/legal-page";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Privacy policy",
  description: `How ${site.name} handles your data. Your notes never touch our servers.`,
  path: "/privacy",
});

const sections: readonly LegalSection[] = [
  {
    title: "The short version",
    body: (
      <p>
        Your notes go straight from your phone to your own GitHub repository. We never receive,
        store, or read them.
      </p>
    ),
  },
  {
    title: "Data that stays on your device",
    body: (
      <>
        <p>
          Your vault, sync history and preferences are stored locally on your device. Your GitHub
          token is encrypted with the Android Keystore (AES-256-GCM) and never leaves your device
          except to authenticate with GitHub.
        </p>
        <p>App backups are disabled, so this data isn&apos;t copied to cloud backups.</p>
      </>
    ),
  },
  {
    title: "GitHub",
    body: (
      <p>
        {site.name} connects directly to GitHub to clone, pull and push your repository. That data
        is handled under GitHub&apos;s own privacy policy.
      </p>
    ),
  },
  {
    title: "Sign-in and diagnostics",
    body: (
      <>
        <p>
          Obsync uses Firebase Authentication for GitHub sign-in and Firebase App Check (Play
          Integrity) to protect that sign-in. The OAuth exchange goes through a server function so
          that the app&apos;s secret is never shipped in the app.
        </p>
        <p>
          It also sends diagnostic telemetry (errors and sync events) to Better Stack so we can fix
          bugs. Before upload, telemetry is scrubbed of GitHub tokens, authorization headers,
          credentials in URLs, email addresses and storage paths. It never includes note content.
        </p>
      </>
    ),
  },
  {
    title: "Accessibility service",
    body: (
      <p>
        {site.name} uses Android&apos;s Accessibility Service only to detect when Obsidian is opened
        or closed, when you go home, and when the screen turns off or on, so it knows when to sync,
        and to show the sync status overlay. It doesn&apos;t read, collect or transmit what&apos;s
        on your screen.
      </p>
    ),
  },
  {
    title: "This website",
    body: (
      <p>
        This website doesn&apos;t use advertising or tracking cookies and doesn&apos;t sell personal
        data. Our hosting provider may keep standard server logs, such as IP addresses, for
        security.
      </p>
    ),
  },
  {
    title: "Your rights",
    body: (
      <p>
        You can delete all local data by uninstalling the app, and revoke {site.name}&apos;s access
        from your GitHub settings at any time. Depending on where you live, you may have the right
        to access or delete data we hold about you. Contact us to make a request.
      </p>
    ),
  },
  { title: "Contact", body: <ContactLine /> },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" sections={sections} />;
}
