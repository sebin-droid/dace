export const stats = [
  { label: "Registered vendors", value: "12,480", delta: "+18%" },
  { label: "Active licenses", value: "9,736", delta: "+11%" },
  { label: "Managed markets", value: "84", delta: "+7" },
  { label: "Open issues", value: "126", delta: "-14%" }
];

export const vendorGrowth = [
  { month: "Jan", vendors: 720, licenses: 540 },
  { month: "Feb", vendors: 860, licenses: 610 },
  { month: "Mar", vendors: 980, licenses: 700 },
  { month: "Apr", vendors: 1120, licenses: 820 },
  { month: "May", vendors: 1310, licenses: 950 },
  { month: "Jun", vendors: 1490, licenses: 1040 }
];

export const demoVendors = [
  {
    id: "v1",
    name: "Asha Fresh Fruits",
    owner: "Asha Nair",
    category: "Fresh Produce",
    area: "Central Market",
    rating: 4.8,
    status: "ACTIVE",
    products: ["Banana", "Mango", "Seasonal fruit"],
    latitude: 12.9716,
    longitude: 77.5946
  },
  {
    id: "v2",
    name: "Rafiq Chaat Corner",
    owner: "Rafiq Khan",
    category: "Street Food",
    area: "Station Road",
    rating: 4.6,
    status: "PENDING",
    products: ["Chaat", "Pani puri", "Tea"],
    latitude: 12.975,
    longitude: 77.605
  },
  {
    id: "v3",
    name: "Meera Handloom Stall",
    owner: "Meera Das",
    category: "Textiles",
    area: "Weekly Bazaar",
    rating: 4.9,
    status: "ACTIVE",
    products: ["Cotton sarees", "Scarves", "Towels"],
    latitude: 12.968,
    longitude: 77.58
  }
];

export const markets = [
  { name: "Central Market", occupancy: 86, capacity: 220, utilities: 7 },
  { name: "Station Road Night Market", occupancy: 64, capacity: 140, utilities: 5 },
  { name: "Ward 12 Weekly Bazaar", occupancy: 91, capacity: 310, utilities: 8 }
];
