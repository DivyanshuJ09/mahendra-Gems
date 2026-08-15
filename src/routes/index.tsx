import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { AboutSection } from "@/components/sections/AboutSection";
import { CollectionsGrid } from "@/components/sections/CollectionsGrid";
import { Featured } from "@/components/sections/Featured";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Gallery } from "@/components/sections/Gallery";
import { Experience } from "@/components/sections/Experience";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { ContactSection } from "@/components/sections/ContactSection";
import { BUSINESS } from "@/lib/business";

const title = "Mahendra Gems & Jewellers | Jewellery Store in Telipara, Chhattisgarh";
const description =
  "Visit Mahendra Gems & Jewellers in Telipara, Chhattisgarh to explore elegant jewellery collections with in-store shopping, pickup and delivery options.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "JewelryStore",
          name: BUSINESS.name,
          telephone: "+91 97550 99000",
          openingHours: "Mo-Su 10:30-20:30",
          address: {
            "@type": "PostalAddress",
            streetAddress: "35H5+63R, Telipara Road, Bharti Nagar",
            addressLocality: "Telipara",
            addressRegion: "Chhattisgarh",
            postalCode: "495001",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <AboutSection />
      <CollectionsGrid />
      <Featured />
      <WhyChooseUs />
      <Gallery />
      <Experience />
      <EnquiryBand />
      <ContactSection />
    </>
  );
}
