import { siteConfig } from "@/data/site";
import { FaqAccordion } from "@/components/sections/faq-accordion";

export function FAQ() {
  return <FaqAccordion title="Straight answers before you schedule" items={siteConfig.faq} />;
}
