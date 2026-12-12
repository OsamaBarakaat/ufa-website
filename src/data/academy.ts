export interface ProgramScheduleItem {
  day: string;
  dayAr: string;
  time: string;
  level: string;
  levelAr: string;
}

export interface Program {
  slug: string;
  priority: number;
  name: string;
  nameAr: string;
  eyebrow: string;
  eyebrowAr: string;
  tagline: string;
  taglineAr: string;
  shortDescription: string;
  shortDescriptionAr: string;
  fullDescription: string;
  fullDescriptionAr: string;
  image: string;
  ageOrFocus: string;
  ageOrFocusAr: string;
  intensity: string;
  intensityAr: string;
  leadCoach: string;
  leadCoachAr: string;
  benefits: string[];
  benefitsAr: string[];
  classStructure: {
    phase: string;
    phaseAr: string;
    duration: string;
    details: string;
    detailsAr: string;
  }[];
  schedule: ProgramScheduleItem[];
}

export interface TeamSlide {
  id: string;
  name: string;
  nameAr: string;
  discipline: string;
  disciplineAr: string;
  image: string;
}

export const ACADEMY_INFO = {
  name: "UFA Academy",
  nameAr: "أكاديمية UFA",
  fullName: "Ultimate Fight Academy",
  tagline: "UNLEASH YOUR WARRIOR",
  taglineAr: "أطلق العنان للمقاتل بداخلك",
  logoPath: "/images/ufa-logo.jpg",
  introVideoPath: "/videos/intro1.mp4",
  introVideoPoster: "/images/ufa.jpg",
  location: "6 of October City Club - Gate 7",
  locationAr: "نادي مدينة 6 أكتوبر - بوابة 7",
  mobile: "01032858805",
  instagramUrl:
    "https://www.instagram.com/ufaegy?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==",
  instagramHandle: "@ufaegy",
  heroVideoReelUrl: "https://www.instagram.com/p/DSQzBSuAqIO/?hl=ar",
  hours: "Sat – Thu: 10:00 AM – 10:30 PM | Fri: 2:00 PM – 9:00 PM",
  hoursAr: "السبت – الخميس: 10:00 ص – 10:30 م | الجمعة: 2:00 م – 9:00 م",
};

/**
 * Programs ordered by academy priority:
 * 1. Kids -> 2. MMA -> 3. Kickboxing -> 4. Boxing -> 5. Jiu-Jitsu -> 6. Ladies
 */
