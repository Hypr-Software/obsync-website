import { ContactLine } from "@/components/layout/contact-line";
import { LegalPage, type LegalSection } from "@/components/layout/legal-page";
import { buildMetadata } from "@/lib/metadata";
import { hasValue, site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Terms of service",
  description: `The terms that apply when you use the ${site.name} website and app.`,
  path: "/terms",
});

const operator = hasValue(site.legalOwner) ? site.legalOwner : `the ${site.name} developers`;

const sections: readonly LegalSection[] = [
  {
    title: "1. Agreement",
    body: (
      <p>
        By using the {site.name} website or the {site.name} Android app (the &quot;Service&quot;),
        operated by {operator}, you agree to these terms. If you don&apos;t agree, please don&apos;t
        use the Service.
      </p>
    ),
  },
  {
    title: "2. What Obsync does",
    body: (
      <p>
        {site.name} syncs a folder on your Android device (such as an Obsidian vault) with a Git
        repository you choose on GitHub. {site.name} isn&apos;t affiliated with or endorsed by
        Obsidian or GitHub.
      </p>
    ),
  },
  {
    title: "3. Your account and content",
    body: (
      <>
        <p>
          You sign in with your own GitHub account or personal access token and stay responsible for
          it and for complying with GitHub&apos;s terms.
        </p>
        <p>
          Your notes stay yours. They&apos;re transferred directly between your device and your
          repository, and we don&apos;t claim any rights to them.
        </p>
      </>
    ),
  },
  {
    title: "4. Purchases and licence",
    body: (
      <>
        <p>
          The Google Play version is a one-time purchase handled by Google Play, and refunds follow
          Google Play&apos;s policies. Buying it gives you a personal licence to use that version on
          your devices.
        </p>
        <p>
          The source code is distributed under the open-source licence in the repository, which
          governs your use of that code.
        </p>
      </>
    ),
  },
  {
    title: "5. Acceptable use",
    body: (
      <p>
        Don&apos;t use the Service to break the law, infringe others&apos; rights, or interfere with
        the Service or GitHub&apos;s infrastructure.
      </p>
    ),
  },
  {
    title: "6. No warranty",
    body: (
      <p>
        The Service is provided &quot;as is&quot; without warranties of any kind. Sync software
        handles your data, so keep backups. Your Git history on GitHub is one, but we can&apos;t
        guarantee the Service will be error-free or uninterrupted.
      </p>
    ),
  },
  {
    title: "7. Limitation of liability",
    body: (
      <p>
        To the extent permitted by law, {operator} won&apos;t be liable for indirect or
        consequential damages, or for loss of data, arising from your use of the Service. Our total
        liability is limited to the amount you paid for the app.
      </p>
    ),
  },
  {
    title: "8. Changes",
    body: (
      <p>
        We may update these terms. When we do, we&apos;ll change the date at the top of this page.
        Continuing to use the Service after a change means you accept the new terms.
      </p>
    ),
  },
  { title: "9. Contact", body: <ContactLine /> },
];

export default function TermsPage() {
  return <LegalPage title="Terms of service" sections={sections} />;
}
