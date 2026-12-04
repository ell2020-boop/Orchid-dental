export type TreatmentCategory =
  | 'Cosmetic'
  | 'Orthodontics'
  | 'General & Family'
  | 'Implants & Surgery';

export interface Treatment {
  id: string;
  index: string;
  title: string;
  category: TreatmentCategory;
  startingPrice: string;
  duration: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export interface Clinician {
  id: string;
  name: string;
  credentials: string;
  role: string;
  branch: string;
  experience: string;
  education: string;
  bio: string;
  image: string;
  focusAreas: string[];
}

export interface SmileCase {
  id: string;
  index: string;
  title: string;
  treatment: string;
  duration: string;
  clinician: string;
  beforeNote: string;
  outcomeNote: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  treatment: string;
  branch: string;
  beforeChange: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BranchLocation {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  cityStateZip: string;
  phone: string;
  email: string;
  weekdayHours: string;
  saturdayHours: string;
  parkingNote: string;
}

export const CLINIC_IMAGES = {
  heroStudio: '/src/assets/images/hero_orchid_african_1796391810235.jpg',
  cosmeticSmile: '/src/assets/images/cosmetic_smile_african_1796391809855.jpg',
  treatmentSuite: '/src/assets/images/clinic_treatment_suite_1796383589122.jpg',
  drAmaraOsei: '/src/assets/images/doctor_amara_osei_1796391811109.jpg',
  drTundeAdebayo: '/src/assets/images/doctor_julian_mercer_1796383589802.jpg',
  drPriyaSubramanian: '/src/assets/images/doctor_priya_subramanian_1796383588327.jpg',
} as const;

export const TRUST_METRICS = [
  { value: '14 Years', label: 'Clinical Heritage in Lagos' },
  { value: '6,200+', label: 'Patients Treated Since 2012' },
  { value: '100% Written', label: 'Upfront Treatment Estimates' },
  { value: '2 Studios', label: 'Victoria Island & Lekki' },
] as const;

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  'Cosmetic',
  'Orthodontics',
  'General & Family',
  'Implants & Surgery',
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'porcelain-veneers',
    index: '01',
    title: 'Porcelain Veneers & Smile Design',
    category: 'Cosmetic',
    startingPrice: '₦280,000 / tooth',
    duration: '2 Visits · 10 Days',
    summary:
      'Ultra-thin lithium disilicate ceramics sculpted to match natural enamel translucency without aggressive tooth reduction.',
    highlights: [
      '3D digital smile preview before any tooth preparation',
      'Custom shade matching in natural daylight',
      'Stain-resistant glazed ceramic finish',
    ],
    featured: true,
  },
  {
    id: 'laser-whitening',
    index: '02',
    title: 'In-Studio Enamel Whitening',
    category: 'Cosmetic',
    startingPrice: '₦120,000',
    duration: '60 Minutes',
    summary:
      'Desensitizing mineral-buffered whitening gel activated in a single calm session for up to six shades of natural brightness.',
    highlights: [
      'Potassium nitrate barrier protects sensitive enamel',
      'Take-home custom touch-up trays included',
    ],
  },
  {
    id: 'composite-bonding',
    index: '03',
    title: 'Edge & Gap Composite Bonding',
    category: 'Cosmetic',
    startingPrice: '₦85,000 / tooth',
    duration: '45–75 Minutes',
    summary:
      'Micro-layered composite resin artistry to repair chipped edges, uneven symmetry, or small diastema spaces in one visit.',
    highlights: [
      'Zero drilling on healthy enamel in most cases',
      'Immediate same-day polish and bite check',
    ],
  },
  {
    id: 'clear-aligners',
    index: '04',
    title: 'Invisible Clear Aligners',
    category: 'Orthodontics',
    startingPrice: '₦1,450,000',
    duration: '5–11 Months',
    summary:
      'Discreet removable aligners engineered from 3D intraoral optical scans—zero putty impressions and fewer in-clinic checks.',
    highlights: [
      'Digital movement simulation shown at consultation',
      'Includes two sets of post-treatment retainers',
      'Flexible milestone payment plans over 6–12 months',
    ],
    featured: true,
  },
  {
    id: 'ceramic-braces',
    index: '05',
    title: 'Low-Profile Ceramic Braces',
    category: 'Orthodontics',
    startingPrice: '₦950,000',
    duration: '12–18 Months',
    summary:
      'Tooth-colored self-ligating brackets suited for complex crowding, deep overbites, and precise root torque control.',
    highlights: [
      'Smooth rounded brackets minimize cheek irritation',
      'Dedicated orthodontist oversight every 6 weeks',
    ],
  },
  {
    id: 'retainers-bite',
    index: '06',
    title: 'Custom Retainers & Nightguards',
    category: 'Orthodontics',
    startingPrice: '₦95,000',
    duration: '20-Min Scan',
    summary:
      '3D-printed dual-laminate retainers and slim occlusal nightguards calibrated to protect enamel from clenching and shifting.',
    highlights: [
      'Archived digital scan enables instant replacements',
      'BPA-free medical-grade polymer',
    ],
  },
  {
    id: 'comprehensive-exam',
    index: '07',
    title: 'Comprehensive Exam & Gentle Hygiene',
    category: 'General & Family',
    startingPrice: '₦45,000',
    duration: '60 Minutes',
    summary:
      'Unhurried full-mouth wellness visit combining low-dose digital X-rays, ultrasonic warm-water scaling, and gum health mapping.',
    highlights: [
      'Warm-water piezo cleaning for sensitive gums',
      'Screen-shared photo walkthrough with your dentist',
      'Transparent written care plan before leaving',
    ],
    featured: true,
  },
  {
    id: 'tooth-colored-fillings',
    index: '08',
    title: 'Biocompatible Ceramic Fillings',
    category: 'General & Family',
    startingPrice: '₦55,000',
    duration: '40 Minutes',
    summary:
      'Mercury-free nano-hybrid restorations bonded seamlessly to restore strength after decay or replace aging silver fillings.',
    highlights: [
      'Gentle topical + buffered local comfort protocol',
      'Natural cusp anatomy and shade matching',
    ],
  },
  {
    id: 'gentle-root-canal',
    index: '09',
    title: 'Microscopic Root Canal & Emergency Care',
    category: 'General & Family',
    startingPrice: '₦160,000',
    duration: '75 Minutes',
    summary:
      'Same-day relief for sudden toothache, cracked crowns, or deep nerve inflammation using calm rotary endodontics.',
    highlights: [
      'Dedicated daily urgent-care appointment slots',
      'CBCT 3D root imaging for complete accuracy',
    ],
  },
  {
    id: 'dental-implants',
    index: '10',
    title: 'Single & Full-Arch Dental Implants',
    category: 'Implants & Surgery',
    startingPrice: '₦850,000',
    duration: '3–4 Months Total',
    summary:
      'Guided titanium and zirconia implants placed via 3D surgical templates for lifelong stability, bite strength, and natural aesthetics.',
    highlights: [
      '3D CBCT bone density mapping included in consult',
      'Computer-guided keyhole placement for faster recovery',
      'Custom-milled porcelain implant crown',
    ],
    featured: true,
  },
  {
    id: 'wisdom-extractions',
    index: '11',
    title: 'Atraumatic Wisdom Tooth Removal',
    category: 'Implants & Surgery',
    startingPrice: '₦80,000',
    duration: '45–60 Minutes',
    summary:
      'Calm, precise removal of impacted or painful third molars with optional oral sedation and platelet-rich healing support.',
    highlights: [
      'Post-op nurse check-in call within 24 hours',
      'Clear recovery kit and itemized instructions',
    ],
  },
  {
    id: 'crowns-rehab',
    index: '12',
    title: 'All-Ceramic Crowns & Full Rehabilitation',
    category: 'Implants & Surgery',
    startingPrice: '₦240,000',
    duration: '2 Visits',
    summary:
      'High-strength zirconia and E.max crowns engineered to rebuild worn, fractured, or heavily restored teeth harmoniously.',
    highlights: [
      'Metal-free margins that never show dark gum lines',
      '5-year restorative craft warranty with regular hygiene',
    ],
  },
];