export const PROGRAMS: Program[] = [
  {
    slug: "kids",
    priority: 1,
    name: "Kids",
    nameAr: "الأطفال",
    eyebrow: "01 — KIDS",
    eyebrowAr: "01 — الأطفال",
    tagline: "Discipline. Confidence. Real Self-Defense.",
    taglineAr: "انضباط. ثقة بالنفس. دفاع حقيقي عن النفس.",
    shortDescription:
      "Structured youth martial arts building focus, coordination, and bully-proof confidence.",
    shortDescriptionAr:
      "برنامج فنون قتالية متكامل للأطفال لبناء التركيز واللياقة والثقة بالنفس في بيئة آمنة.",
    fullDescription:
      "Designed for ages 5 to 14, UFA Kids blends age-appropriate MMA striking, wrestling balance, and Jiu-Jitsu control. Young athletes learn discipline, respect, and real self-defense under direct supervision.",
    fullDescriptionAr:
      "مصمم للأعمار من 5 إلى 14 سنة، يجمع برنامج أطفال UFA بين الضربات الأساسية والمصارعة والسيطرة الأرضية لتنمية الانضباط والاحترام والدفاع عن النفس.",
    image: "/images/kids.jpg",
    ageOrFocus: "Ages 5 – 14",
    ageOrFocusAr: "من 5 إلى 14 سنة",
    intensity: "Structured & Safe",
    intensityAr: "منظم وآمن",
    leadCoach: "Coach Agamy (Co-Founder)",
    leadCoachAr: "كابتن عجمي (الشريك المؤسس)",
    benefits: [
      "Real-world self-defense & anti-bullying confidence",
      "Improved focus, listening, and athletic coordination",
      "Safe, supervised pad work and grappling drills",
      "Pathway to youth competitions",
    ],
    benefitsAr: [
      "دفاع حقيقي عن النفس وثقة ضد التنمر",
      "تطوير التركيز والانضباط والتوافق العضلي",
      "تدريبات آمنة وتحت إشراف مباشر",
      "إعداد للمشاركة في بطولات الناشئين",
    ],
    classStructure: [
      {
        phase: "01. Athletic Warm-Up & Footwork",
        phaseAr: "01. الإحماء الحركي والقدمين",
        duration: "15 MIN",
        details: "Mobility, balance drills, and foundational stance mechanics.",
        detailsAr: "تمارين مرونة وتوازن وأساسيات الوقفة القتالية.",
      },
      {
        phase: "02. Technical Striking & Grappling",
        phaseAr: "02. التكنيك والسيطرة",
        duration: "25 MIN",
        details: "Clean combinations on pads paired with takedown defense and mat control.",
        detailsAr: "مجموعات لكم وركل على البادز مع أساسيات الإسقاط والسيطرة.",
      },
      {
        phase: "03. Partner Drills & Discipline Huddle",
        phaseAr: "03. تدريبات ثنائية وكلمة ختامية",
        duration: "15 MIN",
        details: "Situational drills and mat-side character reinforcement.",
        detailsAr: "تطبيقات عملية وتأكيد قيم الاحترام والالتزام.",
      },
    ],
    schedule: [
      { day: "Sunday", dayAr: "الأحد", time: "4:30 PM – 5:30 PM", level: "Ages 5–9", levelAr: "5–9 سنوات" },
      { day: "Tuesday", dayAr: "الثلاثاء", time: "4:30 PM – 5:30 PM", level: "Ages 10–14", levelAr: "10–14 سنة" },
      { day: "Thursday", dayAr: "الخميس", time: "4:30 PM – 5:30 PM", level: "All Kids", levelAr: "جميع الأعمار" },
    ],
  },
  {
    slug: "mma",
    priority: 2,
    name: "MMA",
    nameAr: "فنون القتال المختلطة MMA",
    eyebrow: "02 — MMA",
    eyebrowAr: "02 — MMA",
    tagline: "Complete Combat. Cage-Tested Systems.",
    taglineAr: "قتال متكامل. أنظمة مجربة داخل القفص.",
    shortDescription:
      "Seamless integration of striking, cage wrestling, and submissions for fighters and dedicated athletes.",
    shortDescriptionAr:
      "دمج متكامل بين الضربات والمصارعة والإخضاع للمقاتلين والرياضيين الطموحين.",
    fullDescription:
      "Our MMA program unifies striking, freestyle wrestling, and Brazilian Jiu-Jitsu into one cohesive combat system built on live drilling, cage control, and championship conditioning.",
    fullDescriptionAr:
      "يوحد برنامج MMA بين الملاكمة والكيك بوكسينج والمصارعة والجوجيتسو البرازيلية في نظام قتالي متكامل يركز على التحكم في القفص واللياقة القتالية.",
    image: "/images/mma.jpg",
    ageOrFocus: "Teens 15+ & Adults",
    ageOrFocusAr: "شباب 15+ وكبار",
    intensity: "High Intensity",
    intensityAr: "شدة عالية",
    leadCoach: "Coach Agamy & Team",
    leadCoachAr: "كابتن عجمي والفريق",
    benefits: [
      "Unified striking-to-takedown transitions",
      "Cage wall wrestling & ground control",
      "Submission offense & defense",
      "Fight-camp conditioning",
    ],
    benefitsAr: [
      "الربط السلس بين الضربات والإسقاط",
      "مصارعة القفص والسيطرة الأرضية",
      "الهجوم والدفاع بحركات الإخضاع",
      "لياقة وتجهيز معسكرات القتال",
    ],
    classStructure: [
      {
        phase: "01. Combat Conditioning",
        phaseAr: "01. الإعداد البدني القتالي",
        duration: "15 MIN",
        details: "Wrestling shots, sprawls, and shadowboxing.",
        detailsAr: "حركات المصارعة والدخول والدفاع والقتال الوهمي.",
      },
      {
        phase: "02. Integrated MMA Technique",
        phaseAr: "02. تكنيك MMA المتكامل",
        duration: "35 MIN",
        details: "Chaining strikes into takedowns, cage-pinning, and submissions.",
        detailsAr: "ربط اللكمات بالإسقاط والسيطرة والإخضاع.",
      },
      {
        phase: "03. Positional Sparring",
        phaseAr: "03. سبارينج تكتيكي",
        duration: "25 MIN",
        details: "Controlled live rounds from the cage wall and open mat.",
        detailsAr: "جولات تطبيقية محكومة من القفص والبساط.",
      },
    ],
    schedule: [
      { day: "Saturday", dayAr: "السبت", time: "7:00 PM – 8:30 PM", level: "All Levels", levelAr: "جميع المستويات" },
      { day: "Monday", dayAr: "الإثنين", time: "7:30 PM – 9:00 PM", level: "MMA Drilling", levelAr: "تكنيك MMA" },
      { day: "Wednesday", dayAr: "الأربعاء", time: "7:30 PM – 9:00 PM", level: "Fight Team", levelAr: "فريق القتال" },
    ],
  },
  {
    slug: "kickboxing",
    priority: 3,
    name: "Kickboxing",
    nameAr: "كيك بوكسينج",
    eyebrow: "03 — KICKBOXING",
    eyebrowAr: "03 — كيك بوكسينج",
    tagline: "Explosive Power. Razor-Sharp Timing.",
    taglineAr: "قوة انفجارية. توقيت دقيق.",
    shortDescription:
      "K-1 and Dutch-style kickboxing combining crisp hands, heavy kicks, and relentless footwork.",
    shortDescriptionAr:
      "تدريب كيك بوكسينج بأسلوب K-1 يجمع بين سرعة اللكمات وقوة الركلات وحركة القدمين.",
    fullDescription:
      "Built for power, speed, and endurance, UFA Kickboxing teaches authentic stand-up fighting mechanics, distance control, and heavy Thai pad rounds.",
    fullDescriptionAr:
      "مصمم لبناء القوة والسرعة والتحمل، يعلم برنامج الكيك بوكسينج ميكانيكا القتال الواقف والتحكم في المسافة وجولات البادز المكثفة.",
    image: "/images/program-kickboxing.jpg",
    ageOrFocus: "All Skill Levels",
    ageOrFocusAr: "جميع المستويات",
    intensity: "High Cardio & Power",
    intensityAr: "لياقة وقوة عالية",
    leadCoach: "Coach Mostafa Nasser",
    leadCoachAr: "كابتن مصطفى ناصر",
    benefits: [
      "Authentic K-1 & Dutch combination mechanics",
      "Full-body conditioning and explosive leg power",
      "Defensive shell, parrying, and kick checking",
      "Heavy bag & Thai pad rounds",
    ],
    benefitsAr: [
      "توليفات K-1 الهجومية والدفاعية",
      "حرق دهون وقوة انفجارية شاملة",
      "دفاعات الصد والمراوغة وصد الركلات",
      "جولات بادز وأكياس ثقيلة",
    ],
    classStructure: [
      {
        phase: "01. Rhythm & Shadowboxing",
        phaseAr: "01. الإيقاع والقتال الوهمي",
        duration: "15 MIN",
        details: "Footwork, angles, and hip mobility for high kicks.",
        detailsAr: "حركة القدمين والزوايا وتهيئة الورك للركلات.",
      },
      {
        phase: "02. Pad & Bag Combinations",
        phaseAr: "02. تدريبات البادز والأكياس",
        duration: "35 MIN",
        details: "Structured 3-to-5 strike combos ending in heavy kicks.",
        detailsAr: "جمل قتالية متتالية تنتهي بركلات قوية.",
      },
      {
        phase: "03. Partner Drills",
        phaseAr: "03. تطبيقات ثنائية",
        duration: "15 MIN",
        details: "Technical defense/counter drilling and conditioning.",
        detailsAr: "تمارين الدفاع والهجوم المضاد.",
      },
    ],
    schedule: [
      { day: "Sunday", dayAr: "الأحد", time: "6:30 PM – 7:45 PM", level: "Foundations", levelAr: "أساسيات" },
      { day: "Tuesday", dayAr: "الثلاثاء", time: "6:30 PM – 7:45 PM", level: "Intermediate", levelAr: "متوسط" },
      { day: "Thursday", dayAr: "الخميس", time: "6:30 PM – 7:45 PM", level: "Pad & Bag", levelAr: "بادز ولياقة" },
    ],
  },
  {
    slug: "boxing",
    priority: 4,
    name: "Boxing",
    nameAr: "ملاكمة",
    eyebrow: "04 — BOXING",
    eyebrowAr: "04 — ملاكمة",
    tagline: "Sweet Science. Clean Footwork.",
    taglineAr: "فن الملاكمة. حركة قدمين متقنة.",
    shortDescription:
      "Pure pugilism—head movement, jab control, ring craft, and crisp punching mechanics.",
    shortDescriptionAr:
      "ملاكمة أصيلة تركز على حركة الرأس والـ Jab والتحكم في الحلبة ودقة اللكمات.",
    fullDescription:
      "UFA Boxing strips combat down to the sweet science. Master rotational power, slipping, countering, and ring endurance through mitt-work and bag rounds.",
    fullDescriptionAr:
      "يتقن المتدربون في ملاكمة UFA توليد القوة الدورانية، المراوغة، اللكم المضاد، ولياقة الحلبة عبر تدريبات الميتس والأكياس.",
    image: "/images/boxing.jpeg",
    ageOrFocus: "All Skill Levels",
    ageOrFocusAr: "جميع المستويات",
    intensity: "Precision & Stamina",
    intensityAr: "دقة وتحمل",
    leadCoach: "UFA Striking Staff",
    leadCoachAr: "فريق تدريب السترايكينج",
    benefits: [
      "Mastery of jab, cross, hook, and uppercut",
      "Slipping, rolling, and counter-punching",
      "Shoulder endurance and fast footwork",
      "Precision mitt work",
    ],
    benefitsAr: [
      "إتقان اللكمات الأساسية بدقة",
      "حركة الرأس والمراوغة والرد السريع",
      "تحمل الأكتاف وسرعة القدمين",
      "تدريبات ميتس احترافية",
    ],
    classStructure: [
      {
        phase: "01. Footwork & Shadowboxing",
        phaseAr: "01. حركة القدمين",
        duration: "15 MIN",
        details: "Pivoting, cutting angles, and defensive head movement.",
        detailsAr: "الدوران وفتح الزوايا وحركة الرأس الدفاعية.",
      },
      {
        phase: "02. Mitt Work & Heavy Bag",
        phaseAr: "02. الميتس والأكياس",
        duration: "35 MIN",
        details: "High-precision rounds focusing on snap and balance.",
        detailsAr: "جولات عالية التركيز على السرعة والتوازن.",
      },
      {
        phase: "03. Defense & Core",
        phaseAr: "03. الدفاع واللياقة",
        duration: "15 MIN",
        details: "Partner defense drills and rotational core conditioning.",
        detailsAr: "تمارين دفاعية وتقوية الجذع.",
      },
    ],
    schedule: [
      { day: "Saturday", dayAr: "السبت", time: "5:30 PM – 6:45 PM", level: "Mechanics", levelAr: "أساسيات" },
      { day: "Monday", dayAr: "الإثنين", time: "6:00 PM – 7:15 PM", level: "All Levels", levelAr: "جميع المستويات" },
      { day: "Wednesday", dayAr: "الأربعاء", time: "6:00 PM – 7:15 PM", level: "Ring Craft", levelAr: "تكتيك الحلبة" },
    ],
  },
  {
    slug: "jiu-jitsu",
    priority: 5,
    name: "Jiu-Jitsu",
    nameAr: "جوجيتسو",
    eyebrow: "05 — JIU-JITSU",
    eyebrowAr: "05 — جوجيتسو",
    tagline: "Leverage Over Size. Control Every Scramble.",
    taglineAr: "التكنيك فوق القوة. سيطرة في كل وضع.",
    shortDescription:
      "Gi and No-Gi grappling systems focused on positional dominance, sweeps, and submissions.",
    shortDescriptionAr:
      "أنظمة جوجيتسو (بالبدلة وبدون بدلة) تركز على السيطرة والقلب والإخضاع.",
    fullDescription:
      "Led by Black Belt Coach Osama Al Metwaly, our BJJ curriculum teaches how to neutralize larger opponents through leverage, frames, and joint mechanics in both Gi and No-Gi.",
    fullDescriptionAr:
      "تحت قيادة الكابتن أسامة المتولي (حزام أسود)، تتعلم كيف تسيطر على خصم أكبر حجماً باستخدام الروافع والزوايا في كلا النظامين Gi و No-Gi.",
    image: "/images/jujitsu.jpg",
    ageOrFocus: "Beginners to Advanced",
    ageOrFocusAr: "من المبتدئ للمتقدم",
    intensity: "Technical & Tactical",
    intensityAr: "تكنيكي وتكتيكي",
    leadCoach: "Coach Osama Al Metwaly",
    leadCoachAr: "كابتن أسامة المتولي",
    benefits: [
      "Effective self-defense against larger attackers",
      "Guard retention, passing, sweeps, and submissions",
      "Both Gi and No-Gi classes",
      "Calm problem-solving under pressure",
    ],
    benefitsAr: [
      "دفاع فعال ضد الخصوم الأكبر حجماً",
      "الـ Guard والمرور والقلب وحركات الإخضاع",
      "حصص بالبدلة Gi وبدون بدلة No-Gi",
      "التفكير الهادئ تحت الضغط",
    ],
    classStructure: [
      {
        phase: "01. Solo Mat Movement",
        phaseAr: "01. حركات البساط الأساسية",
        duration: "12 MIN",
        details: "Shrimping, bridging, and hip-escape flow drills.",
        detailsAr: "تمارين الهروب بالورك والجسر والحركة الأرضية.",
      },
      {
        phase: "02. Positional System Study",
        phaseAr: "02. دراسة الأوضاع",
        duration: "28 MIN",
        details: "Step-by-step guard, pass, and submission chains.",
        detailsAr: "شرح تفصيلي لسلاسل السيطرة والإخضاع.",
      },
      {
        phase: "03. Live Rolling",
        phaseAr: "03. تطبيق حي",
        duration: "25 MIN",
        details: "Controlled live sparring rounds.",
        detailsAr: "جولات تطبيقية محكومة على البساط.",
      },
    ],
    schedule: [
      { day: "Sunday", dayAr: "الأحد", time: "8:00 PM – 9:15 PM", level: "Gi Fundamentals", levelAr: "أساسيات Gi" },
      { day: "Tuesday", dayAr: "الثلاثاء", time: "8:00 PM – 9:15 PM", level: "No-Gi Grappling", levelAr: "No-Gi" },
      { day: "Thursday", dayAr: "الخميس", time: "8:00 PM – 9:15 PM", level: "Open Mat", levelAr: "بساط مفتوح" },
    ],
  },
  {
    slug: "ladies",
    priority: 6,
    name: "Ladies",
    nameAr: "السيدات",
    eyebrow: "06 — LADIES",
    eyebrowAr: "06 — السيدات",
    tagline: "Strength. Self-Defense. Unapologetic Confidence.",
    taglineAr: "قوة. دفاع عن النفس. ثقة بلا حدود.",
    shortDescription:
      "Private, empowering women-only kickboxing, boxing, and self-defense sessions.",
    shortDescriptionAr:
      "حصص خاصة للسيدات فقط تجمع بين الكيك بوكسينج والملاكمة والدفاع عن النفس في خصوصية تامة.",
    fullDescription:
      "Led by Pro MMA Fighter Coach Fatma Bebo and our female coaching team, UFA Ladies combines real striking technique with practical self-defense in a private, empowering atmosphere.",
    fullDescriptionAr:
      "بقيادة البطلة المحترفة كابتن فاطمة بيبو، يجمع برنامج السيدات بين التكنيك القتالي الحقيقي والدفاع العملي عن النفس واللياقة في بيئة خاصة ومشجعة.",
    image: "/images/ladies.jpg",
    ageOrFocus: "Women Only",
    ageOrFocusAr: "للسيدات فقط",
    intensity: "Empowering & High-Energy",
    intensityAr: "طاقة عالية وتمكين",
    leadCoach: "Coach Fatma Bebo",
    leadCoachAr: "كابتن فاطمة بيبو",
    benefits: [
      "100% private ladies-only training environment",
      "Real striking technique with a pro fighter",
      "Practical situational self-defense skills",
      "Full-body conditioning & stress relief",
    ],
    benefitsAr: [
      "خصوصية 100% للسيدات فقط",
      "تعلم التكنيك الحقيقي مع بطلة محترفة",
      "مهارات عملية للدفاع عن النفس",
      "لياقة شاملة وتفريغ الطاقة",
    ],
    classStructure: [
      {
        phase: "01. Mobility & Activation",
        phaseAr: "01. المرونة والتنشيط",
        duration: "15 MIN",
        details: "Full-body warm-up and shadowboxing flow.",
        detailsAr: "إحماء شامل وتنشيط العضلات.",
      },
      {
        phase: "02. Pad Work & Bag Rounds",
        phaseAr: "02. البادز والأكياس",
        duration: "30 MIN",
        details: "Boxing and kickboxing combinations on focus mitts and bags.",
        detailsAr: "مجموعات ملاكمة وكيك بوكسينج على البادز.",
      },
      {
        phase: "03. Self-Defense & Finisher",
        phaseAr: "03. الدفاع عن النفس",
        duration: "15 MIN",
        details: "Distance control, escapes, and core conditioning.",
        detailsAr: "التحكم في المسافة والتخلص من المسكات.",
      },
    ],
    schedule: [
      { day: "Saturday", dayAr: "السبت", time: "3:00 PM – 4:15 PM", level: "Ladies Kickboxing", levelAr: "كيك بوكسينج" },
      { day: "Monday", dayAr: "الإثنين", time: "4:00 PM – 5:15 PM", level: "Ladies Boxing", levelAr: "ملاكمة" },
      { day: "Wednesday", dayAr: "الأربعاء", time: "4:00 PM – 5:15 PM", level: "Self-Defense", levelAr: "دفاع عن النفس" },
    ],
  },
  {
    slug: "wrestling",
    priority: 7,
    name: "Wrestling",
    nameAr: "مصارعة",
    eyebrow: "07 — WRESTLING",
    eyebrowAr: "07 — مصارعة",
    tagline: "Takedowns. Pressure. Mat Dominance.",
    taglineAr: "إسقاط. ضغط مستمر. سيطرة كاملة.",
    shortDescription:
      "Freestyle and MMA wrestling focused on takedowns, clinch control, scrambles, and mat dominance.",
    shortDescriptionAr:
      "مصارعة حرة ومصارعة MMA تركز على الإسقاط والتحكم في الالتحام واللياقة القتالية.",
    fullDescription:
      "Led by Wrestling Coach Hamza El Qady, our Wrestling program builds explosive level changes, hand-fighting, clinch control, and takedown defense essential for both pure wrestling and MMA.",
    fullDescriptionAr:
      "بقيادة مدرب المصارعة كابتن حمزة القاضي، يبني برنامج المصارعة سرعة الدخول والإسقاط والتحكم في الالتحام والدفاع ضد الإسقاط للمصارعة و MMA.",
    image: "/images/wrestling.jpeg",
    ageOrFocus: "Teens & Adults",
    ageOrFocusAr: "شباب وكبار",
    intensity: "High Intensity & Conditioning",
    intensityAr: "شدة ولياقة عالية",
    leadCoach: "Coach Hamza El Qady",
    leadCoachAr: "كابتن حمزة القاضي",
    benefits: [
      "Explosive double-leg, single-leg & bodylock takedowns",
      "Clinch control and cage-wall wrestling",
      "Sprawls, scrambles, and takedown defense",
      "Unmatched wrestling stamina and core strength",
    ],
    benefitsAr: [
      "إتقان الإسقاط الفردي والمزدوج والالتحام",
      "التحكم في الكلينش ومصارعة القفص",
      "الدفاع السريع ضد الإسقاط",
      "لياقة بدنية وقوة جذع استثنائية",
    ],
    classStructure: [
      {
        phase: "01. Stance, Motion & Shots",
        phaseAr: "01. الوقفة والحركة والدخول",
        duration: "15 MIN",
        details: "Penetration steps, level changes, and sprawl-to-spin drills.",
        detailsAr: "خطوات الدخول وتغيير المستوى والدفاع السريع.",
      },
      {
        phase: "02. Takedown & Clinch Systems",
        phaseAr: "02. أنظمة الإسقاط والكلينش",
        duration: "35 MIN",
        details: "Hand-fighting setups, shot finishes, and mat returns.",
        detailsAr: "فتح المسارات باليدين وإنهاء الإسقاط والسيطرة.",
      },
      {
        phase: "03. Live Wrestling Rounds",
        phaseAr: "03. جولات مصارعة حية",
        duration: "20 MIN",
        details: "Situational positional rounds and conditioning.",
        detailsAr: "جولات تطبيقية من أوضاع مختلفة.",
      },
    ],
    schedule: [
      { day: "Sunday", dayAr: "الأحد", time: "7:00 PM – 8:15 PM", level: "Wrestling Foundations", levelAr: "أساسيات المصارعة" },
      { day: "Tuesday", dayAr: "الثلاثاء", time: "7:00 PM – 8:15 PM", level: "MMA Wrestling", levelAr: "مصارعة MMA" },
      { day: "Thursday", dayAr: "الخميس", time: "7:00 PM – 8:15 PM", level: "Live Rounds", levelAr: "جولات حية" },
    ],
  },
];

