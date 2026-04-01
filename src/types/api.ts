/**
 * TypeScript types matching the ba-server public website API responses.
 *
 * Note: `fetchPublic` already unwraps `{ data: T }`, so these types
 * represent the inner payload directly.
 */

export type ContentBlock = {
  id: string;
  page: string;
  section: string;
  language: string;
  content: Record<string, string>;
  image?: { url: string } | null;
  status: string;
};

export type FAQ = {
  id: string;
  category: string;
  language: string;
  question: string;
  answer: string;
  sort_order: number;
  is_active: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  language: string;
  content: string;
  rating: number;
  course_name?: string | null;
  image?: { url: string } | null;
};

export type Course = {
  id: string;
  name: string;
  description: string;
  category: string;
  price_items: Array<{
    id: string;
    main_class_price: number;
    description: string;
    entry_type_id: string;
    price_list: { id: string; name: string; is_standard: boolean };
  }>;
};

export type TrainingHour = {
  type: string;
  mandatory_hours: number;
  mins_per_hour: number;
  grundstoff_hours?: number | null;
  zusatzstoff_hours?: number | null;
};

export type CourseDetail = Omit<Course, "price_items"> & {
  training_hours: TrainingHour[];
  price_items: Array<{
    id: string;
    main_class_price: number;
    additional_class_price: number;
    upgrade_price: number;
    description: string;
    entry_type_id: string;
    entry_type: { id: string; name: string; name_en: string | null; description: string | null; category: string };
    price_list: { id: string; name: string; is_standard: boolean };
  }>;
};

export type Instructor = {
  id: string;
  first_name: string;
  last_name: string;
  website_visible?: boolean;
  website_bio?: string | null;
  website_languages: string[];
  languages?: string[];
  training_classes: string[];
  image?: { id: string; url: string } | null;
  branches: Array<{ id: string; name: string }>;
};

export type Branch = {
  id: string;
  name: string;
  slug?: string | null;
  address: string;
  city: string;
  postcode: string;
  country: string;
  email?: string | null;
  phone?: string | null;
  opening_hours_weekday?: string | null;
  opening_hours_saturday?: string | null;
  opening_hours_sunday?: string | null;
  opening_hours?: BranchOpeningDay[] | null;
  latitude?: number | null;
  longitude?: number | null;
  is_main?: boolean;
  instructors?: Instructor[];
};

export type BranchOpeningDay = {
  day: number;
  is_open: boolean;
  slots: { open: string; close: string }[];
  by_appointment?: boolean;
};

export type WebsiteSettings = {
  whatsapp_number?: string | null;
  whatsapp_message?: string | null;
  whatsapp_enabled: boolean;
  ga4_measurement_id?: string | null;
  default_contact_email?: string | null;
  default_contact_phone?: string | null;
  meta_title_suffix?: string | null;
  // Department contact details
  registration_phone?: string | null;
  registration_email?: string | null;
  billing_phone?: string | null;
  billing_email?: string | null;
  general_phone?: string | null;
  general_email?: string | null;
  // Office hours
  office_hours_weekday?: string | null;
  office_hours_saturday?: string | null;
  office_hours_sunday?: string | null;
  // Social media links (from company settings)
  facebook_url?: string | null;
  instagram_url?: string | null;
  twitter_url?: string | null;
  linkedin_url?: string | null;
  youtube_url?: string | null;
  tiktok_url?: string | null;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  section: 'ceo' | 'director' | 'admin';
  bio_de?: string | null;
  bio_en?: string | null;
  email?: string | null;
  phone?: string | null;
  image?: { id: string; url: string } | null;
  sort_order: number;
};

export type SuccessStory = {
  id: string;
  quote: string;
  class_name: string | null;
  rating: number | null;
  image_id: string;
  image: { id: string; url: string };
  sort_order: number;
  is_active: boolean;
};

export type LegalPage = {
  id: string;
  slug: string;
  language: string;
  title: string;
  content: string;
  status: string;
};

export type TheorySchedule = {
  id: string;
  branch_id: string;
  branch: { id: string; name: string };
  day_of_week: number;
  start_time: string;
  end_time: string;
  instructor: string | null;
  notes: string | null;
  is_active: boolean;
  sort_order: number;
};

export type CarouselSlide = {
  id: string;
  language: string;
  title: string;
  subtitle: string | null;
  image: { id: string; url: string; original_name: string };
  sort_order: number;
  is_active: boolean;
};

export type TheoryCourseInfo = {
  id: string;
  type: "regular" | "kompaktkurs";
  branch_id: string;
  branch_name: string;
  class_category: string;
  days_of_week: number[];
  start_time: string;
  end_time: string;
  repeat_interval_weeks: number;
  sessions_per_cycle: number;
  topics_per_session: number;
  instructor: string | null;
  next_session_date: string | null;
  next_topics: number[];
  /** Kompaktkurs-specific */
  name?: string;
  start_date?: string;
  end_date?: string;
  notes?: string | null;
};

export type TheoryCourseSchedule = {
  course: TheoryCourseInfo;
  sessions: TheorySession[];
};

export type TheorySession = {
  date: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  topic_number: number;
  topic_type: string;
  topic_title: Record<string, string>;
  branch_id: string;
  branch_name: string;
  instructor: string | null;
  source: "regular" | "kompaktkurs";
  kompaktkurs_name?: string;
};
