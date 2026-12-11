export const pharmacy = {
  name: "Your Pharmacy Name",
  shortName: "Your Shop Name",
  tagline: "Genuine Medicines & Searchable Store Catalogue, Right in Your Neighbourhood",
  heroBadge: "Your City • Searchable Medicine Catalogue & Store Info",
  description:
    "Browse our store's medicine catalogue and indicative prices online, then call or WhatsApp our counter to confirm availability before you step out.",
  seoDescription:
    "Your Pharmacy Name | Browse our searchable medicine catalogue, check store timings, and contact our qualified pharmacist on call or WhatsApp.",
  siteUrl: "https://yourpharmacyname.in",
  phoneDisplay: "+91 XXXXX XXXXX",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210",
  whatsappPrefill:
    "Hello! I checked your medicine catalogue and would like to confirm availability before visiting.",
  email: "yourname@yourpharmacy.in",
  addressLine1: "Your Shop No. & Building Name",
  addressLine2: "Your Street / Main Road, Near Your Landmark",
  cityStatePin: "Your City, Your State - 000000",
  landmark: "Near Your Local Landmark",
  openingHours: {
    days: "Monday - Saturday",
    hours: "8:30 AM - 10:00 PM",
    closedOn: "Sunday: 9:30 AM - 2:00 PM (Or Your Weekly Timing)",
  },
  owner: {
    name: "Your Name",
    role: "Proprietor & Store Lead",
    photo: "/images/pharmacist-owner.jpg",
    photoAlt: "Your photo at your pharmacy counter",
    photoBadge: "Your Photo Here",
  },
  shopPhoto: {
    src: "/images/shop-front.jpg",
    alt: "Your pharmacy storefront and medicine counter",
    badge: "Your Shop Photo",
  },
  pharmacist: {
    name: "Your Registered Pharmacist Name",
    qualification: "D.Pharma / B.Pharma",
    registrationNo: "YOUR-REG-NO-000000",
    council: "Your State Pharmacy Council",
  },
  licensing: {
    holderName: "Your Licence Holder Name",
    form20No: "YOUR-FORM-20-LICENCE-NO",
    form21No: "YOUR-FORM-21-LICENCE-NO",
    validity: "Valid Until: DD MMM YYYY",
    disclaimer:
      "Licence, pharmacist, and medicine catalogue details displayed here are supplied and maintained by the store owner.",
  },
  about: {
    heading: "A Local Medical Store Families Can Rely On",
    paragraphs: [
      "When someone in the family is unwell, you want genuine medicines, clear answers, and a familiar counter you can trust. Our store is built around honest service, proper medicine storage, and personal attention to every customer who walks in or calls.",
      "With our online catalogue, you can quickly search for medicines or everyday healthcare essentials, view store-supplied prices, and message our registered pharmacist on WhatsApp before visiting.",
    ],
    highlights: [
      "100% genuine medicines sourced from authorised stockists",
      "Searchable store catalogue with transparent MRP / store prices",
      "Call or WhatsApp first to confirm availability before visiting",
      "Personal guidance at the counter from a qualified pharmacist",
    ],
  },
  mapEmbedUrl: "https://www.google.com/maps?q=India&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Your+Pharmacy+Name",
};

export function getWhatsAppLink(customMessage?: string): string {
  const msg = customMessage ?? pharmacy.whatsappPrefill;
  return `https://wa.me/${pharmacy.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