export const CLINICIANS: Clinician[] = [
  {
    id: 'dr-amara-osei',
    name: 'Dr. Amara Osei, BDS',
    credentials: 'CMUL Lagos · FWACS Restorative Fellow',
    role: 'Founder & Lead Restorative Dentist',
    branch: 'Victoria Island & Lekki',
    experience: '14 Years Clinical Practice',
    education: 'BDS, College of Medicine, University of Lagos',
    bio: 'Dr. Osei founded Orchid Dental Care to replace rushed dental appointments with unhurried, plain-language conversations and conservative restorative precision.',
    image: CLINIC_IMAGES.drAmaraOsei,
    focusAreas: ['Guided Dental Implants', 'Full-Mouth Rehabilitation', 'Ceramic Crowns'],
  },
  {
    id: 'dr-tunde-adebayo',
    name: 'Dr. Tunde Adebayo, BDS',
    credentials: 'University of Ibadan · Cosmetic Specialist',
    role: 'Cosmetic & Aesthetic Specialist',
    branch: 'Victoria Island Studio',
    experience: '10 Years Clinical Practice',
    education: 'BDS, University of Ibadan',
    bio: 'Known for restrained, natural-looking veneers and freehand composite artistry, Dr. Adebayo designs smiles that preserve tooth structure and facial harmony.',
    image: CLINIC_IMAGES.drTundeAdebayo,
    focusAreas: ['Porcelain Veneers', 'Composite Bonding', 'Enamel Whitening'],
  },
  {
    id: 'dr-priya-subramanian',
    name: 'Dr. Priya Subramanian, BDS, MSc',
    credentials: 'Kings College London · MDCN Registered',
    role: 'Lead Orthodontist',
    branch: 'Lekki Phase 1 Studio',
    experience: '9 Years Clinical Practice',
    education: 'MSc Orthodontics, Kings College London',
    bio: 'Dr. Subramanian specializes in digital clear aligner biomechanics and airway-conscious bite alignment for both adult professionals and growing teens.',
    image: CLINIC_IMAGES.drPriyaSubramanian,
    focusAreas: ['Clear Aligners', 'Ceramic Braces', 'TMJ Bite Balance'],
  },
];

