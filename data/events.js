// Static fallback data for the Events page.
// Used whenever the API fails, times out, or returns nothing.
// Keep the SAME field names the backend will send, so the switch is painless.
//
// Fields
//   id        unique string
//   featured  true -> shown in the big "ticket" section (only one)
//   category  filter tab name (filters are built from these automatically)
//   title, description, location
//   date      "YYYY-MM-DD" or null  (null -> "Date to be announced")
//   time      free text or null     (null -> "Timing to be announced")
//   icon      "health" | "awareness" | "community"
//   image     absolute URL or /images/... path
//   status    optional override; otherwise auto: Upcoming / Coming Soon / Completed
//
// NOTE: dates below are DUMMY. Replace with real ones.

export const EVENTS = [
  {
    id: "medical-outreach-camp-2026",
    featured: true,
    category: "Medical Outreach Camp",
    title: "Medical Outreach Camp",
    description:
      "Bringing healthcare closer to the community through health awareness, medical outreach and accessible care initiatives.",
    date: "2026-10-10",
    time: "9:00 AM – 3:00 PM",
    location: "Narsinghpur / Gadarwara",
    icon: "health",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "free-health-checkup-camp",
    featured: false,
    category: "Health Camp",
    title: "Free Health Check-up Camp",
    description:
      "A community health initiative focused on preventive check-ups and early identification of health concerns.",
    date: "2026-12-14",
    time: "9:00 AM – 2:00 PM",
    location: "Golden Heart Hospital, Jabalpur",
    icon: "health",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "heart-health-awareness",
    featured: false,
    category: "Awareness Program",
    title: "Heart Health Awareness",
    description:
      "Learn about heart health, preventive care, healthy habits and timely medical consultation.",
    date: "2027-01-18",
    time: "11:00 AM – 1:00 PM",
    location: "Golden Heart Hospital, Jabalpur",
    icon: "awareness",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "community-wellness-program",
    featured: false,
    category: "Community Initiative",
    title: "Community Wellness Program",
    description:
      "Encouraging health awareness and helping people make informed decisions about their well-being.",
    date: null,
    time: null,
    location: "Jabalpur, Madhya Pradesh",
    icon: "community",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "world-heart-day-walk",
    featured: false,
    category: "Awareness Program",
    title: "World Heart Day Awareness Walk",
    description:
      "A community walk spreading the message of heart health and everyday prevention.",
    date: "2026-09-29",
    time: "7:00 AM – 9:00 AM",
    location: "Jabalpur, Madhya Pradesh",
    icon: "awareness",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80",
  },
];