/**
 * Unified Team Slider — 6 unique coaches including Coach Agamy & Coach Hamza El Qady,
 * rendered in an infinite auto-scrolling slider with Red Dragon filter.
 */
export const TEAM_SLIDES: TeamSlide[] = [
  {
    id: "agamy",
    name: "Coach Agamy",
    nameAr: "كابتن عجمي",
    discipline: "Co-Founder • Kids Fighting, MMA & 1-on-1 Private",
    disciplineAr: "الشريك المؤسس • قتال الأطفال و MMA وتدريب خاص",
    image: "/images/coach-agamy-a.jpg",
  },
  {
    id: "fatma",
    name: "Coach Fatma Bebo",
    nameAr: "كابتن فاطمة بيبو",
    discipline:
      "MMA Pro 2-0 • African Wrestling 🥇 • Africa Muay Thai 🥈 • World Shotbox 🥇🇪🇬 • African Sambo Gold 🥇🇲🇦",
    disciplineAr:
      "محترفة MMA 2-0 • ذهبية أفريقيا للمصارعة والسامبو 🥇 • شوت بوكس العالمية 🥇",
    image: "/images/c-fatma.webp",
  },
  {
    id: "mostafa",
    name: "Coach Mostafa Nasser",
    nameAr: "كابتن مصطفى ناصر",
    discipline: "Kickboxing Coach",
    disciplineAr: "مدرب كيك بوكسينج",
    image: "/images/c-mostafa.jpg",
  },
  {
    id: "osama",
    name: "Coach Osama Al Metwaly",
    nameAr: "كابتن أسامة المتولي",
    discipline: "Arab Jiu-Jitsu Coach • Black Belt",
    disciplineAr: "مدرب الجوجيتسو العربي • حزام أسود",
    image: "/images/c-osama.webp",
  },
  {
    id: "abdo",
    name: "Coach Abdo Mohamed Eladawy",
    nameAr: "كابتن عبده محمد العدوي",
    discipline: "MMA & Conditioning Coach",
    disciplineAr: "مدرب MMA وإعداد بدني",
    image: "/images/c-abdo.webp",
  },
  {
    id: "hamza",
    name: "Coach Hamza El Qady",
    nameAr: "كابتن حمزة القاضي",
    discipline: "Wrestling Coach",
    disciplineAr: "مدرب مصارعة",
    image: "/images/c-hamza.jpg",
  },
];

