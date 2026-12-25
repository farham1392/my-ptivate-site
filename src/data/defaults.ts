import type { SiteData } from '../types';

export const ADMIN_EMAIL = 'fatemehzamani5697@gmail.com';

export const DEFAULT_SITE_DATA: SiteData = {
  home: {
    eyebrowEn: 'PERSONAL RESUME',
    nameFa: 'فرهام',
    nameEn: 'Farham',
    roleFa: 'مخترع و پژوهشگر',
    roleEn: 'Inventor & Researcher',
    introFa:
      'مخترع، عضو انجمن بین‌المللی مخترعین و برگزیده رقابت‌های علمی و اختراعات در سوئیس، ترکیه و جشنواره علمی پژوهشی.',
    introEn:
      'Inventor, member of the International Inventors Association, and award-winner in Switzerland, Turkey, and provincial astronomy research.',
    resumeCtaFa: 'دیدن رزومه',
    resumeCtaEn: 'View Resume',
    projectsCtaFa: 'دیدن پروژه‌ها',
    projectsCtaEn: 'View Projects',
    aboutTeaserFa:
      'عضو انجمن بین‌المللی مخترعین هستم و در مسابقات مخترعین سوئیس مدال طلا و در مسابقات 1i1w ترکیه مدال برنز کسب کرده‌ام. همچنین در جشنواره علمی پژوهشی در بخش نجوم رتبه اول استان را به دست آورده‌ام.',
    aboutTeaserEn:
      'I am a member of the International Inventors Association, a gold medalist at the Swiss Inventors Competition, and a bronze medalist at the 1i1w Competition in Turkey. I also earned first place in the province in Astronomy at the Scientific & Research Festival.',
    moreAboutFa: 'بیشتر درباره من',
    moreAboutEn: 'More about me',
    focusItems: [
      {
        titleFa: 'مسابقات مخترعین سوئیس',
        titleEn: 'Swiss Inventors Competition',
        summaryFa: 'کسب مدال طلا در مسابقات بین‌المللی مخترعین سوئیس.',
        summaryEn: 'Gold medalist at the Swiss Inventors Competition.',
      },
      {
        titleFa: 'مسابقات 1i1w ترکیه',
        titleEn: '1i1w Turkey Competition',
        summaryFa: 'کسب مدال برنز در مسابقات بین‌المللی 1i1w ترکیه.',
        summaryEn: 'Bronze medalist at the 1i1w Competition in Turkey.',
      },
      {
        titleFa: 'نجوم و پژوهش علمی',
        titleEn: 'Astronomy & Research',
        summaryFa:
          'رتبه اول استان در جشنواره علمی پژوهشی بخش نجوم و عضو انجمن بین‌المللی مخترعین.',
        summaryEn:
          'First place provincially in Astronomy at the Scientific & Research Festival and member of the International Inventors Association.',
      },
    ],
  },
  about: {
    eyebrowFa: 'معرفی',
    eyebrowEn: 'INTRODUCTION',
    titleFa: 'درباره من',
    titleEn: 'About',
    paragraphsFa: [
      'من فرهام هستم، مخترع و پژوهشگر و عضو انجمن بین‌المللی مخترعین.',
      'در مسابقات مخترعین سوئیس موفق به کسب مدال طلا شدم و در مسابقات بین‌المللی 1i1w ترکیه مدال برنز را به دست آوردم.',
      'در جشنواره علمی پژوهشی در بخش نجوم رتبه یک استان را کسب کردم و تمرکز من بر ایده‌پردازی علمی و تبدیل پژوهش به طرح‌های کاربردی است.',
      'به پژوهش در حوزه نجوم، فناوری‌های نو و حضور در رقابت‌های علمی بین‌المللی علاقه‌مندم.',
    ],
    paragraphsEn: [
      'I am Farham, an inventor, researcher, and member of the International Inventors Association.',
      'I won the gold medal at the Swiss Inventors Competition and earned the bronze medal at the 1i1w Competition in Turkey.',
      'I also achieved first place in the province in Astronomy at the Scientific & Research Festival, focusing on turning scientific ideas into practical inventions.',
      'My work centers on astronomy, applied scientific research, and international invention competitions.',
    ],
    principlesHeadingFa: 'شیوه کار',
    principlesHeadingEn: 'How I Work',
    principles: [
      {
        titleFa: 'مشاهده دقیق مسئله',
        titleEn: 'Close Observation',
        bodyFa:
          'هر اختراع را با بررسی دقیق نیاز واقعی و اندازه‌گیری داده‌های میدانی آغاز می‌کنم.',
        bodyEn:
          'Every invention begins by observing a real physical bottleneck and measuring baseline data.',
      },
      {
        titleFa: 'نمونه‌سازی سریع و آزمون',
        titleEn: 'Iterative Prototyping',
        bodyFa:
          'ایده‌ها را در قالب نمونه‌های کارآمد می‌سازم و با آزمون‌های تکرارپذیر اصلاح می‌کنم.',
        bodyEn:
          'I move quickly from sketches to testable hardware rigs, refining geometry through repeatable trials.',
      },
      {
        titleFa: 'مستندسازی علمی شفاف',
        titleEn: 'Clear Documentation',
        bodyFa:
          'یافته‌های پژوهشی و نتایج داوری را با دقت مستند می‌کنم تا قابلیت بازتولید داشته باشند.',
        bodyEn:
          'Research notes, optical logs, and jury reports are structured clearly so every result stays reproducible.',
      },
    ],
    toolsHeadingFa: 'ابزارها',
    toolsHeadingEn: 'Tools',
    tools: [
      { fa: 'طراحی سه‌بعدی (CAD)', en: '3D CAD Modeling' },
      { fa: 'اپتیک و طیف‌سنجی', en: 'Optics & Spectroscopy' },
      { fa: 'میکروکنترلرها', en: 'Microcontrollers' },
      { fa: 'تحلیل داده‌های نجومی', en: 'Astronomical Data Analysis' },
      { fa: 'نمونه‌سازی الکترونیکی', en: 'Electronic Prototyping' },
      { fa: 'تلسکوپ و رصد میدانی', en: 'Field Telescopy' },
    ],
    ctaHeadingFa: 'اگر پروژه‌ای در ذهن داری',
    ctaHeadingEn: 'Have a project in mind?',
    ctaButtonFa: 'نوشتن پیام',
    ctaButtonEn: 'Write a Message',
  },
  resume: {
    eyebrowFa: 'سوابق',
    eyebrowEn: 'BACKGROUND',
    titleFa: 'رزومه',
    titleEn: 'Resume',
    roleFa: 'مخترع و پژوهشگر',
    roleEn: 'Inventor & Researcher',
    cityFa: 'ایران',
    cityEn: 'Iran',
    shortBioFa:
      'مخترع، عضو انجمن بین‌المللی مخترعین و برگزیده مدال طلا در سوئیس، مدال برنز در ترکیه و رتبه اول استان در پژوهش نجوم.',
    shortBioEn:
      'Inventor, member of the International Inventors Association, gold medalist in Switzerland, bronze medalist in Turkey, and first-place provincial astronomy researcher.',
    email: 'farhamzamani9287@gmail.com',
    expertise: [
      { fa: 'اختراع و نمونه‌سازی', en: 'Invention & Prototyping' },
      { fa: 'پژوهش علمی', en: 'Scientific Research' },
      { fa: 'نجوم', en: 'Astronomy' },
      { fa: 'رقابت‌های بین‌المللی', en: 'International Competitions' },
    ],
    languages: [
      { fa: 'فارسی', en: 'Persian' },
      { fa: 'انگلیسی', en: 'English' },
    ],
    experiences: [
      {
        id: 'exp-swiss',
        year: '2024',
        titleFa: 'مدال طلای اختراعات',
        titleEn: 'Gold Medal in Invention',
        orgFa: 'مسابقات مخترعین سوئیس',
        orgEn: 'Swiss Inventors Competition',
        summaryFa:
          'کسب مدال طلا در مسابقات بین‌المللی مخترعین سوئیس و عضویت در انجمن بین‌المللی مخترعین.',
        summaryEn:
          'Awarded the gold medal at the Swiss Inventors Competition and inducted as a member of the International Inventors Association.',
      },
      {
        id: 'exp-turkey',
        year: '2023',
        titleFa: 'مدال برنز',
        titleEn: 'Bronze Medal',
        orgFa: 'مسابقات بین‌المللی 1i1w ترکیه',
        orgEn: '1i1w Competition, Turkey',
        summaryFa:
          'حضور در مسابقات بین‌المللی 1i1w ترکیه و کسب مدال برنز در بخش اختراعات.',
        summaryEn:
          'Competed in the international 1i1w Competition in Turkey and earned the bronze medal.',
      },
      {
        id: 'exp-astronomy',
        year: '2022',
        titleFa: 'رتبه یک استان در بخش نجوم',
        titleEn: 'First Place in Province — Astronomy',
        orgFa: 'جشنواره علمی پژوهشی',
        orgEn: 'Scientific & Research Festival',
        summaryFa:
          'کسب رتبه اول استان در بخش نجوم جشنواره علمی پژوهشی.',
        summaryEn:
          'Achieved first place in the province in the Astronomy category at the Scientific & Research Festival.',
      },
    ],
    educations: [
      {
        id: 'edu-1',
        year: '2021 – 2025',
        degreeFa: 'پژوهش‌های علمی و نجوم کاربردی',
        degreeEn: 'Applied Scientific Research & Astronomy',
        schoolFa: 'مرکز پژوهش‌های دانش‌آموزی و انجمن بین‌المللی مخترعین',
        schoolEn: 'Youth Research Center & International Inventors Association',
      },
    ],
  },
  projectsMeta: {
    titleFa: 'پروژه‌ها',
    titleEn: 'Projects',
    introFa:
      'گزیده‌ای از اختراعات ثبت‌شده، نمونه‌های اولیه مهندسی و پژوهش‌های نجومی.',
    introEn:
      'A curated selection of patented inventions, engineered prototypes, and observational astronomy studies.',
    categories: [
      { id: 'invention', labelFa: 'اختراع', labelEn: 'Invention' },
      { id: 'astronomy', labelFa: 'نجوم', labelEn: 'Astronomy' },
      { id: 'research', labelFa: 'پژوهش علمی', labelEn: 'Research' },
    ],
  },
  contact: {
    eyebrowFa: 'ارتباط',
    eyebrowEn: 'GET IN TOUCH',
    titleFa: 'تماس با من',
    titleEn: 'Contact',
    introFa:
      'برای همکاری‌های پژوهشی، طرح‌های اختراع یا گفت‌وگو درباره پروژه‌های علمی می‌توانید از طریق ایمیل یا فرم زیر پیام بفرستید.',
    introEn:
      'For research collaborations, invention projects, or scientific inquiries, feel free to reach out by email or via the form.',
    email: 'farhamzamani9287@gmail.com',
    linkedinLabel: 'LinkedIn',
    linkedinUrl: 'https://linkedin.com',
    githubLabel: 'GitHub',
    githubUrl: 'https://github.com',
  },
  projects: [
    {
      id: 'project-01',
      order: 1,
      featured: true,
      categoryId: 'invention',
      categoryLabelFa: 'اختراع',
      categoryLabelEn: 'Invention',
      year: '2024',
      codeLabel: 'PROJECT 01',
      imageUrl: '/src/assets/images/project_solar_tracker_1798228090302.jpg',
      titleFa: 'ردیاب خورشیدی دو‌محوره هوشمند',
      titleEn: 'Dual-Axis Optical Solar Tracker',
      outcomeFa:
        'افزایش ۳۴ درصدی بازده دریافت تابش خورشیدی با حسگر اپتیکی دقیق و مصرف انرژی ناچیز.',
      outcomeEn:
        'Increased solar irradiance capture by 34% using a low-power dual-axis optical feedback head.',
      descriptionFa:
        'این سامانه با ترکیب چهار حسگر نوری کالیبره‌شده و کنترل مکانیکی کم‌مصرف، زاویه تابش خورشید را حتی در شرایط نیمه‌ابری پیگیری می‌کند. ساختار سبک و مقاوم آن برای محیط‌های آموزشی، ایستگاه‌های هواشناسی دورافتاده و سامانه‌های خورشیدی کوچک طراحی شده است.',
      descriptionEn:
        'Combining four calibrated photodiode quadrants with a low-friction gear head, this tracker maintains alignment under shifting haze and partial cloud cover. Built for field weather stations and compact renewable installations.',
      awardFa: 'مدال طلا — مسابقات مخترعین سوئیس',
      awardEn: 'Gold Medal — Swiss Inventors Competition',
    },
    {
      id: 'project-02',
      order: 2,
      featured: true,
      categoryId: 'astronomy',
      categoryLabelFa: 'نجوم',
      categoryLabelEn: 'Astronomy',
      year: '2024',
      codeLabel: 'PROJECT 02',
      imageUrl: '/src/assets/images/project_spectro_dome_1798228090382.jpg',
      titleFa: 'طیف‌سنج فشرده رصدهای آموزشی',
      titleEn: 'Compact Field Spectrograph',
      outcomeFa:
        'طراحی طیف‌سنج سبک با منشور شیشه‌ای برای ثبت خطوط جذبی ستارگان روشن در رصدهای میدانی.',
      outcomeEn:
        'Portable brass-and-prism spectrograph calibrated to resolve bright stellar absorption lines in field sessions.',
      descriptionFa:
        'برای ساده‌سازی آموزش طیف‌سنجی در رصدخانه‌های کوچک، این دستگاه با حداقل نیاز به تنظیم مجدد ساخته شده و مستقیماً روی چشمی تلسکوپ‌های متداول سوار می‌شود.',
      descriptionEn:
        'Engineered to make optical spectroscopy accessible for small observatories, the instrument clamps directly onto standard eyepieces with repeatable slit calibration.',
      awardFa: 'رتبه اول استان — جشنواره علمی پژوهشی',
      awardEn: 'First Place Provincially — Scientific & Research Festival',
    },
    {
      id: 'project-03',
      order: 3,
      featured: false,
      categoryId: 'invention',
      categoryLabelFa: 'اختراع',
      categoryLabelEn: 'Invention',
      year: '2023',
      codeLabel: 'PROJECT 03',
      imageUrl: '/src/assets/images/project_water_harvester_1798228092376.jpg',
      titleFa: 'سامانه برداشت رطوبت جوی غیرفعال',
      titleEn: 'Passive Dew Condensation Unit',
      outcomeFa:
        'تولید آب مقطر از رطوبت شبانه با طراحی پره‌های تیتانیومی و مبدل حرارتی بدون برق.',
      outcomeEn:
        'Harvests night-time atmospheric moisture using passive ribbed radiator fins and copper condenser coils.',
      descriptionFa:
        'این طرح برای مناطق خشک و کم‌آب توسعه داده شده و با بهره‌گیری از اختلاف دمای شب و روز، بخار آب هوا را روی سطوح مهندسی‌شده تقطیر و در مخزن شیشه‌ای جمع‌آوری می‌کند.',
      descriptionEn:
        'Designed for arid regions, the stacked passive radiator exploits diurnal temperature drops to condense atmospheric vapor into a sealed borosilicate collector.',
      awardFa: 'مدال برنز — مسابقات 1i1w ترکیه',
      awardEn: 'Bronze Medal — 1i1w Competition, Turkey',
    },
    {
      id: 'project-04',
      order: 4,
      featured: false,
      categoryId: 'astronomy',
      categoryLabelFa: 'نجوم',
      categoryLabelEn: 'Astronomy',
      year: '2023',
      codeLabel: 'PROJECT 04',
      imageUrl: '/src/assets/images/project_lunar_mount_1798228093017.jpg',
      titleFa: 'مجموعه دنده استوایی دقیق',
      titleEn: 'Vernier Equatorial Gear Mount',
      outcomeFa:
        'کاهش خطای پیگیری حرکت سماوی در عکاسی نجومی نوردهی بلند تا کمتر از ۲ ثانیه قوسی.',
      outcomeEn:
        'Reduced periodic tracking drift for long-exposure lunar and deep-sky imaging below 2 arcseconds.',
      descriptionFa:
        'مکانیزم چرخ‌دنده برنجی با حلقه مدرج ورنیه که امکان هم‌راستایی سریع محور قطبی و تنظیم بسیار نرم سرعت حرکت ستاره‌ای را فراهم می‌کند.',
      descriptionEn:
        'A machined brass gear train paired with an engraved right-ascension vernier ring enabling repeatable polar alignment and smooth sidereal drive.',
      awardFa: '',
      awardEn: '',
    },
    {
      id: 'project-05',
      order: 5,
      featured: false,
      categoryId: 'research',
      categoryLabelFa: 'پژوهش علمی',
      categoryLabelEn: 'Research',
      year: '2022',
      codeLabel: 'PROJECT 05',
      imageUrl: '/src/assets/images/project_acoustics_chamber_1798228093497.jpg',
      titleFa: 'آرایه فراصوت آزمایشگاهی',
      titleEn: 'Hexagonal Acoustic Transducer Array',
      outcomeFa:
        'مطالعه الگوی امواج ایستاده فراصوت برای تعلیق ذرات سبک در آزمایشگاه فیزیک.',
      outcomeEn:
        'Experimental mapping of standing ultrasonic wave nodes for contactless micro-particle positioning.',
      descriptionFa:
        'پژوهش تجربی پیرامون فازبندی آرایه شش‌ضلعی مبدل‌های ۴۰ کیلوهرتز و بررسی پایداری نقاط گرهی در دما و رطوبت‌های مختلف محیطی.',
      descriptionEn:
        'An empirical study on phase-offset tuning across a hexagonal 40 kHz transducer cluster to evaluate node stability under ambient thermal variation.',
      awardFa: '',
      awardEn: '',
    },
    {
      id: 'project-06',
      order: 6,
      featured: false,
      categoryId: 'research',
      categoryLabelFa: 'پژوهش علمی',
      categoryLabelEn: 'Research',
      year: '2022',
      codeLabel: 'PROJECT 06',
      imageUrl: '/src/assets/images/project_star_atlas_1798228092549.jpg',
      titleFa: 'اطلس ارتفاع و مختصات آسمان شب',
      titleEn: 'Archival Sky Elevation Atlas',
      outcomeFa:
        'مجموعه نقشه‌ها و جداول محاسباتی برای برآورد آلودگی نوری و برنامه‌ریزی رصدهای فصلی.',
      outcomeEn:
        'Field charting system combining hand-drawn elevation rings with seasonal light-pollution logs.',
      descriptionFa:
        'مستندسازی پیوسته شفافیت آسمان و زمان‌های بهینه رصد صورت‌های فلکی در چهار فصل با استفاده از ابزارهای ترسیم نجومی کلاسیک و ثبت داده دیجیتال.',
      descriptionEn:
        'A year-long observational notebook pairing classical brass drafting dividers with digital sky-brightness logs to schedule clear seasonal observing windows.',
      awardFa: '',
      awardEn: '',
    },
  ],
};