export const SMILE_CASES: SmileCase[] = [
  {
    id: 'case-01',
    index: 'Case 01',
    title: 'Worn Incisal Edges & Shade Restoration',
    treatment: '4 Minimal-Prep Porcelain Veneers + Whitening',
    duration: '12 Days · 2 Visits',
    clinician: 'Dr. Tunde Adebayo, BDS',
    beforeNote: 'Asymmetric lateral incisors with enamel micro-fractures and deep intrinsic staining.',
    outcomeNote: 'Restored balanced incisal curve at natural enamel translucency with zero post-op sensitivity.',
  },
  {
    id: 'case-02',
    index: 'Case 02',
    title: 'Lower Crowding & Deep Overbite Correction',
    treatment: 'Invisible Clear Aligners + Micro-Contouring',
    duration: '7 Months · 16 Trays',
    clinician: 'Dr. Priya Subramanian, BDS, MSc',
    beforeNote: 'Moderate lower anterior crowding causing uneven wear and gum recession risk on canine.',
    outcomeNote: 'Expanded arch symmetry by 3.2 mm and leveled bite plane without extractions or fixed brackets.',
  },
  {
    id: 'case-03',
    index: 'Case 03',
    title: 'Missing Premolar Replacement',
    treatment: 'Guided Titanium Implant + Custom Zirconia Crown',
    duration: '14 Weeks Total',
    clinician: 'Dr. Amara Osei, BDS',
    beforeNote: 'Long-standing fractured premolar extracted cleanly with socket preservation graft.',
    outcomeNote: 'Single keyhole implant placement integrated cleanly with lifelike emergence profile matching adjacent teeth.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patientName: 'Chidinma Nwosu',
    treatment: 'Invisible Clear Aligners',
    branch: 'Lekki Phase 1 Studio',
    beforeChange: 'Avoided orthodontic care for 8 years due to bracket anxiety',
    quote:
      'Seeing the 3D simulation of my teeth at the very first consult made the decision effortless. Every Naira fee was written down before I said yes, and my seven-month aligner plan finished right on schedule.',
  },
  {
    id: 't2',
    patientName: 'Babajide Balogun',
    treatment: 'Guided Dental Implant',
    branch: 'Victoria Island Studio',
    beforeChange: 'Lived with a cracked molar bridge for three years',
    quote:
      'Dr. Osei walked me through my 3D scan slice by slice so I understood why an implant made sense. The procedure took under an hour, and the reception team called the next morning just to check on my comfort.',
  },
  {
    id: 't3',
    patientName: 'Zainab Danjuma',
    treatment: 'Composite Bonding & Hygiene',
    branch: 'Victoria Island Studio',
    beforeChange: 'Chipped front tooth from a fall',
    quote:
      'No judgment, no upselling, and a warm-water cleaning that finally did not hurt my sensitive gums. Dr. Adebayo matched my front tooth chip so cleanly I genuinely cannot tell which side was repaired.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Pricing & HMOs',
    question: 'Do you share exact treatment prices before starting any care?',
    answer:
      'Yes. After your exam and digital photos, we hand you an itemized written treatment plan showing total Naira fees, HMO coverage where applicable, and installment options before any procedure begins. There are never surprise charges at checkout.',
  },
  {
    id: 'faq-2',
    category: 'Preventive Care',
    question: 'How often should I schedule a routine check-up and hygiene visit?',
    answer:
      'Most patients maintain healthy gums and enamel with a 60-minute exam and warm-water hygiene cleaning every six months. If you are managing gum inflammation or undergoing aligner therapy, we may recommend every three to four months.',
  },
  {
    id: 'faq-3',
    category: 'Comfort & Anxiety',
    question: 'What options do you offer for nervous patients or sensitive teeth?',
    answer:
      'Every room uses warmed water during scaling, gentle topical numbing before local anesthetic, and unhurried pacing where you can pause at any time. Oral conscious sedation is also available for surgical or longer restorative visits.',
  },
  {
    id: 'faq-4',
    category: 'Orthodontics',
    question: 'How long do clear aligners usually take compared to ceramic braces?',
    answer:
      'Mild-to-moderate crowding or spacing typically resolves in 5 to 9 months with clear aligners worn 20–22 hours daily. Complex bite rotations may take 12 to 16 months, which Dr. Subramanian maps out digitally at your initial consult.',
  },
  {
    id: 'faq-5',
    category: 'Urgent Visits',
    question: 'Can I be seen the same day for a sudden toothache or broken tooth?',
    answer:
      'We hold dedicated emergency appointments each morning and afternoon at both Victoria Island and Lekki Phase 1 studios. Call either branch directly or select "Microscopic Root Canal & Emergency Care" in our booking form.',
  },
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'victoria-island',
    name: 'Victoria Island Studio',
    neighborhood: 'Victoria Island · Lagos',
    address: '14 Adeola Odeku Street, Suite 3B',
    cityStateZip: 'Victoria Island, Lagos',
    phone: '+234 809 555 0148',
    email: 'vi@orchiddental.ng',
    weekdayHours: 'Mon – Fri · 8:30 AM – 5:30 PM',
    saturdayHours: 'Saturday · 9:30 AM – 2:30 PM',
    parkingNote: 'Dedicated courtyard parking off Adeola Odeku · Ground-floor step-free access',
  },
  {
    id: 'lekki',
    name: 'Lekki Phase 1 Studio',
    neighborhood: 'Lekki Phase 1 · Lagos',
    address: '28 Admiralty Way, Plot 12',
    cityStateZip: 'Lekki Phase 1, Lagos',
    phone: '+234 809 555 0192',
    email: 'lekki@orchiddental.ng',
    weekdayHours: 'Mon – Fri · 8:30 AM – 5:30 PM',
    saturdayHours: 'Saturday · 9:30 AM – 2:30 PM',
    parkingNote: 'Complimentary gated compound parking along Admiralty Way',
  },
];

