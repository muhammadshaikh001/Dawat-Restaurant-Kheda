// ==========================================================================
// EDITABLE BUSINESS CONFIG — Dawat Restaurant
// Update phone numbers, address, hours, and links here — used across the site.
// Fields marked (placeholder) are not verified from Google Business Profile
// and should be confirmed/edited by the business owner before going live.
// ==========================================================================

export const business = {
  name: "Dawat Restaurant",
  nameLocal: "દાવત રેસ્ટોરન્ટ",
  tagline: "Outdoor BBQ, Seafood & Tandoori Dining",
  category: "Indian · Non-Vegetarian Restaurant",
  phoneDisplay: "083208 12121",
  phoneHref: "tel:+918320812121",
  whatsappHref: "https://wa.me/918320812121",
  address: "nearby Coca-Cola, opp. Sumar Logistics, Kajipura, Gujarat 387120",
  plusCode: "QJHR+8V Kajipura, Gujarat",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dawat+Restaurant+Kajipura+Gujarat",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=QJHR%2B8V+Kajipura,+Gujarat&output=embed", // placeholder embed — replace with exact pinned location
  hours: "Open daily · Closes 1:00 AM",
  hoursNote:
    "Hours may vary on festival days such as Raksha Bandhan — please call ahead to confirm. (placeholder note, verify seasonal hours)",
  priceRange: "₹400–1,200 per person",
  rating: 4.3,
  reviewCount: 3556,
  services: ["Dine-in", "Drive-through", "Delivery"],
  description:
    "Down-to-earth choice with outdoor seating preparing local specialties including seafood & BBQ meats.",
};

export const menuHighlights = [
  {
    name: "Dawat BBQ Platter",
    description:
      "Our signature mixed grill — a shareable spread of tandoori and BBQ meats, fired fresh to order.",
    image: "/images/bbq-platter.jpg",
    tag: "Signature",
  },
  {
    name: "Crispy Crackle Fish",
    description:
      "A guest favourite — golden, crispy fried fish finished with our house spice blend.",
    image: "/images/fish-tikka.jpg",
    tag: "Most Loved",
  },
  {
    name: "Tandoori Fish Tikka",
    description:
      "Smoky, char-grilled fish tikka marinated in traditional tandoori spices.",
    image: "/images/fish-tikka.jpg",
    tag: "Seafood",
  },
  {
    name: "Chicken Biryani",
    description:
      "Slow-cooked, fragrant biryani served rich, spiced, and generous — a table favourite.",
    image: "/images/biryani.jpg",
    tag: "Popular",
  },
];

export const whyChooseUs = [
  {
    title: "Open-Air Comfort",
    description:
      "Relaxed outdoor seating with full on-site parking — reviewers regularly mention the easy parking and pleasant atmosphere.",
    icon: "TreePine",
  },
  {
    title: "Seafood & BBQ Specialists",
    description:
      "Known for crispy fried fish and smoky tandoori grills — a menu built around our specialties, not a bit of everything.",
    icon: "Flame",
  },
  {
    title: "However You Like It",
    description:
      "Dine-in for the full outdoor experience, drive-through for a quick pick-up, or delivery straight to your door.",
    icon: "Truck",
  },
  {
    title: "Open Late",
    description:
      "Doors stay open until 1:00 AM most nights, so a late tandoori craving is never a problem.",
    icon: "Clock",
  },
];

export const galleryImages = [
  { src: "/images/hero.jpg", alt: "Outdoor seating area at Dawat Restaurant with string lights", tall: true },
  { src: "/images/bbq-platter.jpg", alt: "Tandoori BBQ platter at Dawat Restaurant Kajipura" },
  { src: "/images/gallery-outdoor.jpg", alt: "Evening outdoor dining setup at Dawat Restaurant" },
  { src: "/images/fish-tikka.jpg", alt: "Crispy fish and fish tikka dish at Dawat Restaurant" },
  { src: "/images/gallery-interior.jpg", alt: "Warm dining interior at Dawat Restaurant" },
  { src: "/images/biryani.jpg", alt: "Chicken biryani served at Dawat Restaurant" },
  { src: "/images/gallery-drinks.jpg", alt: "Fresh mocktails served at Dawat Restaurant" },
  { src: "/images/chef-grill.jpg", alt: "Chef grilling tandoori skewers at Dawat Restaurant" },
];

// Sample/paraphrased representations of public review themes.
// These are editable placeholders reflecting common feedback patterns —
// NOT verbatim quotes — replace with real testimonials/screenshots as desired.
export const reviewHighlights = [
  {
    quote:
      "“Food quality & taste is yummy. Service was good and the atmosphere is very nice.”",
    author: "Google Reviewer",
  },
  {
    quote:
      "“Full parking space, good environment, staff and service were great.”",
    author: "Google Reviewer",
  },
  {
    quote:
      "“Non-veg is very good here and the crispy fish is the finest dish — must try.”",
    author: "Google Reviewer",
  },
  {
    quote:
      "“Best outdoor dining experience in Kajipura. The tandoori BBQ platter is absolutely delicious — perfect for a family outing.”",
    author: "Google Reviewer",
  },
  {
    quote:
      "“Loved the open-air seating and the vibe at night. Biryani was perfectly cooked and the portions are very generous.”",
    author: "Google Reviewer",
  },
  {
    quote:
      "“Amazing late-night spot! We visited after 11 PM and the food was still fresh and hot. The staff was very friendly and welcoming.”",
    author: "Google Reviewer",
  },
];

export const faqs = [
  {
    question: "What are your opening hours?",
    answer:
      "We're open daily until 1:00 AM. Hours may shift on festival days such as Raksha Bandhan, so it's best to call ahead and confirm. (placeholder — please verify final hours)",
  },
  {
    question: "Do you have outdoor seating and parking?",
    answer:
      "Yes — our outdoor seating area is one of our most-loved features, and we have full on-site parking available for guests.",
  },
  {
    question: "What's the average cost for two people?",
    answer:
      "Most guests spend around ₹400–1,200 per person depending on what's ordered. (editable — confirm current pricing)",
  },
  {
    question: "Do you offer delivery or drive-through?",
    answer:
      "Yes, we offer dine-in, drive-through and delivery. Give us a call to place your order or ask about delivery to your area.",
  },
  {
    question: "Where exactly are you located?",
    answer:
      "We're located near the Coca-Cola landmark, opposite Sumar Logistics, Kajipura, Gujarat 387120. Tap the directions button below for turn-by-turn navigation.",
  },
];
