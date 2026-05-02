export const roles = [
  "VENDOR",
  "MARKET_ADMIN",
  "MUNICIPAL_OFFICER",
  "PUBLIC_USER"
] as const;

export const categories = [
  "Fresh Produce",
  "Street Food",
  "Textiles",
  "Flowers",
  "Handicrafts",
  "Repair Services",
  "Books",
  "Household Goods"
];

export const utilityTypes = [
  "Toilet",
  "Water",
  "Electricity",
  "Waste Disposal",
  "Parking",
  "Seating",
  "Food Court",
  "Rest Area"
];

export const navigation = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/vendors", label: "Directory" },
  { href: "/map", label: "Market Map" },
  { href: "/licenses", label: "Licenses" },
  { href: "/utilities", label: "Utilities" },
  { href: "/admin", label: "Admin" }
];
