import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
  query,
} from 'firebase/firestore';
import { ADMIN_EMAIL, DEFAULT_SITE_DATA } from '../data/defaults';
import {
  EMAIL_REGEX,
  FIELD_LIMITS,
  type AboutContent,
  type ContactContent,
  type ContactMessage,
  type HomeContent,
  type Language,
  type MessageReply,
  type MessageStatus,
  type ProjectItem,
  type ProjectsMetaContent,
  type ResumeContent,
  type SiteData,
} from '../types';
import { auth, db, handleFirestoreError, OperationType } from './firebase';

function trimLimit(val: string, max: number): string {
  return val.trim().slice(0, max);
}

function safeUrl(val: string): string {
  const cleaned = val.trim().slice(0, FIELD_LIMITS.URL);
  if (
    cleaned === '' ||
    cleaned.startsWith('https://') ||
    cleaned.startsWith('http://') ||
    cleaned.startsWith('/src/assets/images/')
  ) {
    return cleaned;
  }
  return '';
}

export async function checkIsAdminUser(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (emailVerified && email && email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchSiteData(): Promise<{ data: SiteData; hasPersistedContent: boolean }> {
  const merged: SiteData = {
    home: DEFAULT_SITE_DATA.home,
    about: DEFAULT_SITE_DATA.about,
    resume: DEFAULT_SITE_DATA.resume,
    projectsMeta: DEFAULT_SITE_DATA.projectsMeta,
    contact: DEFAULT_SITE_DATA.contact,
    projects: DEFAULT_SITE_DATA.projects,
  };
  let hasPersistedContent = false;

  try {
    const contentSnap = await getDocs(query(collection(db, 'siteContent'), limit(10)));
    contentSnap.forEach((d) => {
      hasPersistedContent = true;
      const val = d.data();
      if (d.id === 'home') merged.home = val as HomeContent;
      if (d.id === 'about') merged.about = val as AboutContent;
      if (d.id === 'resume') merged.resume = val as ResumeContent;
      if (d.id === 'projectsMeta') merged.projectsMeta = val as ProjectsMetaContent;
      if (d.id === 'contact') merged.contact = val as ContactContent;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'siteContent');
  }

  try {
    const projSnap = await getDocs(
      query(collection(db, 'projects'), orderBy('order', 'asc'), limit(30))
    );
    if (!projSnap.empty) {
      hasPersistedContent = true;
      merged.projects = projSnap.docs.map((d) => ({
        ...(d.data() as Omit<ProjectItem, 'id'>),
        id: d.id,
      }));
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'projects');
  }

  return { data: merged, hasPersistedContent };
}

export async function saveHomeContent(input: HomeContent): Promise<void> {
  const payload = {
    eyebrowEn: trimLimit(input.eyebrowEn || 'PERSONAL RESUME', FIELD_LIMITS.SHORT_LABEL),
    nameFa: trimLimit(input.nameFa, FIELD_LIMITS.NAME),
    nameEn: trimLimit(input.nameEn, FIELD_LIMITS.NAME),
    roleFa: trimLimit(input.roleFa, FIELD_LIMITS.ROLE),
    roleEn: trimLimit(input.roleEn, FIELD_LIMITS.ROLE),
    introFa: trimLimit(input.introFa, FIELD_LIMITS.INTRO),
    introEn: trimLimit(input.introEn, FIELD_LIMITS.INTRO),
    resumeCtaFa: trimLimit(input.resumeCtaFa || 'دیدن رزومه', FIELD_LIMITS.SHORT_LABEL),
    resumeCtaEn: trimLimit(input.resumeCtaEn || 'View Resume', FIELD_LIMITS.SHORT_LABEL),
    projectsCtaFa: trimLimit(input.projectsCtaFa || 'دیدن پروژه‌ها', FIELD_LIMITS.SHORT_LABEL),
    projectsCtaEn: trimLimit(input.projectsCtaEn || 'View Projects', FIELD_LIMITS.SHORT_LABEL),
    aboutTeaserFa: trimLimit(input.aboutTeaserFa || input.introFa, FIELD_LIMITS.TEASER),
    aboutTeaserEn: trimLimit(input.aboutTeaserEn || input.introEn, FIELD_LIMITS.TEASER),
    moreAboutFa: trimLimit(input.moreAboutFa || 'بیشتر درباره من', FIELD_LIMITS.NAME),
    moreAboutEn: trimLimit(input.moreAboutEn || 'More about me', FIELD_LIMITS.NAME),
    focusItems: input.focusItems.slice(0, FIELD_LIMITS.MAX_FOCUS_ITEMS).map((item) => ({
      titleFa: trimLimit(item.titleFa, FIELD_LIMITS.TITLE),
      titleEn: trimLimit(item.titleEn, FIELD_LIMITS.TITLE),
      summaryFa: trimLimit(item.summaryFa, FIELD_LIMITS.INTRO_SHORT),
      summaryEn: trimLimit(item.summaryEn, FIELD_LIMITS.INTRO_SHORT),
    })),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'siteContent', 'home'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteContent/home');
  }
}

export async function saveAboutContent(input: AboutContent): Promise<void> {
  const payload = {
    eyebrowFa: trimLimit(input.eyebrowFa || 'معرفی', FIELD_LIMITS.SHORT_LABEL),
    eyebrowEn: trimLimit(input.eyebrowEn || 'INTRODUCTION', FIELD_LIMITS.SHORT_LABEL),
    titleFa: trimLimit(input.titleFa, FIELD_LIMITS.NAME),
    titleEn: trimLimit(input.titleEn, FIELD_LIMITS.NAME),
    paragraphsFa: input.paragraphsFa
      .slice(0, FIELD_LIMITS.MAX_PARAGRAPHS)
      .map((p) => trimLimit(p, FIELD_LIMITS.TEASER))
      .filter(Boolean),
    paragraphsEn: input.paragraphsEn
      .slice(0, FIELD_LIMITS.MAX_PARAGRAPHS)
      .map((p) => trimLimit(p, FIELD_LIMITS.TEASER))
      .filter(Boolean),
    principlesHeadingFa: trimLimit(input.principlesHeadingFa || 'شیوه کار', FIELD_LIMITS.NAME),
    principlesHeadingEn: trimLimit(input.principlesHeadingEn || 'How I Work', FIELD_LIMITS.NAME),
    principles: input.principles.slice(0, FIELD_LIMITS.MAX_PRINCIPLES).map((item) => ({
      titleFa: trimLimit(item.titleFa, FIELD_LIMITS.TITLE),
      titleEn: trimLimit(item.titleEn, FIELD_LIMITS.TITLE),
      bodyFa: trimLimit(item.bodyFa, FIELD_LIMITS.INTRO_SHORT),
      bodyEn: trimLimit(item.bodyEn, FIELD_LIMITS.INTRO_SHORT),
    })),
    toolsHeadingFa: trimLimit(input.toolsHeadingFa || 'ابزارها', FIELD_LIMITS.NAME),
    toolsHeadingEn: trimLimit(input.toolsHeadingEn || 'Tools', FIELD_LIMITS.NAME),
    tools: input.tools.slice(0, FIELD_LIMITS.MAX_TOOLS).map((item) => ({
      fa: trimLimit(item.fa, FIELD_LIMITS.SHORT_LABEL),
      en: trimLimit(item.en, FIELD_LIMITS.SHORT_LABEL),
    })),
    ctaHeadingFa: trimLimit(input.ctaHeadingFa || 'اگر پروژه‌ای در ذهن داری', FIELD_LIMITS.ROLE),
    ctaHeadingEn: trimLimit(input.ctaHeadingEn || 'Have a project in mind?', FIELD_LIMITS.ROLE),
    ctaButtonFa: trimLimit(input.ctaButtonFa || 'نوشتن پیام', FIELD_LIMITS.SHORT_LABEL),
    ctaButtonEn: trimLimit(input.ctaButtonEn || 'Write a Message', FIELD_LIMITS.SHORT_LABEL),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'siteContent', 'about'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteContent/about');
  }
}

export async function saveResumeContent(input: ResumeContent): Promise<void> {
  if (!EMAIL_REGEX.test(input.email.trim())) {
    throw new Error('INVALID_EMAIL');
  }
  const payload = {
    eyebrowFa: trimLimit(input.eyebrowFa || 'سوابق', FIELD_LIMITS.SHORT_LABEL),
    eyebrowEn: trimLimit(input.eyebrowEn || 'BACKGROUND', FIELD_LIMITS.SHORT_LABEL),
    titleFa: trimLimit(input.titleFa || 'رزومه', FIELD_LIMITS.NAME),
    titleEn: trimLimit(input.titleEn || 'Resume', FIELD_LIMITS.NAME),
    roleFa: trimLimit(input.roleFa, FIELD_LIMITS.ROLE),
    roleEn: trimLimit(input.roleEn, FIELD_LIMITS.ROLE),
    cityFa: trimLimit(input.cityFa, FIELD_LIMITS.CITY),
    cityEn: trimLimit(input.cityEn, FIELD_LIMITS.CITY),
    shortBioFa: trimLimit(input.shortBioFa, FIELD_LIMITS.INTRO),
    shortBioEn: trimLimit(input.shortBioEn, FIELD_LIMITS.INTRO),
    email: trimLimit(input.email, FIELD_LIMITS.EMAIL),
    expertise: input.expertise
      .slice(0, FIELD_LIMITS.MAX_EXPERTISE)
      .map((item) => ({
        fa: trimLimit(item.fa, FIELD_LIMITS.SHORT_LABEL),
        en: trimLimit(item.en, FIELD_LIMITS.SHORT_LABEL),
      }))
      .filter((i) => i.fa || i.en),
    languages: input.languages
      .slice(0, FIELD_LIMITS.MAX_LANGUAGES)
      .map((item) => ({
        fa: trimLimit(item.fa, FIELD_LIMITS.SHORT_LABEL),
        en: trimLimit(item.en, FIELD_LIMITS.SHORT_LABEL),
      }))
      .filter((i) => i.fa || i.en),
    experiences: input.experiences.slice(0, FIELD_LIMITS.MAX_EXPERIENCES).map((exp) => ({
      id: exp.id.replace(/[^a-zA-Z0-9_-]/g, '') || `exp-${Date.now()}`,
      year: trimLimit(exp.year, FIELD_LIMITS.YEAR),
      titleFa: trimLimit(exp.titleFa, FIELD_LIMITS.TITLE),
      titleEn: trimLimit(exp.titleEn, FIELD_LIMITS.TITLE),
      orgFa: trimLimit(exp.orgFa, FIELD_LIMITS.ROLE),
      orgEn: trimLimit(exp.orgEn, FIELD_LIMITS.ROLE),
      summaryFa: trimLimit(exp.summaryFa, FIELD_LIMITS.INTRO),
      summaryEn: trimLimit(exp.summaryEn, FIELD_LIMITS.INTRO),
    })),
    educations: input.educations.slice(0, FIELD_LIMITS.MAX_EDUCATIONS).map((edu) => ({
      id: edu.id.replace(/[^a-zA-Z0-9_-]/g, '') || `edu-${Date.now()}`,
      year: trimLimit(edu.year, FIELD_LIMITS.YEAR),
      degreeFa: trimLimit(edu.degreeFa, FIELD_LIMITS.TITLE),
      degreeEn: trimLimit(edu.degreeEn, FIELD_LIMITS.TITLE),
      schoolFa: trimLimit(edu.schoolFa, FIELD_LIMITS.ROLE),
      schoolEn: trimLimit(edu.schoolEn, FIELD_LIMITS.ROLE),
    })),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'siteContent', 'resume'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteContent/resume');
  }
}

export async function saveProjectsMetaContent(input: ProjectsMetaContent): Promise<void> {
  const payload = {
    titleFa: trimLimit(input.titleFa, FIELD_LIMITS.NAME),
    titleEn: trimLimit(input.titleEn, FIELD_LIMITS.NAME),
    introFa: trimLimit(input.introFa, FIELD_LIMITS.INTRO_SHORT),
    introEn: trimLimit(input.introEn, FIELD_LIMITS.INTRO_SHORT),
    categories: input.categories.slice(0, FIELD_LIMITS.MAX_CATEGORIES).map((c) => ({
      id: c.id.replace(/[^a-zA-Z0-9_-]/g, '') || 'general',
      labelFa: trimLimit(c.labelFa, FIELD_LIMITS.SHORT_LABEL),
      labelEn: trimLimit(c.labelEn, FIELD_LIMITS.SHORT_LABEL),
    })),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'siteContent', 'projectsMeta'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteContent/projectsMeta');
  }
}

export async function saveContactContent(input: ContactContent): Promise<void> {
  if (!EMAIL_REGEX.test(input.email.trim())) {
    throw new Error('INVALID_EMAIL');
  }
  const payload = {
    eyebrowFa: trimLimit(input.eyebrowFa || 'ارتباط', FIELD_LIMITS.SHORT_LABEL),
    eyebrowEn: trimLimit(input.eyebrowEn || 'GET IN TOUCH', FIELD_LIMITS.SHORT_LABEL),
    titleFa: trimLimit(input.titleFa, FIELD_LIMITS.NAME),
    titleEn: trimLimit(input.titleEn, FIELD_LIMITS.NAME),
    introFa: trimLimit(input.introFa, FIELD_LIMITS.INTRO),
    introEn: trimLimit(input.introEn, FIELD_LIMITS.INTRO),
    email: trimLimit(input.email, FIELD_LIMITS.EMAIL),
    linkedinLabel: trimLimit(input.linkedinLabel || 'LinkedIn', 100),
    linkedinUrl: safeUrl(input.linkedinUrl || ''),
    githubLabel: trimLimit(input.githubLabel || 'GitHub', 100),
    githubUrl: safeUrl(input.githubUrl || ''),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'siteContent', 'contact'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteContent/contact');
  }
}

export async function saveProject(project: ProjectItem, isNew: boolean): Promise<void> {
  const cleanId = project.id.replace(/[^a-zA-Z0-9_-]/g, '') || `project-${Date.now()}`;
  const ref = doc(db, 'projects', cleanId);
  const base = {
    order: Math.min(1000, Math.max(0, Number(project.order) || 1)),
    featured: Boolean(project.featured),
    categoryId: project.categoryId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, FIELD_LIMITS.CATEGORY_ID) || 'invention',
    categoryLabelFa: trimLimit(project.categoryLabelFa, FIELD_LIMITS.SHORT_LABEL),
    categoryLabelEn: trimLimit(project.categoryLabelEn, FIELD_LIMITS.SHORT_LABEL),
    year: trimLimit(project.year, FIELD_LIMITS.YEAR),
    codeLabel: trimLimit(project.codeLabel, FIELD_LIMITS.CODE_LABEL),
    imageUrl: safeUrl(project.imageUrl || ''),
    titleFa: trimLimit(project.titleFa, FIELD_LIMITS.TITLE),
    titleEn: trimLimit(project.titleEn, FIELD_LIMITS.TITLE),
    outcomeFa: trimLimit(project.outcomeFa, FIELD_LIMITS.OUTCOME),
    outcomeEn: trimLimit(project.outcomeEn, FIELD_LIMITS.OUTCOME),
    descriptionFa: trimLimit(project.descriptionFa || '', FIELD_LIMITS.DESCRIPTION),
    descriptionEn: trimLimit(project.descriptionEn || '', FIELD_LIMITS.DESCRIPTION),
    awardFa: trimLimit(project.awardFa || '', FIELD_LIMITS.AWARD),
    awardEn: trimLimit(project.awardEn || '', FIELD_LIMITS.AWARD),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(ref, { ...base, createdAt: serverTimestamp() });
    } else {
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await updateDoc(ref, base);
      } else {
        await setDoc(ref, { ...base, createdAt: serverTimestamp() });
      }
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `projects/${cleanId}`);
  }
}