export const FOUNDER_AGAMY = {
  name: "Coach Agamy",
  nameAr: "كابتن عجمي",
  role: "Co-Founder & Head Coach",
  roleAr: "الشريك المؤسس والمدرب الرئيسي",
  image: "/images/coach-agamy-a.jpg",
  bio: "As Co-Founder of UFA Academy, Coach Agamy leads from the front on the mats every day—coaching our Kids Fighting program, MMA classes, and tailored 1-on-1 private training sessions.",
  bioAr:
    "بصفته الشريك المؤسس لأكاديمية UFA، يتواجد كابتن عجمي على البساط يومياً—حيث يقود تدريبات قتال الأطفال، وبرامج MMA، وجلسات التدريب الخاص الفردية (1-on-1).",
  specialties: [
    "Kids Fighting & Martial Arts",
    "Mixed Martial Arts (MMA)",
    "1-on-1 Private Training",
  ],
  specialtiesAr: [
    "قتال وفنون الدفاع للأطفال",
    "فنون القتال المختلطة (MMA)",
    "تدريب خاص فردي (1-on-1)",
  ],
  credentials: [
    "Co-Founder — Ultimate Fight Academy",
    "Head Kids Fighting & Youth Coach",
    "MMA Fight Team & Sparring Coach",
    "Private 1-on-1 Performance Trainer",
  ],
  credentialsAr: [
    "الشريك المؤسس — أكاديمية UFA",
    "المدرب الرئيسي لقتال الأطفال",
    "مدرب فريق MMA",
    "مدرب خاص فردي 1-on-1",
  ],
};

