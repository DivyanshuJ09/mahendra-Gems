import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { CollectionsGrid } from "@/components/sections/CollectionsGrid";
import { EnquiryBand } from "@/components/sections/EnquiryBand";

const title = "Jewellery Collections | Mahendra Gems & Jewellers, Telipara";
const description =
  "Browse gold, bridal, diamond and traditional jewellery collections at Mahendra Gems & Jewellers, a jewellery shop in Telipara, Chhattisgarh.";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/collections" },
    ],
    links: [{ rel: "canonical", href: "/collections" }],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Jewellery for Every Occasion"
        intro="From everyday gold to complete bridal sets, explore the categories available at our Telipara showroom."
      />
      <CollectionsGrid
        heading="Browse by Category"
        intro="Select a category to see what it includes, then enquire on WhatsApp or visit us in store."
      />
      <EnquiryBand />
    </>
  );
}
