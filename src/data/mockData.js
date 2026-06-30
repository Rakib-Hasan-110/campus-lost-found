// Sample/demo data only. Once the platform is live, this is replaced by real reports.

export const stats = [
  { value: "1200+", label: "Items reported" },
  { value: "850+", label: "Items returned" },
  { value: "95%", label: "Success rate" },
];

export const floatingCards = [
  {
    id: "fc1",
    status: "LOST",
    title: "Black Backpack",
    location: "Library, 2nd Floor",
    date: "Jun 24, 2026",
  },
  {
    id: "fc2",
    status: "FOUND",
    title: "Student ID Card",
    location: "Cafeteria",
    date: "Jun 25, 2026",
  },
  {
    id: "fc3",
    status: "RETURNED",
    title: "Mobile Phone",
    location: "Auditorium",
    date: "Recovered in 4 hrs",
  },
];

export const trendingSearches = ["ID Card", "Laptop", "Water Bottle", "Mobile Phone"];

export const processSteps = [
  {
    id: 1,
    title: "Report it",
    description:
      "Pick Lost or Found, add a name, description, location, date and an optional photo. Takes under a minute.",
  },
  {
    id: 2,
    title: "Browse & search",
    description:
      "Everyone can filter by Lost/Found, search by keyword, and sort by newest — no page reloads, instant results.",
  },
  {
    id: 3,
    title: "Connect & recover",
    description:
      "Reach the submitter directly by email, agree to meet at a public campus spot, and mark the item resolved.",
  },
];

export const latestReports = [
  {
    id: "r1",
    title: "Blue Water Bottle",
    location: "Library, 2nd Floor",
    date: "Jun 24, 2026",
    emoji: "🧴",
    status: "LOST",
  },
  {
    id: "r2",
    title: "USB Drive (8GB)",
    location: "Student Center",
    date: "Jun 23, 2026",
    emoji: "💾",
    status: "FOUND",
  },
  {
    id: "r3",
    title: "Student ID Card",
    location: "Cafeteria",
    date: "Jun 25, 2026",
    emoji: "🪪",
    status: "FOUND",
  },
  {
    id: "r4",
    title: "Black Backpack",
    location: "Library, 2nd Floor",
    date: "Jun 24, 2026",
    emoji: "🎒",
    status: "LOST",
  },
];

// Illustrative sample distribution for demo purposes only.
export const dropZones = [
  { zone: "Library", percent: 32 },
  { zone: "Cafeteria", percent: 22 },
  { zone: "Auditorium", percent: 16 },
  { zone: "Student Center", percent: 14 },
  { zone: "Sports Complex", percent: 9 },
  { zone: "Parking Area", percent: 7 },
];

export const safetyRules = [
  {
    title: "Meet in public, on campus",
    description: "Choose a busy, well-lit campus spot — the library lobby, cafeteria, or admin desk.",
  },
  {
    title: "Verify before you hand it over",
    description: "Ask the claimant to describe details not shown in the post before returning an item.",
  },
  {
    title: "Never share sensitive info",
    description: "Keep passwords, PINs, and account credentials out of any message or listing.",
  },
  {
    title: "Report anything suspicious",
    description: "If a meet-up feels off, cancel it and let campus security know right away.",
  },
];

export const faqs = [
  {
    question: "How do I report a lost item?",
    answer:
      "Click \"Report Lost Item\", add a nickname, a short description, where you last saw it, the date, and an optional photo. It's posted to the board instantly — no account needed.",
  },
  {
    question: "How can I claim an item?",
    answer:
      "Find your item on the board, open the report, and message the submitter through the contact email listed. Agree on a public campus spot to meet and verify ownership.",
  },
  {
    question: "Is the platform free?",
    answer:
      "Yes. Campus Lost & Found is a free service built for Northern University Bangladesh students, faculty, and staff.",
  },
  {
    question: "How long are reports stored?",
    answer:
      "Reports stay on the board for 90 days or until marked resolved, whichever comes first. You can mark your own report as returned at any time.",
  },
];
