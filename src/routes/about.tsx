import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Experience } from "@/components/sections/Experience";
import { EnquiryBand } from "@/components/sections/EnquiryBand";

const title = "About Us | Mahendra Gems & Jewellers, Telipara";
const description =
  "Learn about Mahendra Gems & Jewellers, a jewellery store in Telipara, Chhattisgarh offering elegant designs, quality craftsmanship and personalized service.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A Jewellery Store Built on Trust"
        intro="Mahendra Gems & Jewellers serves customers across Telipara and Chhattisgarh with a carefully chosen jewellery collection and attentive, unhurried service."
      />
      <AboutSection />
      <WhyChooseUs />
      <Experience />
      <EnquiryBand />
    </>
  );
}
