import gold from "@/assets/col-gold.jpg";
import bridal from "@/assets/col-bridal.jpg";
import diamond from "@/assets/col-diamond.jpg";
import rings from "@/assets/col-rings.jpg";
import necklaces from "@/assets/col-necklaces.jpg";
import earrings from "@/assets/col-earrings.jpg";
import bangles from "@/assets/col-bangles.jpg";
import traditional from "@/assets/col-traditional.jpg";

export type Collection = {
  slug: string;
  name: string;
  image: string;
  alt: string;
  short: string;
  description: string;
};

export const collections: Collection[] = [
  {
    slug: "gold-jewellery",
    name: "Gold Jewellery",
    image: gold,
    alt: "Gold chain necklace displayed on ivory silk",
    short: "Classic gold pieces for everyday elegance and special occasions.",
    description:
      "Chains, pendants, mangalsutras and everyday gold pieces finished with a warm lustre. Visit our Telipara showroom to see the designs in person and find the weight and style that suits you.",
  },
  {
    slug: "bridal-jewellery",
    name: "Bridal Jewellery",
    image: bridal,
    alt: "Indian bride wearing a gold bridal jewellery set",
    short: "Complete bridal sets for the most important day.",
    description:
      "Bridal sets, chokers, maang tikka and matching earrings designed for wedding celebrations. Our team can help you put together a complete look for the ceremony and related functions.",
  },
  {
    slug: "diamond-jewellery",
    name: "Diamond Jewellery",
    image: diamond,
    alt: "Diamond solitaire pendant on cream satin",
    short: "Refined diamond pieces with a contemporary finish.",
    description:
      "Solitaire pendants, studs and delicate diamond designs made for daily wear and gifting. Enquire with us for available designs and options.",
  },
  {
    slug: "rings",
    name: "Rings",
    image: rings,
    alt: "Assortment of gold and diamond rings on dark stone",
    short: "Engagement, casual and statement rings.",
    description:
      "A selection of rings ranging from simple gold bands to stone-set designs. Try them on in store to find a comfortable fit and finish.",
  },
  {
    slug: "necklaces",
    name: "Necklaces",
    image: necklaces,
    alt: "Layered gold necklaces on an ivory display bust",
    short: "Layered chains, chokers and statement necklaces.",
    description:
      "From fine chains to heavier statement necklaces, our necklace range covers modern minimal styles and traditional silhouettes.",
  },
  {
    slug: "earrings",
    name: "Earrings",
    image: earrings,
    alt: "Pair of ornate gold jhumka earrings on cream marble",
    short: "Studs, jhumkas and drops in classic Indian styling.",
    description:
      "Jhumkas, studs, hoops and drops crafted with detailed finishing. A versatile range for festive occasions and everyday wear.",
  },
  {
    slug: "bangles",
    name: "Bangles",
    image: bangles,
    alt: "Stack of intricate gold bangles on beige silk",
    short: "Traditional bangles and modern bracelets.",
    description:
      "Intricately worked bangles and smooth kadas in a variety of widths and patterns. Visit the store to check sizing and pairing options.",
  },
  {
    slug: "traditional-jewellery",
    name: "Traditional Jewellery",
    image: traditional,
    alt: "Traditional temple style Indian gold jewellery set",
    short: "Heritage-inspired designs and temple motifs.",
    description:
      "Temple-style motifs and heritage designs that carry classic Indian craftsmanship. Ideal for festivals, family functions and gifting.",
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}
