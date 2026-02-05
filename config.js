// ============================================
// MICHAEL LAW MD AESTHETIC PLASTIC SURGERY - PREVIEW SITE
// ============================================
// Customized for Dr. Michael Law | Raleigh, NC
// ============================================

const SITE_CONFIG = {
  practiceName: "Michael Law MD Aesthetic Plastic Surgery",
  doctorName: "Dr. Michael Law",
  doctorCredentials: "MD",
  doctorTitle: "Board-Certified Plastic Surgeon | 10 Years Training",
  tagline: "Beverly Hills Expertise, Raleigh Excellence",

  phone: "(919) 256-0900",
  phoneClean: "9192560900",
  email: "info@michaellawmd.com",

  address: {
    street: "10941 Raven Ridge Road, Suite 101",
    city: "Raleigh",
    state: "NC",
    zip: "27614",
    full: "10941 Raven Ridge Road, Suite 101, Raleigh, NC 27614"
  },

  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3230!2d-78.6!3d35.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDU0JzAwLjAiTiA3OMKwMzYnMDAuMCJX!5e0!3m2!1sen!2sus!4v1234567890",

  hours: {
    weekdays: "Monday - Friday: 9:00 AM - 5:00 PM",
    saturday: "Saturday: By Appointment",
    sunday: "Sunday: Closed"
  },

  social: {
    facebook: "https://facebook.com/michaellawmd",
    instagram: "https://instagram.com/michaellawmd",
    youtube: "",
    tiktok: "",
    realself: ""
  },

  seo: {
    primaryCity: "Raleigh",
    primaryState: "NC",
    serviceArea: "Raleigh, Durham, Chapel Hill, Cary, Wake Forest, Apex, Research Triangle",
    homeMetaDescription: "Dr. Michael Law - Raleigh's premier plastic surgeon with 10 years of formal training. Former Beverly Hills practice. Voted Best Plastic Surgeon by WRAL since 2017. Only dual-accredited OR in NC.",
    businessType: "PlasticSurgery"
  },

  about: {
    shortBio: "Dr. Michael Law brings Beverly Hills expertise to Raleigh with an extraordinary 10 years of formal surgical training - twice that of most plastic surgeons. After a successful practice in Beverly Hills, he returned to his hometown to offer exceptional aesthetic results to discerning patients seeking privacy, safety, and natural-looking outcomes.",
    credentials: [
      "Board Certified by the American Board of Plastic Surgery since 2002",
      "10 Years Post-Medical School Training (2x industry standard)",
      "WRAL 'Best Plastic Surgeon in Raleigh' - Every Year Since 2017",
      "Only Facility in NC with Dual Joint Commission + AAAASF Accreditation",
      "Former Beverly Hills Plastic Surgery Practice"
    ],
    education: [
      "UNC Chapel Hill - Bachelor of Science (Phi Beta Kappa)",
      "Emory University - Medical Degree (Magna Cum Laude, 2nd in class)",
      "UCLA - General Surgery Residency",
      "USC - Plastic Surgery Residency (#1 Ranked Program in US)",
      "USC - Plastic Surgery Fellowship"
    ]
  },

  services: {
    breast: {
      enabled: true,
      procedures: {
        augmentation: true,
        lift: true,
        reduction: true,
        revision: false,
        implantRemoval: true,
        maleBreastReduction: true
      }
    },
    body: {
      enabled: true,
      procedures: {
        tummyTuck: true,
        liposuction: true,
        mommyMakeover: true,
        bodyLift: true,
        armLift: true,
        thighLift: false,
        buttockAugmentation: false
      }
    },
    face: {
      enabled: true,
      procedures: {
        facelift: true,
        neckLift: true,
        eyelidSurgery: true,
        browLift: true,
        rhinoplasty: false,
        chinAugmentation: false,
        earSurgery: true
      }
    },
    nonSurgical: {
      enabled: true,
      procedures: {
        botox: true,
        fillers: true,
        laserTreatments: true,
        skincare: true
      }
    }
  },

  testimonials: [
    {
      name: "Catherine M.",
      procedure: "Facelift",
      rating: 5,
      text: "Dr. Law's Beverly Hills background shows in his results. I look refreshed and natural - exactly what I wanted. His 10 years of training gave me complete confidence.",
      location: "Raleigh, NC"
    },
    {
      name: "Michael T.",
      procedure: "Gynecomastia",
      rating: 5,
      text: "I researched gynecomastia specialists across the country. Dr. Law's expertise and the privacy of his facility made it an easy choice. Results are perfect.",
      location: "Durham, NC"
    },
    {
      name: "Elizabeth R.",
      procedure: "Mommy Makeover",
      rating: 5,
      text: "The level of care at Dr. Law's practice is unmatched. From the private entrance to the board-certified anesthesiologist, everything was first-class.",
      location: "Chapel Hill, NC"
    }
  ],

  showGallery: true,
  galleryDisclaimer: "Individual results may vary. Photos are of actual patients who have given consent for their use.",

  financing: {
    enabled: true,
    providers: ["CareCredit", "Prosper Healthcare Lending"],
    text: "We offer financing options for qualified patients. Schedule a private consultation to discuss your goals."
  },

  colors: {
    primary: "#1a365d",      // Classic navy
    secondary: "#c9a959",    // Elegant gold
    accent: "#2d5a7b",       // Refined blue
    text: "#333333",
    lightBg: "#fafafa",
    white: "#ffffff"
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITE_CONFIG;
}
