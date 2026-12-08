/**
 * Institution-wide content. Addresses, phone numbers and emails are
 * deliberately sample values (".example" domain, placeholder numbers) because
 * ARTEFACT is a fictional institution.
 */

export const site = {
  name: "Artefact",
  tagline: "A contemporary museum of art, history and human heritage.",
  description:
    "Artefact is a contemporary cultural institution dedicated to preserving history, celebrating artistic expression and connecting people with stories from every period and culture.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://artefact.example",
  founded: 1928,
  copyrightYear: 2026,
};

export const mainNav = [
  { label: "Discover", href: "/discover" },
  { label: "Exhibitions", href: "/exhibitions" },
  { label: "Collections", href: "/collections" },
  { label: "Stories", href: "/stories" },
  { label: "About", href: "/about" },
] as const;

export const openingHours = [
  { days: "Tuesday – Thursday", hours: "10:00 – 18:00" },
  { days: "Friday", hours: "10:00 – 21:00", note: "Late opening" },
  { days: "Saturday – Sunday", hours: "09:30 – 18:00" },
  { days: "Monday", hours: "Closed", note: "Except bank holidays" },
];

export const admission = [
  {
    label: "Permanent collection",
    price: "Free",
    detail: "No booking required. Timed entry may apply at weekends.",
  },
  {
    label: "Special exhibitions",
    price: "£14 – £18",
    detail: "Concessions from £9. Under 16s and Members go free.",
  },
  {
    label: "Membership",
    price: "From £75 / year",
    detail: "Unlimited exhibition entry, previews and the Members' Room.",
  },
];

/** Clearly identified sample contact details. */
export const contact = {
  addressLines: ["Artefact", "1 Museum Quarter", "Sample City, SC1 0AA"],
  email: "visit@artefact.example",
  press: "press@artefact.example",
  phone: "+00 (0)00 0000 0000",
  isSample: true,
};

export const directions = [
  {
    mode: "Underground",
    detail: "Museum Quarter station (Circle and Heritage lines), 4 minutes' walk via Archive Lane.",
  },
  {
    mode: "Bus",
    detail: "Routes 12, 38 and 205 stop outside the main entrance on Museum Quarter.",
  },
  {
    mode: "Cycle",
    detail: "Covered bicycle parking for 120 bikes at the Garden Entrance. Cargo bikes welcome.",
  },
  {
    mode: "Car",
    detail: "There is no public parking on site. Four accessible bays can be booked in advance.",
  },
];

export const accessibility = [
  {
    title: "Step-free access",
    text: "All public spaces are step-free via the Garden Entrance. Lifts serve every level.",
  },
  {
    title: "Wheelchairs & seating",
    text: "Wheelchairs, walking-stick stools and mobility scooters can be borrowed free of charge.",
  },
  {
    title: "Sensory resources",
    text: "Quiet hours every Sunday 09:30 – 11:00, sensory maps and ear defenders at the Information Desk.",
  },
  {
    title: "Visual & hearing access",
    text: "Large-print guides, audio description, BSL-interpreted tours monthly and hearing loops at all desks.",
  },
];

export const visitorGuidelines = [
  "Bags larger than cabin size must be left in the free cloakroom.",
  "Photography without flash is welcome in the permanent collection.",
  "Please do not touch objects unless a label invites you to.",
  "Food and drink are welcome in the Courtyard Café and Garden only.",
  "Children under 12 should be accompanied by an adult.",
];

export const faqs = [
  {
    q: "Do I need to book in advance?",
    a: "Entry to the permanent collection is free and does not require booking on weekdays. We recommend booking a free timed slot for weekends and school holidays. Special exhibitions are ticketed and can be booked in advance or on the day, subject to availability.",
  },
  {
    q: "How long should I allow for a visit?",
    a: "Most visitors spend two to three hours exploring the permanent collection and one special exhibition. Each exhibition page lists a suggested duration.",
  },
  {
    q: "Is there a cloakroom?",
    a: "Yes. A free cloakroom is located beside the Garden Entrance. Large luggage, suitcases and items larger than airline cabin size cannot be accepted.",
  },
  {
    q: "Can I take photographs?",
    a: "Non-flash photography for personal use is welcome in the permanent collection. Some loans in special exhibitions cannot be photographed; these are marked with a symbol on their labels.",
  },
  {
    q: "Is Artefact suitable for children?",
    a: "Absolutely. Free family trails are available at the Information Desk, and our Discovery Studio runs drop-in activities every weekend and school holiday.",
  },
  {
    q: "Where can I eat?",
    a: "The Courtyard Café on the ground floor serves seasonal lunches, pastries and coffee. On Friday late openings the Terrace Bar is open until 20:30.",
  },
];

export const leadership = [
  {
    name: "Professor Ines Valdés-Moreau",
    role: "Director",
    note: "Formerly director of a national archaeology museum; author of The Afterlives of Objects.",
  },
  {
    name: "Dr Amara Okafor",
    role: "Curator of Ancient Civilisations",
    note: "Archaeologist and curator of Beyond the Ancient World.",
  },
  {
    name: "Kofi Asante",
    role: "Head of Provenance Research",
    note: "Leads our research into acquisition histories and restitution dialogue.",
  },
  {
    name: "Elena Ruiz",
    role: "Head of Conservation",
    note: "Oversees the conservation studios and preventive care programme.",
  },
  {
    name: "Julien Marchetti",
    role: "Senior Curator, Modern Art",
    note: "Specialist in nineteenth-century French painting and sculpture.",
  },
  {
    name: "Nadia Mensah",
    role: "Curator of Contemporary Programmes",
    note: "Commissions new work that responds to the collection.",
  },
];

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
];
