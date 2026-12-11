import { site } from "@/data/site";

// TODO(client): placeholder terms. Have them reviewed (and completed) before launch.
export const subtitle = "The terms for using this website.";

export default function TermsContent() {
  return (
    <>
      <p>
        This website is run by {site.legalName}. By using it you agree to these terms.
      </p>

      <h2>About This Site</h2>
      <p>
        The information here describes the work we do in general terms. It isn&rsquo;t a quote or an offer. Every
        project is quoted in writing after we walk it.
      </p>

      <h2>Photos</h2>
      <p>The photos on this site show our own work and may not be reused without permission.</p>

      <h2>Contact</h2>
      <p>
        Call or text <a href={site.phoneHref}>{site.phone}</a>, or email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </>
  );
}
