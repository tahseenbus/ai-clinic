export type Locale = "ar" | "en";

export const translations = {
  ar: {
    // Navbar
    logoSubtitle: "مساعدك الطبي الذكي",
    navClinics: "العيادات",
    navMap: "الخريطة",
    navMedicalAi: "المستشار الطبي",
    navHealthId: "بطاقتي الصحية",
    navAdmin: "لوحة الإدارة",
    searchPlaceholder: "ابحث عن عيادات...",

    // General / Common Buttons
    filter: "تصفية",
    viewMore: "عرض المزيد من العيادات",
    cancel: "إلغاء",
    send: "إرسال",
    sending: "جاري الإرسال...",
    close: "إغلاق",
    save: "حفظ وتحديث البطاقة",
    savedSuccess: "تم حفظ معلومات بطاقتك الصحية بنجاح!",
    clearData: "مسح البيانات",
    editData: "تعديل البيانات",
    viewCard: "عرض البطاقة",
    directions: "الاتجاهات",
    bookAppointment: "حجز موعد",

    // Home Page
    aiConnected: "الذكاء الاصطناعي متصل",
    heroTitle: "مساعدك الطبي الذكي",
    heroSubtitle: "احجز مواعيدك أو احصل على معلومات فورية عن العيادات عبر شبكتنا الصحية المعتمدة.",
    certifiedClinicsTitle: "عيادات معتمدة قريبة منك",
    certifiedClinicsSubtitle: "مقترحة بناءً على موقعك وتاريخك الطبي.",
    verifiedDataTitle: "بيانات معتمدة",
    verifiedDataDesc: "يتم مطابقة جميع المعلومات السريرية مع السجلات الطبية الرسمية لضمان دقة 100٪.",
    instantInfoTitle: "معلومات فورية",
    instantInfoDesc: "احصل على إجابات فورية حول تخصصات العيادات، أوقات الانتظار، ومقدمي التأمين المعتمدين.",
    hipaaTitle: "متوافق مع HIPAA",
    hipaaDesc: "استفساراتك وبياناتك الصحية مشفرة ويتم التعامل معها بأعلى معايير الخصوصية الطبية.",
    liveSupport: "دعم طبي مباشر",
    aiCertified: "معتمد من الذكاء الاصطناعي",
    askClinicAi: "اسأل ذكاء العيادة الاصطناعي",
    locationUnavailable: "الموقع غير متاح",
    locationUnavailableDesc: "لا تتوفر إحداثيات لهذه العيادة بعد. يرجى تشغيل سكريبت تحديث قاعدة البيانات.",

    // Health ID Card Section
    healthIdTitle: "بطاقتي الصحية الرقمية",
    healthIdDesc: "أنشئ بطاقتك الصحية لتغذية الملف الطبي مباشرة لمساعد الذكاء الاصطناعي وحجز المواعيد تلقائياً دون كتابة معلوماتك مجدداً.",
    exportImage: "تصدير كصورة",
    howItWorksTitle: "كيف تعمل البطاقة الصحية الرقمية؟",
    howItWorksDesc: "عند ملء بطاقتك الشخصية والطبية، سيقوم النظام بحفظها بشكل آمن على متصفحك. عند بدء المحادثة مع المساعد الطبي الذكي لطلب حجز موعد أو استفسار، سيقرأ المساعد هذه التفاصيل تلقائياً (الاسم، العمر، الهاتف، الموقع، والأمراض المزمنة) ولن يكرر سؤالك عنها، بل سيوجهك مباشرة لإتمام حجزك بكفاءة.",
    idReady: "الهوية جاهزة ومربوطة بمساعد الذكاء الاصطناعي",
    idStart: "ابدأ بملء هويتك الآن",
    editTitle: "تعديل البيانات الشخصية والطبية",
    fullNameLabel: "الاسم الثلاثي",
    fullNamePlaceholder: "أدخل الاسم الكامل",
    phoneLabel: "رقم الهاتف",
    phonePlaceholder: "مثل: 07701234567",
    ageLabel: "العمر (بالسنوات)",
    agePlaceholder: "مثل: 34",
    genderLabel: "الجنس",
    genderSelect: "اختر الجنس...",
    genderMale: "ذكر",
    genderFemale: "أنثى",
    locationLabel: "الموقع / العنوان",
    locationPlaceholder: "مثل: بغداد - الكرادة",
    chronicLabel: "الأمراض المزمنة (إن وجدت)",
    chronicPlaceholder: "مثل: ضغط الدم، السكري (أو اكتب لا يوجد)",
    medicalNotesLabel: "تفاصيل طبية هامة / ملاحظات",
    medicalNotesPlaceholder: "حساسية من أدوية معينة، فصيلة الدم، تفاصيل طوارئ أخرى...",
    confirmClearProfile: "هل أنت متأكد من رغبتك في حذف بيانات البطاقة الصحية بالكامل؟",
    showMedicalSide: "عرض واجهة الملف الطبي",
    showIdSide: "عرض واجهة الهوية الشخصية",
    digitalCardId: "الرمز الرقمي للهوية",
    medicalProfile: "الملف الطبي",
    balsamNetwork: "بلسم للخدمات الإدارية الطبية",
    cardAgeSuffix: "عاماً",
    cardAgeSuffixYears: "سنة",
    cardChronicNone: "لا توجد أو غير محدد",
    cardDetailsNone: "لا يوجد",

    // MyHealth AI Chat Page
    advisorInService: "المستشار الطبي الذكي — في الخدمة",
    advisorTitle: "MyHealth AI",
    advisorDesc: "اطرح أسئلتك الصحية واحصل على إجابات مباشرة وبسيطة. سيقترح عليك المساعد عيادة مناسبة عند الحاجة.",
    advisorDescHeader: "MyHealth AI — المستشار الطبي الذكي",
    advisorDescHeaderSub: "إجابات مبسطة • توصيات عيادات • دعم صحي عام",
    cardStatusActive: "متصلة ومفعّلة",
    cardStatusIncomplete: "غير مكتملة",
    cardStatusAiConnected: "متصل بالذكاء الاصطناعي",
    cardStatusIncompleteShort: "البطاقة غير مكتملة",
    cardUsageDesc: "يستخدم المساعد هذه البيانات تلقائياً لتخصيص إجاباته.",
    cardPromptDesc: "أضف بياناتك الصحية لتحصل على إجابات أكثر دقة وتخصيصاً.",
    cardPromptBtn: "إعداد البطاقة الصحية",
    tipsTitle: "نصائح للاستخدام",
    tipsDesc1: "صف أعراضك بوضوح ومتى بدأت",
    tipsDesc2: "ذكر إن كان لديك أمراض مزمنة تؤثر عليها",
    tipsDesc3: "اطلب توصية عيادة إذا احتجت زيارة طبيب",
    emergencyAlertTitle: "تنبيه هام",
    emergencyAlertDesc: "في الحالات الطارئة، اتصل بالإسعاف فوراً أو توجه لأقرب طوارئ. لا تنتظر رد الذكاء الاصطناعي.",
    chatWelcomeTitle: "مرحباً! كيف يمكنني مساعدتك؟",
    chatWelcomeDesc: "يمكنك سؤالي عن أي أعراض أو مشكلة صحية. سأجيب بشكل مبسط وواضح وسأقترح عليك عيادة مناسبة إذا لزم الأمر.",
    commonQuestionsTitle: "أسئلة شائعة",
    emergencyWarningInline: "حالة طارئة محتملة — توجه لأقرب طوارئ أو اتصل بالإسعاف",
    suggestedClinics: "العيادات المقترحة للمتابعة:",
    suggestedHospitals: "المستشفيات المقترحة لحالات الطوارئ:",
    emergencyMapBtn: "خريطة الطوارئ",
    chatTextareaPlaceholder: "اكتب سؤالك الصحي هنا... (مثال: أريد عيادة جلدية)",
    medicalDisclaimer: "⚕️ هذا المساعد للإرشاد والتوجيه الصحي العام فقط ولا يُغني عن استشارة طبيب متخصص. في الحالات الطارئة، اتصل بالإسعاف فوراً.",
    readText: "قراءة النص",
    stopReading: "إيقاف القراءة",
    msgSendError: "تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى.",
    connectionError: "فشل الاتصال بالخادم.",

    // Booking Modal
    bookingTitle: "حجز موعد",
    bookingSuccessTitle: "تم تأكيد حجزك!",
    bookingSuccessDesc: "سيتم التواصل معك لتأكيد الموعد.",
    trackingCodeLabel: "رمز التتبع الخاص بك",
    bookingPrefilledAlert: "تم تعبئة البيانات تلقائياً من بطاقتك الصحية الرقمية.",
    preferredTimeLabel: "الوقت المفضل للموعد",
    reasonVisitLabel: "سبب الزيارة",
    reasonVisitPlaceholder: "اذكر سبب الزيارة باختصار...",
    bookingConfirmBtn: "تأكيد الحجز",

    // Specialties Translation Mapping (Dynamic DB mapping)
    specialtyCardiology: "أمراض القلب",
    specialtyGeneral: "طب عام",
    specialtyDentistry: "طب الأسنان",
    specialtyPediatrics: "طب الأطفال",
    specialtyDermatology: "طب الجلدية",
    specialtyOphthalmology: "طب العيون",
    specialtyOrthopedics: "طب العظام",
    specialtyGynecology: "الطب النسائي والتوليد",
    specialtyEnt: "أنف وأذن وحنجرة",
    specialtyNeurology: "طب الأعصاب",
    specialtyEndocrinology: "الغدد الصماء والسكري",
    specialtyPsychiatry: "الطب النفسي",
    specialtyUrology: "طب المسالك البولية",
    specialtyGastroenterology: "طب الجهاز الهضمي",
    specialtyPulmonology: "الأمراض الصدرية والتنفسية",
    specialtyPhysiotherapy: "العلاج الطبيعي",
    specialtyNephrology: "طب الكلى",
    specialtyOncology: "طب الأورام",
    specialtyRheumatology: "أمراض الروماتيزم",
    specialtyImmunology: "المناعة والحساسية",
    specialtyDefault: "عيادة طبية",
  },
  en: {
    // Navbar
    logoSubtitle: "Your Smart Medical Assistant",
    navClinics: "Clinics",
    navMap: "Map",
    navMedicalAi: "Medical AI",
    navHealthId: "My Health ID",
    navAdmin: "Admin Panel",
    searchPlaceholder: "Search clinics...",

    // General / Common Buttons
    filter: "Filter",
    viewMore: "View more clinics",
    cancel: "Cancel",
    send: "Send",
    sending: "Sending...",
    close: "Close",
    save: "Save & Update Card",
    savedSuccess: "Your health ID card information has been saved successfully!",
    clearData: "Clear Data",
    editData: "Edit Profile",
    viewCard: "View Card",
    directions: "Directions",
    bookAppointment: "Book Appointment",

    // Home Page
    aiConnected: "AI Connected",
    heroTitle: "Your Smart Medical Assistant",
    heroSubtitle: "Book appointments or get instant information about clinics across our certified health network.",
    certifiedClinicsTitle: "Certified Clinics Near You",
    certifiedClinicsSubtitle: "Recommended based on your location and medical history.",
    verifiedDataTitle: "Verified Data",
    verifiedDataDesc: "All clinical information is matched with official medical records to ensure 100% accuracy.",
    instantInfoTitle: "Instant Information",
    instantInfoDesc: "Get instant answers about clinic specialties, wait times, and approved insurance providers.",
    hipaaTitle: "HIPAA Compliant",
    hipaaDesc: "Your queries and health data are encrypted and handled with the highest standards of medical privacy.",
    liveSupport: "Live Medical Support",
    aiCertified: "AI Certified",
    askClinicAi: "Ask Clinic AI",
    locationUnavailable: "Location Unavailable",
    locationUnavailableDesc: "Coordinates for this clinic are not available yet. Please run the database update script.",

    // Health ID Card Section
    healthIdTitle: "My Digital Health ID Card",
    healthIdDesc: "Create your health ID to feed your medical profile directly to the AI assistant and book appointments automatically without retyping your info.",
    exportImage: "Export as Image",
    howItWorksTitle: "How does the Digital Health ID Card work?",
    howItWorksDesc: "When you fill out your personal and medical card, the system will save it securely on your browser. When starting a conversation with the smart medical assistant to request an appointment or query, the assistant will automatically read these details (name, age, phone, location, chronic diseases) and will not ask you for them again, but will guide you directly to complete your booking efficiently.",
    idReady: "Health ID is ready and linked to the AI Assistant",
    idStart: "Start filling your ID now",
    editTitle: "Edit Personal & Medical Information",
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "Enter your full name",
    phoneLabel: "Phone Number",
    phonePlaceholder: "e.g., 07701234567",
    ageLabel: "Age (in years)",
    agePlaceholder: "e.g., 34",
    genderLabel: "Gender",
    genderSelect: "Select gender...",
    genderMale: "Male",
    genderFemale: "Female",
    locationLabel: "Location / Address",
    locationPlaceholder: "e.g., Baghdad - Karrada",
    chronicLabel: "Chronic Diseases (if any)",
    chronicPlaceholder: "e.g., Blood pressure, diabetes (or type None)",
    medicalNotesLabel: "Important Medical Details / Notes",
    medicalNotesPlaceholder: "Drug allergies, blood type, other emergency details...",
    confirmClearProfile: "Are you sure you want to completely clear your health ID card data?",
    showMedicalSide: "Show Medical Profile",
    showIdSide: "Show ID Card View",
    digitalCardId: "Digital Card ID",
    medicalProfile: "Medical Profile",
    balsamNetwork: "Balsam Medical Administrative Services",
    cardAgeSuffix: "years",
    cardAgeSuffixYears: "years",
    cardChronicNone: "None or not specified",
    cardDetailsNone: "None",

    // MyHealth AI Chat Page
    advisorInService: "Smart Medical Advisor — In Service",
    advisorTitle: "MyHealth AI",
    advisorDesc: "Ask your health questions and get direct and simple answers. The assistant will suggest a suitable clinic when needed.",
    advisorDescHeader: "MyHealth AI — Smart Medical Advisor",
    advisorDescHeaderSub: "Simple Answers • Clinic Recommendations • General Health Support",
    cardStatusActive: "Connected & Active",
    cardStatusIncomplete: "Incomplete",
    cardStatusAiConnected: "Connected to AI",
    cardStatusIncompleteShort: "Card Incomplete",
    cardUsageDesc: "The assistant uses this data automatically to personalize answers.",
    cardPromptDesc: "Add your health data to get more accurate and personalized answers.",
    cardPromptBtn: "Set up Health ID Card",
    tipsTitle: "Usage Tips",
    tipsDesc1: "Describe your symptoms clearly and when they started",
    tipsDesc2: "Mention any chronic diseases that affect them",
    tipsDesc3: "Ask for a clinic recommendation if you need to see a doctor",
    emergencyAlertTitle: "Important Alert",
    emergencyAlertDesc: "In emergencies, call an ambulance immediately or go to the nearest emergency room. Do not wait for an AI response.",
    chatWelcomeTitle: "Welcome! How can I help you?",
    chatWelcomeDesc: "You can ask me about any symptoms or health issues. I will answer simply and clearly and suggest a suitable clinic if necessary.",
    commonQuestionsTitle: "Common Questions",
    emergencyWarningInline: "Potential emergency — Go to the nearest emergency room or call an ambulance",
    suggestedClinics: "Suggested clinics for follow-up:",
    suggestedHospitals: "Suggested hospitals for emergencies:",
    emergencyMapBtn: "Emergency Map",
    chatTextareaPlaceholder: "Type your health question here... (e.g., I need a dermatology clinic)",
    medicalDisclaimer: "⚕️ This assistant is for general health guidance and direction only and is not a substitute for a specialist doctor. In emergencies, call an ambulance immediately.",
    readText: "Read text",
    stopReading: "Stop reading",
    msgSendError: "Failed to send message. Please try again.",
    connectionError: "Connection to the server failed.",

    // Booking Modal
    bookingTitle: "Book Appointment",
    bookingSuccessTitle: "Your booking is confirmed!",
    bookingSuccessDesc: "You will be contacted to confirm the appointment.",
    trackingCodeLabel: "Your Tracking Code",
    bookingPrefilledAlert: "Data has been pre-filled automatically from your digital Health ID card.",
    preferredTimeLabel: "Preferred Appointment Time",
    reasonVisitLabel: "Reason for Visit",
    reasonVisitPlaceholder: "Briefly state the reason for visit...",
    bookingConfirmBtn: "Confirm Booking",

    // Specialties Translation Mapping (Dynamic DB mapping)
    specialtyCardiology: "Cardiology",
    specialtyGeneral: "General Practice",
    specialtyDentistry: "Dentistry",
    specialtyPediatrics: "Pediatrics",
    specialtyDermatology: "Dermatology",
    specialtyOphthalmology: "Ophthalmology",
    specialtyOrthopedics: "Orthopedics",
    specialtyGynecology: "Gynecology",
    specialtyEnt: "ENT",
    specialtyNeurology: "Neurology",
    specialtyEndocrinology: "Endocrinology",
    specialtyPsychiatry: "Psychiatry",
    specialtyUrology: "Urology",
    specialtyGastroenterology: "Gastroenterology",
    specialtyPulmonology: "Pulmonology",
    specialtyPhysiotherapy: "Physiotherapy",
    specialtyNephrology: "Nephrology",
    specialtyOncology: "Oncology",
    specialtyRheumatology: "Rheumatology",
    specialtyImmunology: "Immunology",
    specialtyDefault: "Medical Clinic",
  },
};

