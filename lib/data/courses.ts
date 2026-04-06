export interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  format: string;
  location: string;
  level: string;
  priceDisplay: string;
  pricePostfix: string;
  category: string;
  features: string[];
  instructor: {
    name: string;
    image: string;
    role: string;
    phone: string;
    whatsapp: string;
    email: string;
  };
  learningOutcomes: string;
  syllabus: string;
}

export const allCourses: Course[] = [
  {
    id: "luxury-real-estate-mastery",
    title: "Luxury Real Estate Mastery",
    description: "Learn the exact negotiation frameworks, marketing strategies, and client-handling techniques used by top-producing brokers to close high-ticket properties in prime markets.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    duration: "8 Weeks",
    format: "In-person Classroom",
    location: "Gurugram Campus",
    level: "Advanced",
    priceDisplay: "₹1,49,999",
    pricePostfix: "incl. taxes",
    category: "Sales & Negotiation",
    features: [
      "Access to ultra-HNI networking events",
      "Live negotiation role-playing",
      "Exclusive prime property site visits",
    ],
    instructor: {
      name: "Vikram Anand",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
      role: "Luxury Portfolio Director",
      phone: "+91 98765 43210",
      whatsapp: "+91 98765 43210",
      email: "admissions@vilasta.com"
    },
    learningOutcomes: "Welcome to the Luxury Real Estate Mastery program, where ambition meets world-class execution. Designed strictly for driven professionals, this immersion course decodes the psychology of high-net-worth individuals. You will master the intricate dance of high-stakes negotiation, exclusive listing presentations, and offline marketing tactics that separate the top 1% of brokers from the rest.",
    syllabus: "Week 1-2: The Psychology of the Ultra-Wealthy Buyer. Week 3-4: Securing Exclusive Listings in Prime PIN Codes. Week 5-6: High-Stakes Negotiation & Objection Handling. Week 7-8: Closing Mechanisms and Post-Sale Referral Generation."
  },
  {
    id: "real-estate-fundamentals",
    title: "Real Estate Brokerage Fundamentals",
    description: "A comprehensive deep dive into the real estate business. Master property law, RERA guidelines, contracts, and lead generation to build unshakeable trust with clients.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    duration: "4 Weeks",
    format: "In-person Classroom",
    location: "Gurugram Campus",
    level: "Beginner to Intermediate",
    priceDisplay: "₹49,999",
    pricePostfix: "incl. taxes",
    category: "Foundation & Law",
    features: [
      "Step-by-step lead generation blueprint",
      "RERA compliance & contract drafting",
      "Guaranteed internship placement assistance",
    ],
    instructor: {
      name: "Adv. Priya Menon",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
      role: "Real Estate Legal Consultant",
      phone: "+91 98765 00000",
      whatsapp: "+91 98765 00000",
      email: "admissions@vilasta.com"
    },
    learningOutcomes: "Real Estate Brokerage Fundamentals is your essential launchpad into the property sector. We dismantle the complexity of real estate transactions into clear, actionable steps. You'll emerge with a robust understanding of RERA compliance, foolproof lead generation strategies, and the confidence to guide your first clients safely through complex property acquisitions.",
    syllabus: "Week 1: Introduction to Indian Real Estate Markets. Week 2: Lead Generation & CRM Management. Week 3: Property Law, RERA, and Compliance. Week 4: Contract Drafting & Final Assessments."
  }
];

export function getCourseById(id: string) {
  return allCourses.find((course) => course.id === id);
}
