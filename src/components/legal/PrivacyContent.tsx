import { site } from "@/data/site";

// TODO(client): placeholder policy. Have it reviewed (and completed) before launch.
export const subtitle = "What we collect through this site, and what we do with it.";

export default function PrivacyContent() {
  return (
    <>
      <p>
        This page explains how {site.legalName} (&ldquo;A2Z Contracting,&rdquo; &ldquo;we&rdquo;) handles
        information you send us through this website.
      </p>

      <h2>What We Collect</h2>
      <p>When you request an estimate, the form asks for:</p>
      <ul>
        <li>Your name and phone number</li>
        <li>Your email address, if you choose to give it</li>
        <li>The town or address of the job</li>
        <li>The services you&rsquo;re interested in and a short description of the project</li>
      </ul>

      <h2>How We Use It</h2>
      <p>
        We use it to contact you about your project: to answer questions, set up a walkthrough and send a quote. We
        don&rsquo;t sell it.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: call or text <a href={site.phoneHref}>{site.phone}</a>, or email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. {site.legalName}, {site.address.street},{" "}
        {site.address.city}, {site.address.region} {site.address.zip}.
      </p>
    </>
  );
}
