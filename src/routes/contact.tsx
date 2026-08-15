import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

const title = "Contact & Store Location | Mahendra Gems & Jewellers, Telipara";
const description =
  "Visit Mahendra Gems & Jewellers at Telipara Road, Bharti Nagar, Telipara, Chhattisgarh. Call 097550 99000 or message us on WhatsApp. Open daily 10:30 AM – 8:30 PM.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Come See Us in Telipara"
        intro="We are open daily from 10:30 AM to 8:30 PM. Call, message on WhatsApp, or drop by the showroom."
      />
      <ContactSection />
    </>
  );
}
