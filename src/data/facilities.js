import computerScienceLabImage from "../assets/images/computer-science-lab.webp";
import scienceLabPracticalImage from "../assets/images/science-lab-practical.webp";
import scienceLabChemistryImage from "../assets/images/science-lab-chemistry.webp";

export const facilitiesData = [
  {
    id: "science-labs",
    title: "Physics, Chemistry & Biology Laboratories",
    category: "Academic",
    images: [scienceLabPracticalImage, scienceLabChemistryImage],
    description: "Fully equipped with modern apparatus, specimen collections, safety equipment, and individual test stations enabling hands-on practical inquiry."
  },
  {
    id: "computer-lab",
    title: "Cyber & Computer Science Lab",
    category: "Technology",
    image: computerScienceLabImage,
    description: "High-speed networked computing systems running modern programming environments, web fundamentals, and digital literacy tools."
  },
  {
    id: "library",
    title: "Central Reading Library & Resource Center",
    category: "Learning",
    image: "https://plus.unsplash.com/premium_photo-1677567996070-68fa4181775a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "An extensive archive of state board textbooks, reference encyclopedias, national journals, fiction, and calm study workstations."
  },
  {
    id: "sports-court",
    title: "Basketball, Badminton & Throwball Courts",
    category: "Athletics",
    image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Dedicated open-air sports courts for team coaching, annual athletic tournaments, inter-school tournaments, and morning drills."
  },
  {
    id: "smart-classrooms",
    title: "Well-Ventilated Classrooms",
    category: "Campus",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800",
    description: "Spacious, natural-lit lecture rooms designed for optimal student-faculty engagement, clear board visibility, and acoustic comfort."
  },
  {
    id: "auditorium",
    title: "Institutional Assembly & Seminar Hall",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
    description: "The venue for annual Diamond Jubilee functions, science symposiums, debate contests, parent meetings, and guest lectures."
  }
];
