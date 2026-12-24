export const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  {
    label: "Academics",
    path: "/academics",
    dropdown: [
      { label: "Academic Overview", path: "/academics" },
      { label: "Nursery", path: "/nursery" },
      { label: "Primary School", path: "/primary" },
      { label: "High School", path: "/high-school" },
      { label: "Pre-University College", path: "/pre-university" }
    ]
  },
  {
    label: "Admissions",
    path: "/admissions",
    dropdown: [
      { label: "Admission Information", path: "/admissions" },
      { label: "Eligibility", path: "/eligibility" },
      { label: "Fees Structure", path: "/fees-structure" }
    ]
  },
  {
    label: "Achievements",
    path: "/achievements/academic",
    dropdown: [
      { label: "Academic Achievements", path: "/achievements/academic" },
      { label: "Cultural Achievements", path: "/achievements/cultural" },
      { label: "Sports Achievements", path: "/achievements/sports" }
    ]
  },
  { label: "Gallery", path: "/gallery" },
  {
    label: "News & Events",
    path: "/news",
    dropdown: [
      { label: "News", path: "/news" },
      { label: "Events", path: "/events" },
      { label: "Announcements", path: "/announcements" },
      { label: "Calendar", path: "/calendar" }
    ]
  },
  { label: "Staff", path: "/staff" },
  { label: "Contact", path: "/contact" }
];
