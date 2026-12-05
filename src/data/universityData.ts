import type {
  AcademicProgram,
  Department,
  FacilityItem,
  GalleryItem,
  NewsEventItem,
  PageId,
  StudentPerspective,
} from '../types/university';

export const INSTITUTION = {
  name: 'Isra University, Islamabad Campus',
  shortName: 'Isra University',
  campusLabel: 'Islamabad Campus',
  address: 'M643+6V7, Phase I Rd, Farash Town Phase I Farash Town, Islamabad, Pakistan',
  shortAddress: 'Phase I Rd, Farash Town Phase I, Islamabad',
  phone: '051-8439901',
  phoneHref: 'tel:0518439901',
  mapQuery: 'Isra University Islamabad Campus, Farash Town, Islamabad, Pakistan',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=M643%2B6V7%2C+Phase+I+Rd%2C+Farash+Town+Phase+I%2C+Islamabad%2C+Pakistan',
  officeHours: 'Monday – Friday · 8:30 AM – 4:30 PM (PKT)',
} as const;

export const IMAGES = {
  heroCampus: '/src/assets/images/hero_university_campus_1796465227126.jpg',
  library: '/src/assets/images/campus_library_interior_1796465226831.jpg',
  researchLab: '/src/assets/images/campus_research_lab_1796465227932.jpg',
  lectureHall: '/src/assets/images/campus_lecture_hall_1796465226828.jpg',
  courtyard: '/src/assets/images/campus_student_courtyard_1796465228229.jpg',
  auditorium: '/src/assets/images/campus_auditorium_hall_1796465228803.jpg',
} as const;

export const PAGE_LABELS: Record<PageId, string> = {
  home: 'Home',
  about: 'About Us',
  academics: 'Academics',
  departments: 'Departments',
  admissions: 'Admissions',
  'campus-life': 'Campus Life',
  facilities: 'Facilities',
  gallery: 'Gallery',
  news: 'News & Events',
  contact: 'Contact Us',
};

export const CAMPUS_OVERVIEW_STATS = [
  {
    value: 5,
    suffix: '',
    label: 'Sample Academic Faculties',
    detail: 'Editable curriculum template across computing, management, engineering, health & humanities',
  },
  {
    value: 10,
    suffix: '',
    label: 'Dedicated Portal Sections',
    detail: 'Structured information covering admissions, facilities, departments & campus life',
  },
  {
    value: 6,
    suffix: '+',
    label: 'Core Campus Facility Zones',
    detail: 'Library, laboratories, lecture theatres, auditorium, study commons & student services',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Student-Focused Advising',
    detail: 'Direct inquiry support via Islamabad Campus desk at 051-8439901',
  },
] as const;

export const SAMPLE_DEPARTMENTS: Department[] = [
  {
    id: 'computing',
    code: 'DEPT-01',
    name: 'Computing & Information Sciences',
    faculty: 'Sample Faculty of Computing & Technology',
    overview:
      'Editable sample department structure focused on software engineering principles, algorithms, database systems, and applied computing laboratories.',
    focusAreas: [
      'Software Architecture & Web Engineering',
      'Data Structures & Applied Analytics',
      'Network Systems & Cybersecurity Fundamentals',
      'Human-Computer Interaction',
    ],
    facilityHighlight: 'Computing & Systems Lab · Dual-Monitor Workstations',
  },
  {
    id: 'management',
    code: 'DEPT-02',
    name: 'Management & Administrative Sciences',
    faculty: 'Sample Faculty of Business & Leadership',
    overview:
      'Editable sample department outline covering organizational strategy, financial accounting, ethical governance, and regional enterprise operations.',
    focusAreas: [
      'Financial Management & Corporate Accounting',
      'Operations & Supply Chain Foundations',
      'Strategic Marketing & Consumer Insights',
      'Entrepreneurship & Venture Planning',
    ],
    facilityHighlight: 'Executive Seminar Rooms & Case Study Commons',
  },
  {
    id: 'engineering',
    code: 'DEPT-03',
    name: 'Engineering & Applied Technology',
    faculty: 'Sample Faculty of Engineering Sciences',
    overview:
      'Editable sample department framework emphasizing instrumentation, embedded systems, structured design, and laboratory experimentation.',
    focusAreas: [
      'Circuit Analysis & Digital Logic Design',
      'Control Systems & Signal Processing',
      'Engineering Mathematics & Modeling',
      'Capstone Design & Prototyping',
    ],
    facilityHighlight: 'Precision Instrumentation & Electronics Bench Lab',
  },
  {
    id: 'health',
    code: 'DEPT-04',
    name: 'Allied Health & Biological Sciences',
    faculty: 'Sample Faculty of Health Studies',
    overview:
      'Editable sample department template designed for foundational anatomical sciences, clinical ethics, and community wellness education.',
    focusAreas: [
      'Foundational Anatomy & Physiology',
      'Community Health & Preventive Care',
      'Clinical Communication & Ethics',
      'Evidence-Based Practice Principles',
    ],
    facilityHighlight: 'Health Instruction Labs & Quiet Study Library',
  },
  {
    id: 'humanities',
    code: 'DEPT-05',
    name: 'Social Sciences & Humanities',
    faculty: 'Sample Faculty of Arts & Liberal Studies',
    overview:
      'Editable sample department structure cultivating critical writing, research methodology, civic ethics, and interdisciplinary communication.',
    focusAreas: [
      'Academic Writing & Rhetoric',
      'Qualitative & Quantitative Research Methods',
      'Regional History & Civic Studies',
      'Professional Communication',
    ],
    facilityHighlight: 'Tiered Seminar Hall & Central Reference Collection',
  },
];

