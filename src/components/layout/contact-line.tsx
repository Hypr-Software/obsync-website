import { hasValue, site } from "@/lib/site";

export function ContactLine() {
  if (!hasValue(site.contactEmail)) {
    return <p>Questions? Open an issue on the project&apos;s GitHub repository.</p>;
  }
  return (
    <p>
      Questions? Contact us at{" "}
      <a className="text-white underline underline-offset-4" href={`mailto:${site.contactEmail}`}>
        {site.contactEmail}
      </a>
      .
    </p>
  );
}