export const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
];

export interface QuizQuestion {
  id: string;
  stepLabel: string;
  prompt: string;
  options: {
    id: string;
    label: string;
    detail: string;
  }[];
}

export const SMILE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'goal',
    stepLabel: 'Question 01 of 04',
    prompt: 'What would make the biggest difference for your smile right now?',
    options: [
      { id: 'brighter', label: 'Brighter, even tooth shade', detail: 'Lift stains or refine small chips' },
      { id: 'straighter', label: 'Straighter alignment & bite', detail: 'Close gaps or relieve crowding discreetly' },
      { id: 'restore', label: 'Repair or replace a tooth', detail: 'Address broken, worn, or missing teeth' },
      { id: 'wellness', label: 'Routine check-up or relief', detail: 'Cleaning, gum health, or sudden pain' },
    ],
  },
  {
    id: 'priority',
    stepLabel: 'Question 02 of 04',
    prompt: 'Which approach fits your schedule and preference best?',
    options: [
      { id: 'single-visit', label: 'Visible results in 1–2 visits', detail: 'Fast turnaround with minimal downtime' },
      { id: 'gradual', label: 'Discreet, gradual progress', detail: 'Removable or low-profile over a few months' },
      { id: 'long-term', label: 'Built for 15+ year durability', detail: 'Permanent ceramic or implant foundation' },
      { id: 'gentle', label: 'Unhurried preventive baseline', detail: 'Clear diagnostics and gentle hygiene first' },
    ],
  },
  {
    id: 'comfort',
    stepLabel: 'Question 03 of 04',
    prompt: 'How do your teeth or nerves usually feel during dental visits?',
    options: [
      { id: 'comfortable', label: 'Comfortable & ready to start', detail: 'Standard numbing and pacing works well' },
      { id: 'sensitive', label: 'Cold or gum sensitivity', detail: 'Prefer warm-water and buffered care' },
      { id: 'anxious', label: 'A little nervous in the chair', detail: 'Prefer extra consultation time and breaks' },
      { id: 'urgent', label: 'Having discomfort today', detail: 'Need prompt relief and diagnostic X-ray' },
    ],
  },
  {
    id: 'branch',
    stepLabel: 'Question 04 of 04',
    prompt: 'Which Lagos studio is most convenient for you?',
    options: [
      { id: 'Victoria Island Studio', label: 'Victoria Island Studio', detail: '14 Adeola Odeku St · Courtyard parking' },
      { id: 'Lekki Phase 1 Studio', label: 'Lekki Phase 1 Studio', detail: '28 Admiralty Way · Gated parking' },
      { id: 'Either Studio', label: 'Either Lagos studio', detail: 'Show earliest opening across both' },
    ],
  },
];

