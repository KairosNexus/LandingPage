export const hiringCapacities = [
  { hours: 40, label: "40 hrs/mo", name: "A focused start", description: "Support for a defined set of priorities." },
  { hours: 80, label: "80 hrs/mo", name: "Room to do more", description: "More time for your growing workload." },
  { hours: 160, label: "160 hrs/mo", name: "Full-time support", description: "Dedicated capacity for your next stage." },
] as const;

// Approved monthly talent rates supplied by Kairos. Keep partner pricing derived.
export const talentRates = [
  { role: "Virtual Assistant", description: "Keep the day-to-day moving.", prices: [250, 400, 650] },
  { role: "Sales Setter", description: "Make space for more conversations.", prices: [275, 450, 700] },
  { role: "Marketing Specialist", description: "Bring your next campaign to life.", prices: [300, 500, 800] },
  { role: "Technical Project Coordinator", description: "Keep people, priorities, and delivery aligned.", prices: [350, 575, 900] },
  { role: "Jr. Software Engineer", description: "Build momentum on your product.", prices: [400, 650, 1000] },
  { role: "Mid Software Engineer", description: "Move your product roadmap forward.", prices: [500, 850, 1300] },
  { role: "Senior Software Engineer", description: "Bring experience to complex builds.", prices: [700, 1150, 1800] },
] as const;

export const formatTalentPrice = (price: number) => new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
}).format(price);

export const partnerTalentPrice = (price: number, discountPercent: number) =>
  Math.round(price * (100 - discountPercent)) / 100;
