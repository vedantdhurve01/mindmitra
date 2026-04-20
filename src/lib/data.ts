export const listeners = [
  {
    id: "l1",
    name: "Anonymous Male Listener",
    gender: "male",
    avatar: "👨",
    specialties: ["Career Stress", "Relationships", "General Anxiety"],
    description: "A calm, empathetic listener ready to hear you out without any judgment.",
    rating: 4.9,
    reviews: 124,
  },
  {
    id: "l2",
    name: "Anonymous Female Listener",
    gender: "female",
    avatar: "👩",
    specialties: ["Loneliness", "Life Transitions", "Burnout"],
    description: "A warm and understanding presence. Feel safe sharing whatever is on your mind.",
    rating: 5.0,
    reviews: 210,
  },
];

export const pricingPlans = [
  {
    id: "trial",
    name: "Free Trial",
    price: 0,
    duration: 5, // minutes
    features: ["5 minutes of talk time", "Instant connection", "100% Anonymous", "Text Chat"],
    popular: false,
  },
  {
    id: "standard",
    name: "Standard",
    price: 299,
    duration: 30, // minutes
    features: ["30 minutes session", "Audio Call or WhatsApp", "Priority connection", "No Judgment Guarantee"],
    popular: true,
  },
  {
    id: "deep",
    name: "Deep Talk",
    price: 499,
    duration: 60, // minutes
    features: ["60 minutes deep session", "Audio Call or WhatsApp", "Dedicated listener", "Priority support"],
    popular: false,
  },
];

export const reviews = [
  {
    id: "r1",
    name: "Anonymous User",
    text: "I was having a terrible day at work and just needed someone to vent to. The listener was so patient. I felt instantly lighter.",
    rating: 5,
  },
  {
    id: "r2",
    name: "Anonymous User",
    text: "It's exactly what it says. No judgment. I talked about things I couldn't even tell my best friend.",
    rating: 5,
  },
  {
    id: "r3",
    name: "Anonymous User",
    text: "Very affordable and the female listener was incredibly sweet and understanding. Highly recommend if you feel lonely.",
    rating: 5,
  },
];