export interface QuizRecommendation {
  treatmentId: string;
  treatmentTitle: string;
  startingPrice: string;
  timeline: string;
  clinicianName: string;
  rationale: string;
  comfortNote: string;
  branchName: string;
}

export function computeQuizRecommendation(answers: Record<string, string>): QuizRecommendation {
  const goal = answers.goal || 'wellness';
  const priority = answers.priority || 'gentle';
  const comfort = answers.comfort || 'comfortable';
  const branch = answers.branch && answers.branch !== 'Either Studio'
    ? answers.branch
    : 'Victoria Island Studio';

  let comfortNote = 'Includes digital 3D imaging and a written Naira cost breakdown before any care begins.';
  if (comfort === 'sensitive') {
    comfortNote = 'We will note warm-water ultrasonic hygiene and potassium-nitrate desensitizing gel on your chart.';
  } else if (comfort === 'anxious') {
    comfortNote = 'We will reserve a calm 60-minute consult slot with zero rush and signal-to-pause comfort control.';
  } else if (comfort === 'urgent') {
    comfortNote = 'Priority same-day diagnostic slot recommended to relieve discomfort and take targeted 3D X-rays.';
  }

  if (comfort === 'urgent') {
    return {
      treatmentId: 'gentle-root-canal',
      treatmentTitle: 'Microscopic Root Canal & Emergency Care',
      startingPrice: 'Consult ₦25,000 · Treatment from ₦160,000',
      timeline: 'Same-day diagnostic relief (60–75 min)',
      clinicianName: 'Dr. Amara Osei, BDS',
      rationale: 'Because you are experiencing discomfort today, an immediate digital scan and pain-relief exam is the safest first step.',
      comfortNote,
      branchName: branch,
    };
  }

  if (goal === 'brighter') {
    if (priority === 'long-term') {
      return {
        treatmentId: 'porcelain-veneers',
        treatmentTitle: 'Porcelain Veneers & Smile Design',
        startingPrice: '₦280,000 / tooth',
        timeline: '2 Visits over 10 Days',
        clinicianName: 'Dr. Tunde Adebayo, BDS',
        rationale: 'Custom glazed porcelain veneers provide lasting shade stability and refined shape symmetry without staining over time.',
        comfortNote,
        branchName: branch,
      };
    }
    if (priority === 'gradual') {
      return {
        treatmentId: 'composite-bonding',
        treatmentTitle: 'Edge & Gap Composite Bonding',
        startingPrice: '₦85,000 / tooth',
        timeline: 'Single 60-Minute Visit',
        clinicianName: 'Dr. Tunde Adebayo, BDS',
        rationale: 'Conservative enamel-preserving resin artistry smoothly blends chips and subtle contours in one appointment.',
        comfortNote,
        branchName: branch,
      };
    }
    return {
      treatmentId: 'laser-whitening',
      treatmentTitle: 'In-Studio Enamel Whitening',
      startingPrice: '₦120,000 (Includes Touch-Up Trays)',
      timeline: '60 Minutes · Single Visit',
      clinicianName: 'Dr. Tunde Adebayo, BDS',
      rationale: 'Mineral-buffered whitening safely brightens natural enamel up to six shades in one calm studio hour.',
      comfortNote,
      branchName: branch,
    };
  }

  if (goal === 'straighter') {
    if (priority === 'long-term') {
      return {
        treatmentId: 'ceramic-braces',
        treatmentTitle: 'Low-Profile Ceramic Braces',
        startingPrice: '₦950,000 (Milestone Plans)',
        timeline: '12–18 Months',
        clinicianName: 'Dr. Priya Subramanian, BDS, MSc',
        rationale: 'Tooth-colored self-ligating brackets offer complete torque control for complex bite corrections and lasting alignment.',
        comfortNote,
        branchName: branch === 'Victoria Island Studio' ? 'Lekki Phase 1 Studio' : branch,
      };
    }
    return {
      treatmentId: 'clear-aligners',
      treatmentTitle: 'Invisible Clear Aligners',
      startingPrice: '₦1,450,000 (Retainers Included)',
      timeline: '5–11 Months',
      clinicianName: 'Dr. Priya Subramanian, BDS, MSc',
      rationale: '3D-scanned clear aligners straighten crowding and gaps discreetly without metal brackets or putty impressions.',
      comfortNote,
      branchName: branch === 'Victoria Island Studio' ? 'Lekki Phase 1 Studio' : branch,
    };
  }

  if (goal === 'restore') {
    if (priority === 'single-visit') {
      return {
        treatmentId: 'crowns-rehab',
        treatmentTitle: 'All-Ceramic Crowns & Full Rehabilitation',
        startingPrice: '₦240,000',
        timeline: '2 Visits · Digital Scan',
        clinicianName: 'Dr. Amara Osei, BDS',
        rationale: 'Metal-free zirconia and ceramic crowns reinforce fractured teeth cleanly while matching surrounding enamel.',
        comfortNote,
        branchName: branch,
      };
    }
    return {
      treatmentId: 'dental-implants',
      treatmentTitle: 'Single & Full-Arch Dental Implants',
      startingPrice: '₦850,000 (Guided 3D Placement)',
      timeline: '3–4 Months Complete Restoration',
      clinicianName: 'Dr. Amara Osei, BDS',
      rationale: 'Computer-guided dental implants replace missing roots permanently so you can chew naturally without affecting neighboring teeth.',
      comfortNote,
      branchName: branch,
    };
  }

  return {
    treatmentId: 'comprehensive-exam',
    treatmentTitle: 'Comprehensive Exam & Gentle Hygiene',
    startingPrice: '₦45,000 (Exam, X-Rays & Cleaning)',
    timeline: '60 Minutes',
    clinicianName: 'Dr. Amara Osei, BDS',
    rationale: 'A 60-minute baseline visit maps gum health, checks existing restorations, and delivers a gentle warm-water cleaning.',
    comfortNote,
    branchName: branch,
  };
}
