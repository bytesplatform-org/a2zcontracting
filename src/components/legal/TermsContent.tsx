import { site } from "@/data/site";

// TODO(client): draft terms, written from what this site actually does. Have them
// reviewed before launch.
export const subtitle = "The terms for using this website and for the text messages we send.";
export const updated = "December 2026";

export default function TermsContent() {
  return (
    <>
      <h2>What these terms cover</h2>
      <p>
        These terms apply to this website and to the text messages {site.legalName} (&ldquo;A2Z Contracting,&rdquo;
        &ldquo;we,&rdquo; &ldquo;us&rdquo;) sends. By using the site, or by agreeing to receive texts, you agree to them.
      </p>

      <h2>Messaging consent</h2>
      <p>
        When you tick the box on our contact form, or text us first, you agree that we may call, text or email you about
        your request. Agreeing to texts is not a condition of hiring us. You can call us instead.
      </p>

      <h2>Message types and frequency</h2>
      <p>
        Our texts are about your request or job: replies to your questions, walkthrough and scheduling details, and
        updates on the work. Message frequency varies with your project.
      </p>

      <h2>Data rates and charges</h2>
      <p>Message and data rates may apply, depending on your mobile plan. We do not charge for our texts.</p>

      <h2>Opting out and getting help</h2>
      <p>
        Reply <strong>STOP</strong> to any message to stop texts. We will confirm, and then send no more texts unless you
        opt in again. Reply <strong>HELP</strong> for help, or call <a href={site.phoneHref}>{site.phone}</a>.
      </p>

      <h2>Privacy</h2>
      <p>
        How we handle your information, including your phone number, is explained in our{" "}
        <a href={site.links.privacy}>Privacy Policy</a>. We do not share or sell your mobile number or texting consent
        for anyone else&rsquo;s marketing.
      </p>

      <h2>Message delivery</h2>
      <p>
        Carriers are not liable for delayed or undelivered messages. If something is urgent, please call us.
      </p>

      <h2>Your obligations</h2>
      <p>
        Please give us accurate contact details, use a phone number that is yours, and tell us if it changes. Don&rsquo;t
        use the form to send anything unlawful or harmful.
      </p>

      <h2>Compliance with laws</h2>
      <p>We aim to follow the laws and carrier rules that apply to business calls and text messages.</p>

      <h2>Using this website</h2>
      <p>
        The information on this site describes our work in general terms. It is not a quote or an offer. Every job is
        quoted in writing after we walk it. The photos on this site show our own work and may not be reused without
        permission.
      </p>

      <h2>Changes to these terms</h2>
      <p>If we change these terms, we will update this page and change the date at the top.</p>

      <h2>Contact</h2>
      <p>
        Call or text <a href={site.phoneHref}>{site.phone}</a>, or email <a href={`mailto:${site.email}`}>{site.email}</a>.{" "}
        {site.legalName}, {site.address.street}, {site.address.city}, {site.address.region} {site.address.zip}.
      </p>
    </>
  );
}
