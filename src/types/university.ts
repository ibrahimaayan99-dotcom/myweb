export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'departments'
  | 'admissions'
  | 'campus-life'
  | 'facilities'
  | 'gallery'
  | 'news'
  | 'contact';

export type ProgramLevel = 'Undergraduate' | 'Graduate' | 'Diploma';

export interface AcademicProgram {
  id: string;
  title: string;
  departmentId: string;
  departmentName: string;
  level: ProgramLevel;
  duration: string;
  eligibility: string;
  creditHours: string;
  description: string;
  sampleModules: string[];
  careerPathways: string[];
}

export interface Department {
  id: string;
  code: string;
  name: string;
  faculty: string;
  overview: string;
  focusAreas: string[];
  facilityHighlight: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  category: 'Academic' | 'Research & Labs' | 'Student Amenities';
  image: string;
  imageAlt: string;
  captionNote: string;
  description: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Campus Grounds'
    | 'Classrooms'
    | 'Library'
    | 'Laboratories'
    | 'Student Activities'
    | 'Facilities';
  image: string;
  alt: string;
  caption: string;
  aspect: 'landscape' | 'wide';
}

export interface NewsEventItem {
  id: string;
  title: string;
  category: 'Announcements' | 'Seminars' | 'Campus Events' | 'Admissions Notices';
  dateLabel: string;
  venue: string;
  summary: string;
  body: string[];
  featured?: boolean;
}

export interface StudentPerspective {
  id: string;
  name: string;
  profileLabel: string;
  quote: string;
  focus: string;
}
