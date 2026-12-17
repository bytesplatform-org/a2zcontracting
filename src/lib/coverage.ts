/**
 * Build-time coverage check: every service must appear in every list that
 * names them (cards, estimate form, FAQ, JSON-LD, footer all read services.ts),
 * and "homes" and "businesses" must both be named in the hero, services,
 * story (philosophy) and meta copy. page.tsx imports this module, so a gap
 * fails `next build` during prerender.
 */
import { faq, hero, philosophy, servicesCopy } from "@/data/content";
import { services, serviceTitles } from "@/data/services";
import { estimateServiceOptions } from "@/lib/estimateOptions";
import { homeDescription } from "@/data/meta";

function fail(message: string): never {
  throw new Error(`coverage: ${message}`);
}

if (services.length !== 12) fail(`expected 12 services, found ${services.length}`);

for (const title of serviceTitles) {
  if (!estimateServiceOptions.includes(title)) fail(`"${title}" is missing from the estimate form options`);
}

const whatWeDo = faq.items[0]?.a.toLowerCase() ?? "";
for (const title of serviceTitles) {
  if (!whatWeDo.includes(title.toLowerCase())) fail(`"${title}" is missing from the FAQ "what do you do" answer`);
}

const mustName = (where: string, text: string) => {
  const t = text.toLowerCase();
  if (!t.includes("home")) fail(`${where} must name homes`);
  if (!t.includes("business")) fail(`${where} must name businesses`);
};
mustName("hero", hero.descriptor);
mustName("services", `${servicesCopy.intro} ${services.map((s) => s.audience).join(" ")}`);
mustName("story", philosophy.pillars.map((p) => p.text).join(" "));
mustName("meta description", homeDescription);

export const coverageChecked = true;
