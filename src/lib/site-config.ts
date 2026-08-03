export const siteConfig = {
  name: "Peter O.U Real Estate",
  shortName: "Peter O.U",
  tagline: "Curating Architectural Excellence in Lagos & Owerri",
  description:
    "Peter O.U Real Estate curates verified luxury homes, land, apartments, and commercial properties across Lekki, Ikoyi, Victoria Island, Ajah, Chevron, Epe and Owerri, Nigeria.",
  url: "https://www.peterourealestate.com",
  ogImage: "/og-image.jpg",
  phone: "+234 706 089 9522",
  phoneHref: "tel:+2347060899522",
  whatsappNumber: "2347060899522",
  whatsappHref: "https://wa.me/2347060899522",
  email: "peteruzo97@gmail.com",
  emailHref: "mailto:peteruzo97@gmail.com",
  addresses: [
    {
      label: "Lagos Office",
      line: "Lekki Phase 1, Lagos, Nigeria",
    },
    {
      label: "Owerri Office",
      line: "New Owerri, Owerri Municipal, Imo State",
    },
  ],
  workingHours: [
    { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM" },
    { day: "Saturday", hours: "9:00 AM – 4:00 PM" },
    { day: "Sunday", hours: "By appointment only" },
  ],
  social: {
    facebook: "https://facebook.com/peterourealestate",
    instagram: "https://instagram.com/peterourealestate",
    twitter: "https://twitter.com/peterourealestate",
    linkedin: "https://linkedin.com/company/peterourealestate",
  },
  nav: [
    { label: "Home", href: "#hero" },
    { label: "Properties", href: "#properties" },
    { label: "Locations", href: "#locations" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
