import { site } from "@/data/site";

// TODO(client): draft policy, written from what this site actually does. Have it
// reviewed before launch (retention period, any tools added later).
export const subtitle = "What we collect when you contact us through this site or agree to texts, and what we do with it.";
export const updated = "December 2026";

export default function PrivacyContent() {
  return (
    <>
      <h2>About this policy</h2>
      <p>
        This policy explains how {site.legalName} (&ldquo;A2Z Contracting,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;)
        handles the information you share with us through this website, by phone, by text message and by email.
      </p>

      <h2>What we collect</h2>
      <p>When you use the contact form, it asks for:</p>
      <ul>
        <li>Your name and phone number</li>
        <li>Your email address, if you choose to give it</li>
        <li>The town or address of the job</li>
        <li>The services you&rsquo;re asking about and a short message</li>
        <li>Your agreement to be contacted by call, text or email</li>
      </ul>
      <p>
        If you call, text or email us, we also keep what you send: your number or address, your messages and any photos.
        Like most websites, the servers that host this site may keep short technical logs (such as IP address and browser
        type) to keep it running and secure.
      </p>

      <h2>How we use it</h2>
      <p>We use your information only to:</p>
      <ul>
        <li>Answer your questions and reply to your request</li>
        <li>Set up a walkthrough, send a quote and schedule the work</li>
        <li>Keep you updated about a job we are doing for you</li>
        <li>Keep the records a business needs to keep</li>
      </ul>
      <p>We do not sell your information.</p>

      <h2>Text messages</h2>
      <p>
        If you agree to texts, we use your number to send messages about your request or job, such as replies,
        scheduling and updates. Message frequency varies. Message and data rates may apply. Reply <strong>STOP</strong> to
        opt out at any time, or <strong>HELP</strong> for help.
      </p>
      <p>
        We do not share or sell your mobile phone number or your text-messaging consent with third parties or affiliates
        for their marketing or promotional purposes.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We share information only with the service providers that help us run this website and deliver your messages to
        us (for example, website hosting and form delivery), and only so they can do that work. We may also share it if
        the law requires us to.
      </p>

      <h2>Maps and other sites</h2>
      <p>
        Our home and contact pages show a map from Google Maps, and the site links to Google Maps, Facebook and our sister company,{" "}
        {site.sister.name}. Those sites have their own privacy policies, which apply when you use them.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your information for as long as we need it to answer you, do the work and keep our business records, then
        delete it.
      </p>

      <h2>Security</h2>
      <p>
        We take reasonable steps to protect your information. No website or messaging service is completely secure, so
        please don&rsquo;t send payment details or passwords through the form or by text.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what information we have about you, ask us to correct it, or ask us to delete it. You can stop
        texts at any time by replying <strong>STOP</strong>.
      </p>

      <h2>Children</h2>
      <p>This site is meant for adults arranging work on a home or business. We do not knowingly collect information from children.</p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy, we will update it on this page and change the date at the top.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: call or text <a href={site.phoneHref}>{site.phone}</a>, or email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. {site.legalName}, {site.address.street},{" "}
        {site.address.city}, {site.address.region} {site.address.zip}.
      </p>
    </>
  );
}