export const FAQS = [
  {
    question: "DO I NEED PRIOR MARTIAL ARTS EXPERIENCE TO JOIN UFA?",
    questionAr: "هل أحتاج خبرة سابقة في الفنون القتالية للانضمام؟",
    answer:
      "Not at all. Every program is structured so beginners learn safe fundamentals step-by-step alongside experienced coaches.",
    answerAr:
      "إطلاقاً. جميع برامجنا مصممة لتعليم المبتدئين الأساسيات بأمان خطوة بخطوة مع مدربين محترفين.",
  },
  {
    question: "HOW DOES THE KIDS PROGRAM WORK?",
    questionAr: "كيف يعمل برنامج الأطفال في الأكاديمية؟",
    answer:
      "Classes are grouped by age (5–9 and 10–14) and focus on discipline, anti-bullying confidence, coordination, and real martial arts fundamentals.",
    answerAr:
      "تنقسم الحصص حسب الفئة العمرية (5–9 و 10–14 سنة) وتركز على الانضباط والثقة بالنفس والدفاع عن النفس.",
  },
  {
    question: "CAN I BOOK 1-ON-1 PRIVATE SESSIONS WITH COACH AGAMY?",
    questionAr: "هل يمكنني حجز جلسات خاصة 1-on-1 مع كابتن عجمي؟",
    answer:
      "Yes. Co-Founder Coach Agamy offers dedicated 1-on-1 private sessions for kids, MMA athletes, and personal combat conditioning.",
    answerAr:
      "نعم. يقدم الشريك المؤسس كابتن عجمي جلسات تدريب فردية خاصة للأطفال ومقاتلي MMA واللياقة القتالية.",
  },
  {
    question: "ARE THE LADIES CLASSES COMPLETELY PRIVATE?",
    questionAr: "هل حصص السيدات في خصوصية تامة؟",
    answer:
      "Yes. Our Ladies program runs in dedicated women-only time slots led by Pro MMA Fighter Coach Fatma Bebo.",
    answerAr:
      "نعم. تقام حصص السيدات في أوقات مخصصة للسيدات فقط بقيادة البطلة المحترفة كابتن فاطمة بيبو.",
  },
];
