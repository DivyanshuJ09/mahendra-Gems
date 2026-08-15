export const BUSINESS = {
  name: "Mahendra Gems & Jewellers",
  tagline: "Jewellery that becomes part of your story.",
  address:
    "35H5+63R, Telipara Road, Bharti Nagar, Telipara, Chhattisgarh 495001, India",
  addressShort: "Telipara Road, Bharti Nagar, Telipara, Chhattisgarh 495001",
  phoneDisplay: "097550 99000",
  phoneHref: "tel:+919755099000",
  whatsappNumber: "919755099000",
  hours: "10:30 AM – 8:30 PM",
  services: ["In-store shopping", "In-store pickup", "Delivery"],
  mapsQuery:
    "Mahendra+Gems+%26+Jewellers,+Telipara+Road,+Bharti+Nagar,+Telipara,+Chhattisgarh+495001",
} as const;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${BUSINESS.mapsQuery}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${BUSINESS.mapsQuery}&output=embed`;

export function whatsappUrl(
  message = "Hello Mahendra Gems & Jewellers, I would like to enquire about your jewellery collection.",
) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