export async function removeProject(projectId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${projectId}`);
  }
}

export async function seedInitialContentToFirestore(): Promise<void> {
  await saveHomeContent(DEFAULT_SITE_DATA.home);
  await saveAboutContent(DEFAULT_SITE_DATA.about);
  await saveResumeContent(DEFAULT_SITE_DATA.resume);
  await saveProjectsMetaContent(DEFAULT_SITE_DATA.projectsMeta);
  await saveContactContent(DEFAULT_SITE_DATA.contact);
  for (const project of DEFAULT_SITE_DATA.projects) {
    await saveProject(project, true);
  }
}

export async function submitContactMessage(params: {
  senderName: string;
  senderEmail: string;
  language: Language;
  body: string;
}): Promise<string> {
  const senderEmail = trimLimit(params.senderEmail, FIELD_LIMITS.EMAIL);
  if (!EMAIL_REGEX.test(senderEmail)) {
    throw new Error('INVALID_EMAIL');
  }
  const senderName = trimLimit(params.senderName, FIELD_LIMITS.ROLE);
  const body = trimLimit(params.body, FIELD_LIMITS.MESSAGE_BODY);
  if (!senderName || !body) {
    throw new Error('MISSING_FIELDS');
  }

  const newRef = doc(collection(db, 'messages'));
  try {
    await setDoc(newRef, {
      senderName,
      senderEmail,
      language: params.language,
      body,
      status: 'unread',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return newRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'messages');
  }
}

export async function fetchMessages(): Promise<ContactMessage[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'messages'), orderBy('createdAt', 'desc'), limit(50))
    );
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<ContactMessage, 'id'>),
      id: d.id,
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'messages');
  }
}

export async function updateMessageStatus(messageId: string, status: MessageStatus): Promise<void> {
  try {
    await updateDoc(doc(db, 'messages', messageId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `messages/${messageId}`);
  }
}

export async function fetchMessageReplies(messageId: string): Promise<MessageReply[]> {
  try {
    const snap = await getDocs(
      query(
        collection(db, 'messages', messageId, 'replies'),
        orderBy('createdAt', 'asc'),
        limit(50)
      )
    );
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<MessageReply, 'id'>),
      id: d.id,
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `messages/${messageId}/replies`);
  }
}

export async function sendMessageReply(messageId: string, replyBody: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('UNAUTHENTICATED');

  const body = trimLimit(replyBody, FIELD_LIMITS.MESSAGE_BODY);
  if (!body) throw new Error('EMPTY_REPLY');

  const batch = writeBatch(db);
  const replyRef = doc(collection(db, 'messages', messageId, 'replies'));
  const msgRef = doc(db, 'messages', messageId);

  batch.set(replyRef, {
    body,
    authorUid: user.uid,
    authorName: trimLimit(user.displayName || user.email || 'Admin', FIELD_LIMITS.ROLE),
    createdAt: serverTimestamp(),
  });
  batch.update(msgRef, {
    status: 'replied',
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `messages/${messageId}/replies`);
  }
}