export const SAMPLE_PROGRAMS: AcademicProgram[] = [
  {
    id: 'sample-bs-cs',
    title: 'Bachelor of Science in Computer Science (Sample Outline)',
    departmentId: 'computing',
    departmentName: 'Computing & Information Sciences',
    level: 'Undergraduate',
    duration: '4 Years · 8 Semesters (Sample)',
    eligibility: 'Intermediate / HSSC or equivalent qualification (Verify exact criteria with Admissions)',
    creditHours: '130+ Credit Hours (Sample)',
    description:
      'Editable sample undergraduate curriculum covering programming fundamentals, discrete mathematics, systems engineering, and senior capstone software development.',
    sampleModules: [
      'Programming Fundamentals & Object-Oriented Design',
      'Data Structures, Algorithms & Complexity',
      'Database Management Systems',
      'Operating Systems & Computer Networks',
      'Software Engineering & Final Year Project',
    ],
    careerPathways: [
      'Software Development',
      'Systems & Cloud Engineering',
      'Data Engineering',
      'Graduate Computing Research',
    ],
  },
  {
    id: 'sample-bba',
    title: 'Bachelor of Business Administration (Sample Outline)',
    departmentId: 'management',
    departmentName: 'Management & Administrative Sciences',
    level: 'Undergraduate',
    duration: '4 Years · 8 Semesters (Sample)',
    eligibility: 'Intermediate / HSSC or A-Levels equivalent (Verify exact criteria with Admissions)',
    creditHours: '124+ Credit Hours (Sample)',
    description:
      'Editable sample business degree template combining quantitative decision-making, financial reporting, organizational leadership, and enterprise case studies.',
    sampleModules: [
      'Principles of Management & Organizational Behavior',
      'Financial & Managerial Accounting',
      'Microeconomics & Macroeconomics',
      'Business Research Methods',
      'Strategic Management Capstone',
    ],
    careerPathways: [
      'Corporate Operations',
      'Financial Analysis',
      'Brand & Product Management',
      'Entrepreneurial Ventures',
    ],
  },
  {
    id: 'sample-bs-eng',
    title: 'Bachelor of Science in Applied Technology (Sample Outline)',
    departmentId: 'engineering',
    departmentName: 'Engineering & Applied Technology',
    level: 'Undergraduate',
    duration: '4 Years · 8 Semesters (Sample)',
    eligibility: 'Pre-Engineering / ICS or equivalent (Verify exact criteria with Admissions)',
    creditHours: '132+ Credit Hours (Sample)',
    description:
      'Editable sample technical curriculum balancing analytical theory with hands-on laboratory instrumentation, circuit design, and applied systems testing.',
    sampleModules: [
      'Applied Calculus & Linear Algebra',
      'Digital Logic & Microprocessor Systems',
      'Signals, Systems & Instrumentation',
      'Technical Drawing & CAD Principles',
      'Senior Technical Design Project',
    ],
    careerPathways: [
      'Systems Integration',
      'Hardware & Instrumentation Testing',
      'Industrial Technical Operations',
      'Graduate Engineering Studies',
    ],
  },
  {
    id: 'sample-ms-cs',
    title: 'Master of Science in Computing & Systems (Sample Outline)',
    departmentId: 'computing',
    departmentName: 'Computing & Information Sciences',
    level: 'Graduate',
    duration: '2 Years · 4 Semesters (Sample)',
    eligibility: '16-Year Bachelor degree in relevant field (Verify exact criteria with Admissions)',
    creditHours: '30 Credit Hours (Sample)',
    description:
      'Editable sample postgraduate framework focusing on advanced research methodology, distributed architectures, and thesis-driven technical inquiry.',
    sampleModules: [
      'Advanced Algorithms & Formal Computation',
      'Research Methodology & Scholarly Writing',
      'Distributed Systems Architecture',
      'Applied Machine Learning Foundations',
      'Graduate Thesis / Research Dissertation',
    ],
    careerPathways: [
      'Research & Development',
      'Senior Systems Architecture',
      'Academic Teaching & Doctoral Track',
    ],
  },
  {
    id: 'sample-mba',
    title: 'Master of Business Administration (Sample Outline)',
    departmentId: 'management',
    departmentName: 'Management & Administrative Sciences',
    level: 'Graduate',
    duration: '2 Years · 4 Semesters (Sample)',
    eligibility: '16-Year degree with minimum institutional criteria (Verify with Admissions)',
    creditHours: '30–36 Credit Hours (Sample)',
    description:
      'Editable sample graduate management program designed for analytical leadership, corporate finance, policy evaluation, and executive decision-making.',
    sampleModules: [
      'Corporate Finance & Valuation',
      'Quantitative Business Analytics',
      'Strategic Leadership & Governance',
      'Global Trade & Supply Chain Policy',
      'Applied Management Research Project',
    ],
    careerPathways: [
      'Executive Management',
      'Management Consulting',
      'Financial & Corporate Strategy',
    ],
  },
  {
    id: 'sample-diploma-health',
    title: 'Diploma in Allied Health Foundations (Sample Outline)',
    departmentId: 'health',
    departmentName: 'Allied Health & Biological Sciences',
    level: 'Diploma',
    duration: '1 Year · 2 Semesters (Sample)',
    eligibility: 'Matriculation / Intermediate science background (Verify with Admissions)',
    creditHours: '30 Credit Hours (Sample)',
    description:
      'Editable sample certificate and diploma template introducing laboratory safety, healthcare communication, and foundational biological sciences.',
    sampleModules: [
      'Medical Terminology & Clinical Ethics',
      'Foundational Human Biology',
      'Laboratory Safety & Quality Protocols',
      'Public Health & Patient Support',
    ],
    careerPathways: [
      'Clinical Support Assistance',
      'Health Administration Support',
      'Continuing Undergraduate Health Study',
    ],
  },
];

