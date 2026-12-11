import { footer } from "@/data/content";
import { services } from "@/data/services";
import { sections, site } from "@/data/site";
import CurrentLink from "@/components/ui/CurrentLink";
import styles from "./SiteFooter.module.css";

/** On the home page the index jumps in place; elsewhere it leads back home. */
export default function SiteFooter({ home = true }: { home?: boolean }) {
  const anchor = (id: string) => (home ? `#${id}` : `/#${id}`);
  return (
    <div id="contact" className={styles.stage}>
      <footer data-site-footer className={styles.footer}>
        <div className={styles.head}>
          <p className={styles.eyebrow}>{site.legalName} / {site.address.city}, Ohio</p>
          <a className={styles.email} href={site.phoneHref}>{site.phone}</a>
        </div>

        <div className={styles.contactGrid}>
          <nav aria-label="Sections">
            <p className={styles.label}>Index</p>
            <ol className={styles.list}>
              {sections.map((section, i) => (
                <li key={section.id}>
                  <a href={anchor(section.id)}><span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>{section.label}</a>
                </li>
              ))}
            </ol>
          </nav>
          <section aria-label="Services">
            <p className={styles.label}>Services</p>
            <ul className={styles.list}>
              {services.map((service) => <li key={service.slug}>{service.title}</li>)}
            </ul>
          </section>
          <section aria-label="Contact" className={styles.socials}>
            <p className={styles.label}>Contact</p>
            <a className={styles.motionLink} href={site.phoneHref}><span aria-hidden>↗</span><span>Call</span></a>
            <a className={styles.motionLink} href={site.smsHref}><span aria-hidden>↗</span><span>Text</span></a>
            <a className={styles.motionLink} href={`mailto:${site.email}`}><span aria-hidden>↗</span><span>Email</span></a>
            <a className={styles.motionLink} href={site.social.facebook} target="_blank" rel="noopener"><span aria-hidden>↗</span><span>Facebook</span></a>
            <a className={styles.motionLink} href={site.sister.href} target="_blank" rel="noopener"><span aria-hidden>↗</span><span>{site.sister.name}</span></a>
          </section>
        </div>

        <div className={styles.wordmark} aria-hidden><span>A2Z Contracting<span className={styles.period}>.</span></span></div>

        <div className={styles.legal}>
          <p className={styles.copy}>
            <span>{footer.copyright[0]}</span>
            <span>{footer.copyright[1]}</span>
          </p>
          <nav className={styles.policyLinks} aria-label="Policies">
            <CurrentLink href={site.links.privacy}>Privacy</CurrentLink>
            <CurrentLink href={site.links.terms}>Terms</CurrentLink>
            <span>{footer.credit}</span>
          </nav>
          <a href="#top" aria-label={footer.backToTop}>↑</a>
        </div>
      </footer>
    </div>
  );
}
