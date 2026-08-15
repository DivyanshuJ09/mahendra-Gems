import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { collections } from "@/data/collections";
import storeInterior from "@/assets/store-interior.jpg";
import galleryDetail from "@/assets/gallery-detail.jpg";
import heroImg from "@/assets/hero-jewellery.jpg";
import aboutImg from "@/assets/about-craft.jpg";

const byCol = (slug: string) => collections.find((c) => c.slug === slug)!;

const IMAGES = [
  { src: byCol("necklaces").image, alt: "Layered gold necklaces on a display bust" },
  { src: galleryDetail, alt: "Close-up of a gold filigree pendant" },
  { src: byCol("earrings").image, alt: "Gold jhumka earrings on cream marble" },
  { src: storeInterior, alt: "Interior of the Mahendra Gems & Jewellers showroom" },
  { src: byCol("bangles").image, alt: "Stack of gold bangles on silk" },
  { src: heroImg, alt: "Bridal gold necklace and earring set on velvet" },
  { src: byCol("rings").image, alt: "Gold and diamond rings on dark stone" },
  { src: aboutImg, alt: "Jeweller polishing a gold necklace" },
  {
    src: byCol("traditional-jewellery").image,
    alt: "Traditional temple style gold jewellery",
  },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section className="py-20 lg:py-28">
      <div className="container-lux">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Gallery</span>
          <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
            A Closer Look at Our Jewellery
          </h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
            Details, finishes and displays from our jewellery shop in Telipara.
          </p>
        </Reveal>

        <div className="mt-14 columns-2 gap-4 lg:columns-3 [&>*]:mb-4">
          {IMAGES.map((img, i) => (
            <Reveal key={i} delay={(i % 3) * 70}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="zoom-frame group block w-full overflow-hidden bg-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label={`Open image: ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover transition-opacity duration-500 group-hover:opacity-90"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Jewellery image"
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 [animation:lux-fade_0.3s_ease-out] backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close image"
            className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-sm border border-white/20 text-ink-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <X className="size-5" />
          </button>
          <img
            src={IMAGES[active]?.src}
            alt={IMAGES[active]?.alt ?? ""}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-full object-contain shadow-[var(--shadow-lift)] [animation:lux-fade_0.4s_ease-out]"
          />
        </div>
      )}
    </section>
  );
}
