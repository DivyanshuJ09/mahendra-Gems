import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Gallery } from "@/components/sections/Gallery";
import { EnquiryBand } from "@/components/sections/EnquiryBand";

const title = "Gallery | Mahendra Gems & Jewellers, Telipara";
const description =
  "A gallery of jewellery close-ups, necklaces, rings, earrings, bangles and store photos from Mahendra Gems & Jewellers in Telipara, Chhattisgarh.";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Our Jewellery in Detail"
        intro="Close-ups of designs and glimpses of our showroom in Telipara."
      />
      <Gallery />
      <EnquiryBand />
    </>
  );
}