// Translate specialties database value dynamically
export function translateSpecialty(specialty: string, locale: Locale): string {
  if (locale === "ar") {
    // Database returns values in Arabic (e.g., 'أمراض القلب' etc.)
    return specialty;
  }

  // Map Arabic to English
  const keys = Object.keys(translations.ar) as Array<keyof typeof translations.ar>;
  for (const k of keys) {
    if (k.startsWith("specialty") && translations.ar[k] === specialty) {
      const enKey = k as keyof typeof translations.en;
      return translations.en[enKey] || specialty;
    }
  }

  // Direct word checking in case of sub-strings or missing exact mappings
  const val = specialty.toLowerCase();
  if (val.includes("قلب") || val.includes("cardio")) return translations.en.specialtyCardiology;
  if (val.includes("أسنان") || val.includes("dentist")) return translations.en.specialtyDentistry;
  if (val.includes("أطفال") || val.includes("pediatr")) return translations.en.specialtyPediatrics;
  if (val.includes("جلد") || val.includes("derm")) return translations.en.specialtyDermatology;
  if (val.includes("عيون") || val.includes("eye") || val.includes("ophthal")) return translations.en.specialtyOphthalmology;
  if (val.includes("عظام") || val.includes("ortho")) return translations.en.specialtyOrthopedics;
  if (val.includes("نسائ") || val.includes("توليد") || val.includes("gynecol")) return translations.en.specialtyGynecology;
  if (val.includes("أذن") || val.includes("حنجرة") || val.includes("ent")) return translations.en.specialtyEnt;
  if (val.includes("أعصاب") || val.includes("neurol")) return translations.en.specialtyNeurology;
  if (val.includes("غدد") || val.includes("سكري") || val.includes("diabet") || val.includes("endocrin")) return translations.en.specialtyEndocrinology;
  if (val.includes("نفسي") || val.includes("psych")) return translations.en.specialtyPsychiatry;
  if (val.includes("مسالك") || val.includes("بولية") || val.includes("urol")) return translations.en.specialtyUrology;
  if (val.includes("هضم") || val.includes("معدة") || val.includes("gastro")) return translations.en.specialtyGastroenterology;
  if (val.includes("صدر") || val.includes("تنفس") || val.includes("pulmon")) return translations.en.specialtyPulmonology;
  if (val.includes("طبيعي") || val.includes("فيزيائي") || val.includes("physio")) return translations.en.specialtyPhysiotherapy;
  if (val.includes("كلى") || val.includes("nephro")) return translations.en.specialtyNephrology;
  if (val.includes("أورام") || val.includes("سرطان") || val.includes("oncol")) return translations.en.specialtyOncology;
  if (val.includes("روماتيزم") || val.includes("مفاصل") || val.includes("rheumat")) return translations.en.specialtyRheumatology;
  if (val.includes("حساسية") || val.includes("مناعة") || val.includes("immun")) return translations.en.specialtyImmunology;
  if (val.includes("عام") || val.includes("general")) return translations.en.specialtyGeneral;

  return specialty;
}