export const CAMPUS_FACILITIES: FacilityItem[] = [
  {
    id: 'library',
    name: 'Central Library & Digital Study Commons',
    category: 'Academic',
    image: IMAGES.library,
    imageAlt: 'Illustrative modern sunlit university library with oak study tables and bookshelves',
    captionNote: 'Illustrative Academic Facility Preview',
    description:
      'Quiet reading zones, curated reference shelving, individual study desks, and collaborative mezzanine tables built for focused scholarly work.',
    highlights: [
      'Individual & group study seating',
      'Reference & textbook circulation desk',
      'Natural daylight reading hall',
      'Research assistance & orientation',
    ],
  },
  {
    id: 'labs',
    name: 'Computing & Engineering Laboratories',
    category: 'Research & Labs',
    image: IMAGES.researchLab,
    imageAlt: 'Illustrative university computing and engineering laboratory with dual-monitor workstations',
    captionNote: 'Illustrative Laboratory Facility Preview',
    description:
      'Purpose-equipped workstations and instrumentation benches supporting programming coursework, hardware testing, and collaborative student projects.',
    highlights: [
      'Dual-display computing workstations',
      'Dedicated electronics & testing benches',
      'Whiteboard collaboration zones',
      'Supervised lab instruction schedule',
    ],
  },
  {
    id: 'lecture-halls',
    name: 'Tiered Lecture & Seminar Theatres',
    category: 'Academic',
    image: IMAGES.lectureHall,
    imageAlt: 'Illustrative contemporary tiered university lecture hall with oak seating and projection screen',
    captionNote: 'Illustrative Classroom Facility Preview',
    description:
      'Acoustically balanced lecture halls engineered for clear sightlines, interactive seminar discussion, and integrated multimedia presentations.',
    highlights: [
      'Ergonomic tiered seating layout',
      'Smart podium & projection display',
      'Acoustic timber wall treatment',
      'Accessible aisle & seating design',
    ],
  },
  {
    id: 'auditorium',
    name: 'Main Auditorium & Conference Hall',
    category: 'Student Amenities',
    image: IMAGES.auditorium,
    imageAlt: 'Illustrative university main auditorium with navy seating and walnut stage paneling',
    captionNote: 'Illustrative Auditorium Facility Preview',
    description:
      'Formal venue for academic symposia, guest lectures, student orientations, and institutional ceremonies.',
    highlights: [
      'Multi-tier audience seating',
      'Stage presentation & sound system',
      'Guest speaker podium',
      'Dedicated event foyer access',
    ],
  },
  {
    id: 'courtyard',
    name: 'Campus Courtyard & Student Commons',
    category: 'Student Amenities',
    image: IMAGES.courtyard,
    imageAlt: 'Illustrative shaded limestone campus courtyard with university students walking outdoors',
    captionNote: 'Illustrative Campus Grounds Preview',
    description:
      'Landscaped walkways, shaded colonnades, and outdoor seating designed for informal peer dialogue and campus community life.',
    highlights: [
      'Shaded pedestrian walkways',
      'Outdoor study benches',
      'Green landscaped courtyards',
      'Direct access to academic blocks',
    ],
  },
  {
    id: 'main-block',
    name: 'Main Academic & Administration Block',
    category: 'Academic',
    image: IMAGES.heroCampus,
    imageAlt: 'Illustrative modern limestone university building with navy blue architectural accents',
    captionNote: 'Illustrative Campus Architecture Preview',
    description:
      'Houses admissions advising, student affairs offices, faculty rooms, and central administrative services at Farash Town Phase I, Islamabad.',
    highlights: [
      'Admissions & Inquiry Desk',
      'Student Support & Registrar Office',
      'Faculty Consultation Rooms',
      'Accessible Campus Entrance',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-campus-1',
    title: 'Main Academic Quadrangle & Courtyard',
    category: 'Campus Grounds',
    image: IMAGES.heroCampus,
    alt: 'Illustrative architectural view of a limestone university quadrangle at golden hour',
    caption: 'Illustrative architectural visual representing academic quadrangle & landscaped courtyard design.',
    aspect: 'wide',
  },
  {
    id: 'gal-library-1',
    title: 'Sunlit Central Library Reading Hall',
    category: 'Library',
    image: IMAGES.library,
    alt: 'Illustrative modern academic library interior with oak study tables',
    caption: 'Illustrative visual of bright study commons, reference stacks, and quiet reading zones.',
    aspect: 'landscape',
  },
  {
    id: 'gal-lab-1',
    title: 'Computing & Instrumentation Laboratory',
    category: 'Laboratories',
    image: IMAGES.researchLab,
    alt: 'Illustrative modern computing and engineering research laboratory',
    caption: 'Illustrative visual showcasing computing workstations and structured lab benches.',
    aspect: 'landscape',
  },
  {
    id: 'gal-class-1',
    title: 'Tiered Seminar & Lecture Theatre',
    category: 'Classrooms',
    image: IMAGES.lectureHall,
    alt: 'Illustrative tiered university lecture classroom with oak desks',
    caption: 'Illustrative visual of acoustic seminar spaces and multimedia teaching podiums.',
    aspect: 'landscape',
  },
  {
    id: 'gal-students-1',
    title: 'Campus Arcade & Student Collaboration',
    category: 'Student Activities',
    image: IMAGES.courtyard,
    alt: 'Illustrative scene of university students collaborating along campus walkway',
    caption: 'Illustrative visual depicting student peer dialogue and campus courtyard life.',
    aspect: 'landscape',
  },
  {
    id: 'gal-auditorium-1',
    title: 'Convocation & Seminar Auditorium',
    category: 'Facilities',
    image: IMAGES.auditorium,
    alt: 'Illustrative university main auditorium hall with navy seating',
    caption: 'Illustrative visual representing formal seminar, orientation, and conference seating.',
    aspect: 'landscape',
  },
];

export const SAMPLE_NEWS_EVENTS: NewsEventItem[] = [
  {
    id: 'news-admissions-inquiry',
    title: 'Admissions Inquiry Desk Open for Upcoming Academic Intake (Sample Notice)',
    category: 'Admissions Notices',
    dateLabel: 'Sample Bulletin · Current Cycle',
    venue: 'Admissions Office, Farash Town Phase I, Islamabad',
    summary:
      'Prospective students and families are invited to consult with the Islamabad Campus Admissions Desk regarding eligibility guidelines, document checklists, and campus visits.',
    body: [
      'Editable Notice: Prospective applicants seeking guidance on undergraduate, graduate, or diploma programs at Isra University, Islamabad Campus may visit the Campus Admissions Desk during regular office hours or contact 051-8439901.',
      'Please verify official intake deadlines, fee schedules, and seat availability directly with the Campus Admissions Office prior to submitting formal documentation.',
    ],
    featured: true,
  },
  {
    id: 'news-orientation-seminar',
    title: 'Academic Orientation & Campus Facility Walkthrough (Sample Event)',
    category: 'Campus Events',
    dateLabel: 'Sample Schedule · Upcoming Term',
    venue: 'Main Auditorium, Isra University, Islamabad Campus',
    summary:
      'An introductory orientation session designed to acquaint newly inquiring and incoming students with academic advising, library access, and laboratory safety standards.',
    body: [
      'Editable Event Description: Orientation programming helps students transition smoothly into university study through department briefings, faculty introductions, and guided walkthroughs of study spaces.',
      'Specific dates, speaker rosters, and session timings can be updated directly by the Islamabad Campus administration.',
    ],
  },
  {
    id: 'news-research-colloquium',
    title: 'Interdisciplinary Computing & Applied Research Colloquium (Sample Seminar)',
    category: 'Seminars',
    dateLabel: 'Sample Seminar · Academic Calendar',
    venue: 'Seminar Hall, Islamabad Campus',
    summary:
      'A forum highlighting student project presentations, applied software demonstrations, and ethical inquiry across disciplines.',
    body: [
      'Editable Seminar Bulletin: Faculty and students convene to examine emerging topics in applied computing, sustainable enterprise management, and community health.',
      'Contact the Campus Information Desk at 051-8439901 for verified seminar calendars.',
    ],
  },
  {
    id: 'news-library-hours',
    title: 'Extended Library Reading Hours During Examination Weeks (Sample Announcement)',
    category: 'Announcements',
    dateLabel: 'Sample Notice · Term Operations',
    venue: 'Central Library, Islamabad Campus',
    summary:
      'Quiet reading rooms and reference support services follow structured seasonal scheduling to assist students during midterm and final assessments.',
    body: [
      'Editable Operational Notice: Students are encouraged to confirm current term library hours and circulation policies at the campus circulation desk.',
    ],
  },
];

export const SAMPLE_TESTIMONIALS: StudentPerspective[] = [
  {
    id: 'persp-1',
    name: 'Amina Tariq (Sample Profile)',
    profileLabel: 'Sample Undergraduate Perspective · Computing Track',
    quote:
      'Structured lab sessions and approachable faculty advising make complex coursework approachable. Having a quiet study hall right beside the labs helps our project teams stay focused.',
    focus: 'Structured Laboratory & Advising Experience',
  },
  {
    id: 'persp-2',
    name: 'Hamza Siddiqui (Sample Profile)',
    profileLabel: 'Sample Graduate Perspective · Management Track',
    quote:
      'Case-based seminar discussions encourage us to connect classroom frameworks with real organizational challenges in Islamabad and across Pakistan.',
    focus: 'Seminar Discussion & Case Analysis',
  },
  {
    id: 'persp-3',
    name: 'Zainab Farooq (Sample Profile)',
    profileLabel: 'Sample Campus Visitor Perspective · Farash Town',
    quote:
      'The Farash Town Phase I campus location is straightforward to reach, and the inquiry desk staff patiently walked our family through the program options and documentation steps.',
    focus: 'Accessible Location & Admissions Guidance',
  },
];
