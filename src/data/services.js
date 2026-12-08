export const groups = [
  {
    label: "IT Support",
    items: [
      {
        name: "IT Quick Fix",
        desc: "One problem, fixed: slow PC, printer, email, an app that won't open. Remote or in person in OKC.",
        price: "$69",
        unit: "flat",
        book: "IT Quick Fix — $69",
      },
      {
        name: "Computer Setup & Optimize",
        desc: "New computer or device set up the way you want it — files moved, accounts sorted, and nothing extra installed.",
        price: "$129",
        unit: "one-time",
        book: "Computer Setup & Optimize — $129",
      },
      {
        name: "Home Network Tune-Up",
        desc: "Wi-Fi dead spots, router setup, and a home network that stops dropping out.",
        price: "$109",
        unit: "one-time",
        book: "Home Network Tune-Up — $109",
      },
      {
        name: "Security Hardening",
        desc: "Malware cleanup, password manager, updates, and a backup check — the settings that actually stop the common attacks.",
        price: "$199",
        unit: "one-time",
        book: "Security Hardening — $199",
      },
      {
        name: "Remote Tech Support",
        desc: "Same fixes, done over screen share. No drive, no appointment, no waiting for a window.",
        price: "$59",
        unit: "remote session",
        book: "Remote Tech Support — $59",
      },
    ],
  },
  {
    label: "Web & AI",
    items: [
      {
        name: "Website for Your Business",
        desc: "A clean, mobile-friendly website for a business that doesn't have one yet.",
        price: "From $199",
        unit: "one-time",
        book: "Website for Your Business — from $199",
      },
      {
        name: "AI Chatbot for Your Business",
        desc: "An AI assistant that answers routine questions and captures leads. A 30-day free pilot before you commit.",
        price: "From $599",
        unit: "per month",
        book: "AI Chatbot for Your Business — from $599/mo",
      },
    ],
  },
  {
    label: "Media",
    items: [
      {
        name: "Realtor Walkthrough Video",
        desc: "Your listing photos turned into a room-by-room walkthrough. 3-pack $349.",
        price: "$129",
        unit: "per video",
        book: "Realtor Walkthrough Video — $129",
      },
    ],
  },
  {
    label: "Coaching",
    items: [
      {
        name: "AI Coaching for Professionals",
        desc: "One-on-one coaching on the AI tools your work actually needs.",
        price: "$199",
        unit: "per engagement",
        book: "AI Coaching for Professionals — $199",
      },
    ],
  },
];

export const serviceOptions = groups
  .flatMap((group) => group.items.map((item) => item.book))
  .concat(["Something else"]);
