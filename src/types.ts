import type { Timestamp } from 'firebase/firestore';

export type Language = 'fa' | 'en';

export type PublicRoute = 'home' | 'about' | 'resume' | 'projects' | 'contact';

export type AdminRoute =
  | 'admin-login'
  | 'admin-writings'
  | 'admin-edit-home'
  | 'admin-edit-about'
  | 'admin-edit-resume'
  | 'admin-edit-projects'
  | 'admin-edit-contact'
  | 'admin-messages'
  | 'admin-reply';

export type AppRoute = PublicRoute | AdminRoute;

export interface BilingualItem {
  fa: string;
  en: string;
}

export interface FocusItem {
  titleFa: string;
  titleEn: string;
  summaryFa: string;
  summaryEn: string;
}

export interface PrincipleItem {
  titleFa: string;
  titleEn: string;
  bodyFa: string;
  bodyEn: string;
}

export interface ExperienceItem {
  id: string;
  year: string;
  titleFa: string;
  titleEn: string;
  orgFa: string;
  orgEn: string;
  summaryFa: string;
  summaryEn: string;
}

export interface EducationItem {
  id: string;
  year: string;
  degreeFa: string;
  degreeEn: string;
  schoolFa: string;
  schoolEn: string;
}

export interface CategoryItem {
  id: string;
  labelFa: string;
  labelEn: string;
}

export interface HomeContent {
  eyebrowEn: string;
  nameFa: string;
  nameEn: string;
  roleFa: string;
  roleEn: string;
  introFa: string;
  introEn: string;
  resumeCtaFa: string;
  resumeCtaEn: string;
  projectsCtaFa: string;
  projectsCtaEn: string;
  aboutTeaserFa: string;
  aboutTeaserEn: string;
  moreAboutFa: string;
  moreAboutEn: string;
  focusItems: FocusItem[];
  updatedAt?: Timestamp;
}

export interface AboutContent {
  eyebrowFa: string;
  eyebrowEn: string;
  titleFa: string;
  titleEn: string;
  paragraphsFa: string[];
  paragraphsEn: string[];
  principlesHeadingFa: string;
  principlesHeadingEn: string;
  principles: PrincipleItem[];
  toolsHeadingFa: string;
  toolsHeadingEn: string;
  tools: BilingualItem[];
  ctaHeadingFa: string;
  ctaHeadingEn: string;
  ctaButtonFa: string;
  ctaButtonEn: string;
  updatedAt?: Timestamp;
}

export interface ResumeContent {
  eyebrowFa: string;
  eyebrowEn: string;
  titleFa: string;
  titleEn: string;
  roleFa: string;
  roleEn: string;
  cityFa: string;
  cityEn: string;
  shortBioFa: string;
  shortBioEn: string;
  email: string;
  expertise: BilingualItem[];
  languages: BilingualItem[];
  experiences: ExperienceItem[];
  educations: EducationItem[];
  updatedAt?: Timestamp;
}

export interface ProjectsMetaContent {
  titleFa: string;
  titleEn: string;
  introFa: string;
  introEn: string;
  categories: CategoryItem[];
  updatedAt?: Timestamp;
}

export interface ContactContent {
  eyebrowFa: string;
  eyebrowEn: string;
  titleFa: string;
  titleEn: string;
  introFa: string;
  introEn: string;
  email: string;
  linkedinLabel: string;
  linkedinUrl: string;
  githubLabel: string;
  githubUrl: string;
  updatedAt?: Timestamp;
}

export interface ProjectItem {
  id: string;
  order: number;
  featured: boolean;
  categoryId: string;
  categoryLabelFa: string;
  categoryLabelEn: string;
  year: string;
  codeLabel: string;
  imageUrl: string;
  titleFa: string;
  titleEn: string;
  outcomeFa: string;
  outcomeEn: string;
  descriptionFa: string;
  descriptionEn: string;
  awardFa: string;
  awardEn: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type MessageStatus = 'unread' | 'read' | 'replied';

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  language: Language;
  body: string;
  status: MessageStatus;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface MessageReply {
  id: string;
  body: string;
  authorUid: string;
  authorName: string;
  createdAt?: Timestamp;
}

export interface SiteData {
  home: HomeContent;
  about: AboutContent;
  resume: ResumeContent;
  projectsMeta: ProjectsMetaContent;
  contact: ContactContent;
  projects: ProjectItem[];
}

export const FIELD_LIMITS = {
  NAME: 80,
  SHORT_LABEL: 60,
  ROLE: 120,
  CITY: 80,
  YEAR: 20,
  CODE_LABEL: 30,
  CATEGORY_ID: 40,
  TITLE: 120,
  AWARD: 160,
  EMAIL: 160,
  OUTCOME: 260,
  URL: 500,
  INTRO_SHORT: 400,
  INTRO: 600,
  TEASER: 800,
  DESCRIPTION: 3000,
  MESSAGE_BODY: 4000,
  MAX_FOCUS_ITEMS: 6,
  MAX_PARAGRAPHS: 8,
  MAX_PRINCIPLES: 6,
  MAX_TOOLS: 16,
  MAX_EXPERTISE: 16,
  MAX_LANGUAGES: 8,
  MAX_EXPERIENCES: 20,
  MAX_EDUCATIONS: 10,
  MAX_CATEGORIES: 8,
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ID_REGEX = /^[a-zA-Z0-9_-]+$/;
