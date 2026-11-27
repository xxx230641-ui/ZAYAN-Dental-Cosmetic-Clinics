import type { Language } from '../utils/booking';

export const CLINIC_LOGO_SRC = '/assets/aistudio/IMG_20261126_235005_5441468a.jpg';

export const CLINIC_ASSETS = {
  heroSmile: '/src/assets/images/zayan_hero_smile_1795772902316.jpg',
  clinicInterior: '/src/assets/images/zayan_clinic_interior_1795772902324.jpg',
  serviceGeneral: '/src/assets/images/zayan_service_general_1795772902493.jpg',
  serviceOrthodontics: '/src/assets/images/zayan_service_orthodontics_1795772903287.jpg',
  serviceCosmetic: '/src/assets/images/zayan_service_cosmetic_1795772903091.jpg',
  serviceWhitening: '/src/assets/images/zayan_service_whitening_1795772903548.jpg',
  serviceImplants: '/src/assets/images/zayan_service_implants_1795772904668.jpg',
};

export interface ServiceItem {
  id: string;
  categoryGroup: 'cosmetic' | 'orthodontics' | 'general';
  title: string;
  shortDesc: string;
  detailedDesc: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface DoctorSlot {
  id: string;
  slotLabel: string;
  rolePlaceholder: string;
  notesPlaceholder: string;
}

export interface WorkingHourRow {
  dayKey: string;
  dayName: string;
  hours: string;
  isFriday: boolean;
}

export interface WhyPillar {
  id: string;
  title: string;
  description: string;
  iconKey: 'heart' | 'sparkles' | 'shield' | 'building' | 'mapPin';
}

export interface LocalizedClinicContent {
  clinicName: string;
  clinicSubtitle: string;
  nav: {
    home: string;
    about: string;
    services: string;
    doctors: string;
    reviews: string;
    contact: string;
    bookCta: string;
    langSwitchLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    trustRating: string;
    trustReviews: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    locationLine: string;
  };
  stats: {
    ratingValue: number;
    ratingSuffix: string;
    ratingLabel: string;
    reviewsValue: number;
    reviewsLabel: string;
    careTitle: string;
    careDesc: string;
    specialtyTitle: string;
    specialtyDesc: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    imageAlt: string;
    locationTag: string;
  };
  servicesSection: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    proposedNotice: string;
    filterAll: string;
    filterCosmetic: string;
    filterOrtho: string;
    filterGeneral: string;
    learnMore: string;
    proposedTag: string;
    modalNote: string;
    modalBookCta: string;
    modalClose: string;
    items: ServiceItem[];
  };
  doctorsSection: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    placeholderBanner: string;
    photoPlaceholderLabel: string;
    slots: DoctorSlot[];
  };
  whySection: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    pillars: WhyPillar[];
  };
  reviewsSection: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    ratingValue: string;
    outOf: string;
    reviewsCount: string;
    verifiedSource: string;
    transparencyNote: string;
    googleMapsCta: string;
  };
  bookingSection: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    confirmationDisclaimer: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      dateLabel: string;
      serviceLabel: string;
      servicePlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
    };
    submitCta: string;
    preparedTitle: string;
    preparedSubtitle: string;
    whatsappSendCta: string;
    editRequestCta: string;
    summaryLabels: {
      name: string;
      phone: string;
      date: string;
      service: string;
      message: string;
    };
  };
  contactSection: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    phoneTitle: string;
    callAction: string;
    whatsappTitle: string;
    whatsappAction: string;
    addressTitle: string;
    addressText: string;
    directionsCta: string;
    hoursTitle: string;
    fridayBadge: string;
    mapTitle: string;
    hours: WorkingHourRow[];
  };
  footer: {
    intro: string;
    quickLinksTitle: string;
    contactTitle: string;
    hoursTitle: string;
    hoursSummary: string;
    fridaySummary: string;
    copyright: string;
    googleMapsLink: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
    book: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
  };
}

export const CLINIC_CONTENT: Record<Language, LocalizedClinicContent> = {
  ar: {
    clinicName: 'عيادات زيان لطب وتقويم الأسنان',
    clinicSubtitle: 'ZAYAN Dental Cosmetic Clinics',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      doctors: 'الأطباء',
      reviews: 'آراء المرضى',
      contact: 'تواصل معنا',
      bookCta: 'احجز موعداً',
      langSwitchLabel: 'English',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    hero: {
      trustRating: '4.8 / 5 تقييم جوجل',
      trustReviews: '1,716 تقييم من المرضى',
      headline: 'ابتسامتك تستحق الأفضل.',
      subtitle:
        'اكتشف رعاية طب الأسنان وتقويم الأسنان المتميزة المصممة حول راحتك وثقتك وجمال ابتسامتك في قلب الرياض.',
      primaryCta: 'احجز موعداً',
      secondaryCta: 'استكشف خدماتنا',
      imageAlt: 'ابتسامة طبيعية مشرقة في أجواء عيادات زيان الهادئة بالرياض',
      locationLine: 'السليمانية — طريق التحلية، الرياض',
    },
    stats: {
      ratingValue: 4.8,
      ratingSuffix: '/ 5',
      ratingLabel: 'تقييم جوجل الموثّق',
      reviewsValue: 1716,
      reviewsLabel: 'تقييم على خرائط جوجل',
      careTitle: 'رعاية تتمحور حول المريض',
      careDesc: 'تجربة علاجية هادئة تراعي راحتك ووضوح الخطة العلاجية في كل زيارة.',
      specialtyTitle: 'تخصصات طب وتقويم الأسنان',
      specialtyDesc: 'عناية متكاملة تجمع بين صحة الفم والأسنان وجماليات الابتسامة.',
    },
    about: {
      eyebrow: 'عن عيادات زيان',
      headline: 'التميّز في كل ابتسامة.',
      paragraphs: [
        'في عيادات زيان لطب وتقويم الأسنان، نؤمن بأن زيارة طبيب الأسنان يجب أن تكون تجربة مطمئنة وهادئة تضع راحتك وجودة الرعاية في المقدمة.',
        'نقدّم رعاية طبية في طب الأسنان وتقويم الأسنان ضمن بيئة عيادة عصرية في حي السليمانية بطريق التحلية في الرياض، مع الاهتمام الدقيق بكل تفصيلة تعزز صحة فمك وتمنحك ابتسامة واثقة وطبيعية.',
      ],
      imageAlt: 'التصميم الداخلي الحديث والهادئ في عيادات زيان لطب وتقويم الأسنان بالرياض',
      locationTag: 'طريق الأمير محمد بن عبدالعزيز (التحلية)، السليمانية، الرياض',
    },
    servicesSection: {
      eyebrow: 'الخدمات العلاجية المقترحة',
      headline: 'رعاية شاملة لابتسامة صحية ومتناسقة',
      subtitle:
        'مجموعة متكاملة من مسارات العناية بالأسنان والتقويم والتجميل المصممة وفق معايير الجودة والراحة.',
      proposedNotice:
        'ملاحظة للعيادة: تصنيفات الخدمات أدناه معروضة كفئات مقترحة قابلة للتخصيص والاعتماد النهائي من إدارة العيادة.',
      filterAll: 'جميع الخدمات',
      filterCosmetic: 'التجميل والابتسامة',
      filterOrtho: 'تقويم الأسنان',
      filterGeneral: 'العامة والوقائية',
      learnMore: 'اعرف المزيد',
      proposedTag: 'فئة مقترحة للاعتماد',
      modalNote:
        'هذه النظرة العامة مقدّمة كوصف أولي مقترح لهذه الفئة العلاجية ويمكن تعديل تفاصيلها حسب بروتوكولات العيادة المعتمدة.',
      modalBookCta: 'طلب استشارة لهذه الخدمة',
      modalClose: 'إغلاق',
      items: [
        {
          id: 'general-dentistry',
          categoryGroup: 'general',
          title: 'طب الأسنان العام',
          shortDesc: 'فحوصات شاملة، تشخيص دقيق، وحلول علاجية تحافظ على صحة الأسنان واللثة.',
          detailedDesc:
            'يركز طب الأسنان العام على الفحص الدوري، الكشف المبكر، والحشوات التجميلية والترميمية للحفاظ على الأسنان الطبيعية بأعلى درجات الراحة.',
          image: CLINIC_ASSETS.serviceGeneral,
          imageAlt: 'غرفة الفحص الحديثة في طب الأسنان العام',
          highlights: [
            'فحص سريري شامل وتقييم صحة الفم',
            'حشوات ترميمية متناسقة مع لون السن الطبيعي',
            'خطط علاجية واضحة ومشروحة قبل البدء',
          ],
        },
        {
          id: 'orthodontics',
          categoryGroup: 'orthodontics',
          title: 'تقويم الأسنان',
          shortDesc: 'حلول تقويم متطورة لتناسق الأسنان والإطباق السليم بلمسة جمالية مريحة.',
          detailedDesc:
            'برامج تقويم الأسنان المصممة لتحسين اصطفاف الأسنان وتوازن الفكين بما يناسب احتياج كل حالة، من التقويم الشفاف إلى الخيارات التقليدية.',
          image: CLINIC_ASSETS.serviceOrthodontics,
          imageAlt: 'قوالب تقويم الأسنان الشفافة المصممة بدقة',
          highlights: [
            'استشارة وتقييم تقويمي مفصل للإطباق',
            'متابعة دورية دقيقة لنتائج متوازنة',
            'خيارات تجميلية وشفافة تراعي المظهر اليومي',
          ],
        },
        {
          id: 'cosmetic-dentistry',
          categoryGroup: 'cosmetic',
          title: 'تجميل الأسنان',
          shortDesc: 'تصميم ابتسامة متناغمة تراعي ملامح الوجه والطبيعة الجمالية للأسنان.',
          detailedDesc:
            'عناية تجميلية متكاملة تهدف إلى تحسين تناسق الأسنان ولونها وشكلها دون المبالغة، لإبراز ابتسامة طبيعية ومشرقة.',
          image: CLINIC_ASSETS.serviceCosmetic,
          imageAlt: 'ابتسامة طبيعية متناغمة بعد عناية تجميل الأسنان',
          highlights: [
            'تصميم ابتسامة متناسقة مع ملامح الوجه',
            'مقاربة محافظة تحترم بنية السن الطبيعية',
            'معاينة النتائج المتوقعة ومناقشتها بوضوح',
          ],
        },
        {
          id: 'teeth-whitening',
          categoryGroup: 'cosmetic',
          title: 'تبييض الأسنان',
          shortDesc: 'جلسات تفتيح آمنة ومدروسة تمنح أسنانك إشراقة ناصعة دون إجهاد.',
          detailedDesc:
            'إجراءات تبييض احترافية مصممة لإزالة التصبغات واستعادة نقاء اللون الطبيعي للأسنان مع عناية خاصة بتقليل الحساسية.',
          image: CLINIC_ASSETS.serviceWhitening,
          imageAlt: 'جلسة اختيار درجة تبييض الأسنان في العيادة',
          highlights: [
            'تقييم درجة اللون الملائمة قبل الجلسة',
            'مواد طبية آمنة ولطيفة على مينا الأسنان',
            'إرشادات واضحة للحفاظ على النتيجة',
          ],
        },
        {
          id: 'dental-veneers',
          categoryGroup: 'cosmetic',
          title: 'عدسات وفينير الأسنان',
          shortDesc: 'قشور خزفية رقيقة مصممة بدقة لمعالجة التصبغات والفراغات وتناسق الشكل.',
          detailedDesc:
            'عدسات تجميلية عالية الدقة تُصمم لكل مريض على حدة لتحقيق مظهر متجانس وطبيعي يعزز الثقة بالابتسامة.',
          image: CLINIC_ASSETS.serviceImplants,
          imageAlt: 'نماذج خزفية دقيقة لعدسات وترميمات الأسنان',
          highlights: [
            'انتقاء دقيق للون والشفافية الطبيعية',
            'ملاءمة مريحة مع أنسجة اللثة',
            'تنفيذ مرحلي يضمن رضا المريض عن التفاصيل',
          ],
        },
        {
          id: 'dental-implants',
          categoryGroup: 'general',
          title: 'زراعة الأسنان',
          shortDesc: 'استبدال متين وطبيعي المظهر للأسنان المفقودة لاستعادة الوظيفة والجمال.',
          detailedDesc:
            'حلول زراعة الأسنان والتركيبات الثابتة التي تمنحك ثباتاً وراحة قريبة من الأسنان الطبيعية وتحافظ على صحة عظم الفك.',
          image: CLINIC_ASSETS.serviceImplants,
          imageAlt: 'تركيبات وزراعات سنية خزفية عالية الدقة',
          highlights: [
            'تخطيط دقيق يراعي كثافة العظم والإطباق',
            'تركيبات خزفية متوافقة مع بقية الأسنان',
            'متابعة مستمرة لضمان الاستقرار والراحة',
          ],
        },
        {
          id: 'preventive-care',
          categoryGroup: 'general',
          title: 'الرعاية الوقائية للأسنان',
          shortDesc: 'تنظيف احترافي وإزالة الجير وبرامج وقاية تحفظ صحة اللثة على المدى الطويل.',
          detailedDesc:
            'زيارات وقائية منتظمة تشمل تنظيف الأسنان العميق وتلميعها وتقييم اللثة لحماية ابتسامتك وتفادي المشكلات قبل تفاقمها.',
          image: CLINIC_ASSETS.serviceGeneral,
          imageAlt: 'تجهيزات العناية الوقائية وتنظيف الأسنان في زيان',
          highlights: [
            'تنظيف لطيف لإزالة الجير والتصبغات السطحية',
            'فحص وقائي شامل للثة ومينا الأسنان',
            'إرشادات مخصصة للعناية اليومية بالمنزل',
          ],
        },
      ],
    },
    doctorsSection: {
      eyebrow: 'الفريق الطبي',
      headline: 'نخبة الأطباء والاستشاريين',
      subtitle:
        'مساحات مخصصة لعرض السير الذاتية والخبرات المعتمدة لفريق أطباء عيادات زيان فور تزويدنا بالبيانات الرسمية.',
      placeholderBanner:
        'نماذج عرض قابلة للتعديل — بانتظار اعتماد الأسماء والصور والمؤهلات الرسمية من إدارة العيادة.',
      photoPlaceholderLabel: 'مساحة صورة الطبيب المعتمدة',
      slots: [
        {
          id: 'slot-1',
          slotLabel: 'طبيب / استشاري تقويم الأسنان (نموذج 01)',
          rolePlaceholder: 'المسمى الوظيفي والتخصص — يُضاف بعد الاعتماد',
          notesPlaceholder: 'مساحة مخصصة لإدراج الاسم الكامل، رقم الترخيص، والنبذة المهنية المعتمدة.',
        },
        {
          id: 'slot-2',
          slotLabel: 'طبيب / أخصائي تجميل الأسنان (نموذج 02)',
          rolePlaceholder: 'المسمى الوظيفي والتخصص — يُضاف بعد الاعتماد',
          notesPlaceholder: 'مساحة مخصصة لإدراج الاسم الكامل، رقم الترخيص، والنبذة المهنية المعتمدة.',
        },
        {
          id: 'slot-3',
          slotLabel: 'طبيب الأسنان العام والعناية الوقائية (نموذج 03)',
          rolePlaceholder: 'المسمى الوظيفي والتخصص — يُضاف بعد الاعتماد',
          notesPlaceholder: 'مساحة مخصصة لإدراج الاسم الكامل، رقم الترخيص، والنبذة المهنية المعتمدة.',
        },
        {
          id: 'slot-4',
          slotLabel: 'أخصائي التركيبات وزراعة الأسنان (نموذج 04)',
          rolePlaceholder: 'المسمى الوظيفي والتخصص — يُضاف بعد الاعتماد',
          notesPlaceholder: 'مساحة مخصصة لإدراج الاسم الكامل، رقم الترخيص، والنبذة المهنية المعتمدة.',
        },
      ],
    },
    whySection: {
      eyebrow: 'لماذا عيادات زيان؟',
      headline: 'تفاصيل تصنع فرقاً في تجربتك',
      subtitle: 'صُممت عيادتنا لتجمع بين الثقة الطبية والهدوء المعماري في كل خطوة من زيارتك.',
      pillars: [
        {
          id: 'patient-centered',
          title: 'تجربة تتمحور حول المريض',
          description: 'استماع دقيق لتطلعاتك وشرح واضح لخياراتك العلاجية دون استعجال.',
          iconKey: 'heart',
        },
        {
          id: 'specialized-care',
          title: 'تخصص في طب وتقويم الأسنان',
          description: 'رعاية تركز على صحة الأسنان وتقويمها وجماليات الابتسامة المتوازنة.',
          iconKey: 'sparkles',
        },
        {
          id: 'comfort-focus',
          title: 'التركيز على الراحة والعناية',
          description: 'أسلوب لطيف يقلل القلق ويجعل كل موعد أكثر طمأنينة وسلاسة.',
          iconKey: 'shield',
        },
        {
          id: 'clinic-environment',
          title: 'بيئة عيادة احترافية',
          description: 'مرافق عصرية نظيفة ومنظمة تعكس أعلى معايير الضيافة والرعاية الصحية.',
          iconKey: 'building',
        },
        {
          id: 'riyadh-location',
          title: 'موقع حيوي في قلب الرياض',
          description: 'سهولة الوصول في حي السليمانية على طريق الأمير محمد بن عبدالعزيز (التحلية).',
          iconKey: 'mapPin',
        },
      ],
    },
    reviewsSection: {
      eyebrow: 'آراء وتقييمات المرضى',
      headline: 'ثقة ١,٧١٦ مريضاً على خرائط جوجل',
      subtitle: 'نفخر بالتقييم الموثّق لعيادات زيان على جوجل، الذي يعكس التزامنا بتجربة مريض مريحة وعناية متقنة.',
      ratingValue: '4.8',
      outOf: 'من 5',
      reviewsCount: '1,716 تقييم على جوجل',
      verifiedSource: 'البيانات الموثّقة من ملف العيادة على خرائط جوجل',
      transparencyNote:
        'حرصاً على المصداقية، نعرض التقييم الرسمي الموثق ونوجهك مباشرة إلى صفحة العيادة على خرائط جوجل لقراءة تجارب المرضى الحقيقية.',
      googleMapsCta: 'عرض التقييمات على خرائط جوجل',
    },
    bookingSection: {
      eyebrow: 'طلب حجز موعد',
      headline: 'ابدأ رحلتك نحو ابتسامة واثقة',
      subtitle:
        'املأ بياناتك أدناه لتجهيز طلب الموعد وإرساله مباشرة إلى فريق الاستقبال عبر الواتساب.',
      confirmationDisclaimer:
        'ملاحظة مهمة: إرسال هذا النموذج يُجهّز رسالة طلب الموعد عبر واتساب العيادة، ولا يُعد الموعد مؤكداً إلا بعد تواصل فريق العيادة وتأكيده.',
      fields: {
        nameLabel: 'اسم المريض',
        namePlaceholder: 'الاسم الكامل',
        phoneLabel: 'رقم الجوال',
        phonePlaceholder: '05X XXX XXXX أو +966 55 441 8872',
        dateLabel: 'التاريخ المفضل للموعد',
        serviceLabel: 'الخدمة المطلوبة',
        servicePlaceholder: 'اختر الخدمة المطلوبة',
        messageLabel: 'رسالة أو ملاحظات إضافية (اختياري)',
        messagePlaceholder: 'اذكر الفترة المفضلة أو أي استفسار تود مشاركته مع العيادة...',
      },
      submitCta: 'تجهيز طلب الموعد عبر واتساب',
      preparedTitle: 'تم تجهيز طلب الموعد — بانتظار تأكيد العيادة',
      preparedSubtitle:
        'اضغط على الزر أدناه لفتح محادثة الواتساب وإرسال تفاصيل طلبك إلى رقم العيادة الرسمي (+966 55 441 8872).',
      whatsappSendCta: 'إرسال الطلب عبر واتساب الآن',
      editRequestCta: 'تعديل البيانات',
      summaryLabels: {
        name: 'الاسم',
        phone: 'الجوال',
        date: 'التاريخ المفضل',
        service: 'الخدمة',
        message: 'ملاحظات',
      },
    },
    contactSection: {
      eyebrow: 'الموقع وساعات العمل',
      headline: 'زورونا في حي السليمانية — التحلية',
      subtitle: 'يسعدنا استقبالكم وتنسيق مواعيدكم بكل يسر في قلب الرياض.',
      phoneTitle: 'الهاتف المباشر',
      callAction: 'اتصال مباشر',
      whatsappTitle: 'واتساب العيادة',
      whatsappAction: 'تواصل عبر واتساب',
      addressTitle: 'عنوان العيادة',
      addressText: '٣٥٨٣ طريق الأمير محمد بن عبدالعزيز (التحلية)، حي السليمانية، الرياض ١١٤٦١، المملكة العربية السعودية',
      directionsCta: 'احصل على الاتجاهات',
      hoursTitle: 'ساعات العمل الرسمية',
      fridayBadge: 'دوام يوم الجمعة',
      mapTitle: 'خريطة موقع عيادات زيان لطب وتقويم الأسنان في الرياض',
      hours: [
        { dayKey: 'saturday', dayName: 'السبت', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'sunday', dayName: 'الأحد', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'monday', dayName: 'الإثنين', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'tuesday', dayName: 'الثلاثاء', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'wednesday', dayName: 'الأربعاء', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'thursday', dayName: 'الخميس', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'friday', dayName: 'الجمعة', hours: '4:00 PM – 8:00 PM', isFriday: true },
      ],
    },
    footer: {
      intro:
        'عيادات زيان لطب وتقويم الأسنان — رعاية سنية وتجميلية متكاملة تضع راحتك وثقتك في المقام الأول في قلب الرياض.',
      quickLinksTitle: 'روابط سريعة',
      contactTitle: 'بيانات التواصل',
      hoursTitle: 'ساعات العمل',
      hoursSummary: 'السبت – الخميس: 1:00 PM – 9:00 PM',
      fridaySummary: 'الجمعة: 4:00 PM – 8:00 PM',
      copyright: '© 2026 عيادات زيان لطب وتقويم الأسنان. جميع الحقوق محفوظة.',
      googleMapsLink: 'موقعنا على خرائط جوجل',
    },
    mobileBar: {
      call: 'اتصال',
      whatsapp: 'واتساب',
      book: 'حجز موعد',
    },
    notFound: {
      code: '404',
      title: 'الصفحة غير موجودة',
      description: 'عذراً، الصفحة التي تبحث عنها غير متاحة. يمكنك العودة إلى الصفحة الرئيسية لعيادات زيان.',
      backHome: 'العودة إلى الرئيسية',
    },
  },
  en: {
    clinicName: 'ZAYAN Dental Cosmetic Clinics',
    clinicSubtitle: 'عيادات زيان لطب وتقويم الأسنان',
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      doctors: 'Our Doctors',
      reviews: 'Reviews',
      contact: 'Contact',
      bookCta: 'Book Appointment',
      langSwitchLabel: 'العربية',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      trustRating: '4.8/5 Google Rating',
      trustReviews: '1,716 Patient Reviews',
      headline: 'Your Smile Deserves the Best.',
      subtitle:
        'Discover exceptional dental and orthodontic care designed around your comfort, confidence, and beautiful smile.',
      primaryCta: 'Book an Appointment',
      secondaryCta: 'Explore Our Services',
      imageAlt: 'Natural confident smile inside ZAYAN Dental Cosmetic Clinics in Riyadh',
      locationLine: 'Al Sulimaniyah — Tahlia Street, Riyadh',
    },
    stats: {
      ratingValue: 4.8,
      ratingSuffix: '/ 5',
      ratingLabel: 'Verified Google Rating',
      reviewsValue: 1716,
      reviewsLabel: 'Google Patient Reviews',
      careTitle: 'Patient-Focused Dental Care',
      careDesc: 'Thoughtful clinical visits designed around personal comfort and clear guidance.',
      specialtyTitle: 'Dental & Orthodontic Specialties',
      specialtyDesc: 'Integrated care uniting oral health, alignment, and aesthetic precision.',
    },
    about: {
      eyebrow: 'About ZAYAN',
      headline: 'Excellence in Every Smile.',
      paragraphs: [
        'At ZAYAN Dental Cosmetic Clinics, every visit is built around calm hospitality, clinical precision, and genuine attention to your comfort.',
        'Located on Tahlia Street in Al Sulimaniyah, Riyadh, our clinic provides dedicated dental and orthodontic care in a serene, thoughtfully designed environment focused on quality outcomes.',
      ],
      imageAlt: 'Modern architectural dental lounge and treatment environment at ZAYAN Riyadh',
      locationTag: '3583 Prince Mohammed Bin Abdulaziz Rd (Tahlia St), Al Sulimaniyah, Riyadh',
    },
    servicesSection: {
      eyebrow: 'Proposed Care Categories',
      headline: 'Comprehensive Dentistry & Smile Aesthetics',
      subtitle:
        'Explore key dental and orthodontic disciplines tailored to restore function, protect oral health, and refine natural smile harmony.',
      proposedNotice:
        'Clinic Review Note: The service categories below are curated as editable proposed categories awaiting final clinic confirmation.',
      filterAll: 'All Services',
      filterCosmetic: 'Cosmetic Care',
      filterOrtho: 'Orthodontics',
      filterGeneral: 'General & Preventive',
      learnMore: 'Learn More',
      proposedTag: 'Proposed Category',
      modalNote:
        'This overview serves as a proposed category description and can be customized to match the clinic’s finalized clinical protocols.',
      modalBookCta: 'Request Consultation',
      modalClose: 'Close',
      items: [
        {
          id: 'general-dentistry',
          categoryGroup: 'general',
          title: 'General Dentistry',
          shortDesc: 'Thorough diagnostics, gentle restorative care, and everyday protection for long-term oral health.',
          detailedDesc:
            'Comprehensive dental exams, early diagnostics, and tooth-colored restorations focused on preserving healthy natural tooth structure.',
          image: CLINIC_ASSETS.serviceGeneral,
          imageAlt: 'Bright modern general dentistry examination suite',
          highlights: [
            'Detailed clinical assessment and oral health checkups',
            'Natural-shade restorative fillings',
            'Transparent treatment walkthrough before care begins',
          ],
        },
        {
          id: 'orthodontics',
          categoryGroup: 'orthodontics',
          title: 'Orthodontics',
          shortDesc: 'Precision alignment solutions for balanced bite function and confident, harmonious smiles.',
          detailedDesc:
            'Tailored orthodontic planning designed to gently align teeth and balance jaw harmony, with discreet aesthetic options.',
          image: CLINIC_ASSETS.serviceOrthodontics,
          imageAlt: 'Clear orthodontic aligners displayed on stone pedestal',
          highlights: [
            'Comprehensive bite and alignment evaluation',
            'Consistent milestone monitoring',
            'Discreet clear-aligner and fixed orthodontic pathways',
          ],
        },
        {
          id: 'cosmetic-dentistry',
          categoryGroup: 'cosmetic',
          title: 'Cosmetic Dentistry',
          shortDesc: 'Artful smile enhancement crafted to complement your natural facial proportions.',
          detailedDesc:
            'Personalized aesthetic treatments aimed at refining tooth symmetry, contour, and natural luminosity without an artificial look.',
          image: CLINIC_ASSETS.serviceCosmetic,
          imageAlt: 'Close-up natural smile aesthetics',
          highlights: [
            'Facial-proportion-guided smile design',
            'Conservative enamel-preserving approaches',
            'Collaborative shade and shape planning',
          ],
        },
        {
          id: 'teeth-whitening',
          categoryGroup: 'cosmetic',
          title: 'Teeth Whitening',
          shortDesc: 'Safe, clinically supervised brightening treatments for a refreshed, luminous smile.',
          detailedDesc:
            'Gentle brightening protocols designed to lift everyday staining while prioritizing enamel safety and post-care comfort.',
          image: CLINIC_ASSETS.serviceWhitening,
          imageAlt: 'Smile shade consultation at ZAYAN Dental Cosmetic Clinics',
          highlights: [
            'Pre-treatment shade assessment',
            'Enamel-conscious whitening formulations',
            'Practical aftercare guidance for lasting brightness',
          ],
        },
        {
          id: 'dental-veneers',
          categoryGroup: 'cosmetic',
          title: 'Dental Veneers',
          shortDesc: 'Custom ultra-thin porcelain restorations tailored for refined shape, color, and symmetry.',
          detailedDesc:
            'Bespoke ceramic veneers crafted to address discoloration, minor spacing, and uneven edges with lifelike translucency.',
          image: CLINIC_ASSETS.serviceImplants,
          imageAlt: 'Precision ceramic veneers and restorative dental artistry',
          highlights: [
            'Custom translucency and natural shade matching',
            'Gentle tissue integration around the gumline',
            'Step-by-step aesthetic review before final placement',
          ],
        },
        {
          id: 'dental-implants',
          categoryGroup: 'general',
          title: 'Dental Implants',
          shortDesc: 'Durable, natural-looking tooth replacement restoring comfort, bite strength, and aesthetics.',
          detailedDesc:
            'Precision implant restorations engineered to replace missing teeth with stable support and seamless visual harmony.',
          image: CLINIC_ASSETS.serviceImplants,
          imageAlt: 'Precision dental implant ceramics and restorative tools',
          highlights: [
            'Careful anatomical assessment and planning',
            'Custom ceramic crowns matched to surrounding teeth',
            'Long-term functional stability and hygiene guidance',
          ],
        },
        {
          id: 'preventive-care',
          categoryGroup: 'general',
          title: 'Preventive Dental Care',
          shortDesc: 'Routine hygiene cleanings, gum health monitoring, and proactive protection for every visit.',
          detailedDesc:
            'Gentle ultrasonic scaling, polishing, and preventive periodontal checks designed to keep teeth and gums healthy year-round.',
          image: CLINIC_ASSETS.serviceGeneral,
          imageAlt: 'Modern preventive dental hygiene treatment environment',
          highlights: [
            'Gentle plaque and calculus removal',
            'Proactive gum and enamel screening',
            'Tailored daily home-care recommendations',
          ],
        },
      ],
    },
    doctorsSection: {
      eyebrow: 'Medical Team',
      headline: 'Our Doctors & Specialists',
      subtitle:
        'Structured profile frames ready for ZAYAN’s official clinicians, photos, credentials, and biographies once provided by clinic management.',
      placeholderBanner:
        'Editable Team Placeholders — Authentic doctor names, photos, and credentials will be added directly upon clinic approval.',
      photoPlaceholderLabel: 'Doctor Portrait Placeholder',
      slots: [
        {
          id: 'slot-1',
          slotLabel: 'Orthodontic Specialist (Profile Slot 01)',
          rolePlaceholder: 'Official Title & Specialty — Pending Clinic Input',
          notesPlaceholder: 'Reserved for clinician name, verified SCFHS credentials, and concise clinical biography.',
        },
        {
          id: 'slot-2',
          slotLabel: 'Cosmetic Dentist (Profile Slot 02)',
          rolePlaceholder: 'Official Title & Specialty — Pending Clinic Input',
          notesPlaceholder: 'Reserved for clinician name, verified SCFHS credentials, and concise clinical biography.',
        },
        {
          id: 'slot-3',
          slotLabel: 'General & Preventive Dentist (Profile Slot 03)',
          rolePlaceholder: 'Official Title & Specialty — Pending Clinic Input',
          notesPlaceholder: 'Reserved for clinician name, verified SCFHS credentials, and concise clinical biography.',
        },
        {
          id: 'slot-4',
          slotLabel: 'Restorative & Implant Specialist (Profile Slot 04)',
          rolePlaceholder: 'Official Title & Specialty — Pending Clinic Input',
          notesPlaceholder: 'Reserved for clinician name, verified SCFHS credentials, and concise clinical biography.',
        },
      ],
    },
    whySection: {
      eyebrow: 'Why Choose ZAYAN',
      headline: 'Thoughtful Care, From Arrival to Smile',
      subtitle: 'Every aspect of the clinic is shaped around patient reassurance, clarity, and clinical excellence.',
      pillars: [
        {
          id: 'patient-centered',
          title: 'Patient-Centered Experience',
          description: 'Unhurried consultations where your questions and goals guide every step.',
          iconKey: 'heart',
        },
        {
          id: 'specialized-care',
          title: 'Dental & Orthodontic Specialization',
          description: 'Focused expertise uniting preventive health, orthodontics, and cosmetic dentistry.',
          iconKey: 'sparkles',
        },
        {
          id: 'comfort-focus',
          title: 'Focus on Comfort & Care',
          description: 'A gentle, reassuring clinical touch designed to put every patient at ease.',
          iconKey: 'shield',
        },
        {
          id: 'clinic-environment',
          title: 'Professional Clinic Environment',
          description: 'Calm, spotless treatment rooms crafted with contemporary hospitality in mind.',
          iconKey: 'building',
        },
        {
          id: 'riyadh-location',
          title: 'Convenient Riyadh Location',
          description: 'Accessible Tahlia Street address in Al Sulimaniyah with straightforward parking access.',
          iconKey: 'mapPin',
        },
      ],
    },
    reviewsSection: {
      eyebrow: 'Patient Reviews',
      headline: 'Trusted by 1,716 Patients on Google',
      subtitle: 'Our verified Google rating reflects our dedication to gentle care, clarity, and welcoming clinic hospitality.',
      ratingValue: '4.8',
      outOf: 'out of 5',
      reviewsCount: '1,716 Google Reviews',
      verifiedSource: 'Verified listing data from Google Maps',
      transparencyNote:
        'To maintain complete authenticity, we present our verified Google rating directly and invite you to read genuine patient experiences on Google Maps.',
      googleMapsCta: 'Read Reviews on Google Maps',
    },
    bookingSection: {
      eyebrow: 'Appointment Request',
      headline: 'Request Your Visit at ZAYAN',
      subtitle:
        'Share your preferred date and treatment interest below to prepare a direct WhatsApp request for our reception team.',
      confirmationDisclaimer:
        'Please note: Submitting this form prepares a WhatsApp message to our clinic desk. Appointments are not confirmed until verified directly by ZAYAN staff.',
      fields: {
        nameLabel: 'Patient Name',
        namePlaceholder: 'Enter full name',
        phoneLabel: 'Phone Number',
        phonePlaceholder: '+966 5X XXX XXXX',
        dateLabel: 'Preferred Appointment Date',
        serviceLabel: 'Requested Service',
        servicePlaceholder: 'Choose a dental service',
        messageLabel: 'Optional Message',
        messagePlaceholder: 'Share preferred time of day or any questions for our team...',
      },
      submitCta: 'Prepare WhatsApp Request',
      preparedTitle: 'Request Prepared — Pending Clinic Confirmation',
      preparedSubtitle:
        'Click below to open WhatsApp and send your appointment details directly to our clinic reception (+966 55 441 8872).',
      whatsappSendCta: 'Send via WhatsApp',
      editRequestCta: 'Edit Details',
      summaryLabels: {
        name: 'Patient',
        phone: 'Phone',
        date: 'Preferred Date',
        service: 'Service',
        message: 'Notes',
      },
    },
    contactSection: {
      eyebrow: 'Contact & Location',
      headline: 'Visit Us on Tahlia Street, Riyadh',
      subtitle: 'Reach our reception directly by phone or WhatsApp, or navigate straight to our Al Sulimaniyah clinic.',
      phoneTitle: 'Phone',
      callAction: 'Call Clinic',
      whatsappTitle: 'WhatsApp',
      whatsappAction: 'Message on WhatsApp',
      addressTitle: 'Clinic Address',
      addressText: '3583 Prince Mohammed Bin Abdulaziz Road (Tahlia Street), Al Sulimaniyah, Riyadh 11461, Saudi Arabia.',
      directionsCta: 'Get Directions',
      hoursTitle: 'Working Hours',
      fridayBadge: 'Friday Schedule',
      mapTitle: 'Google Maps location for ZAYAN Dental Cosmetic Clinics in Riyadh',
      hours: [
        { dayKey: 'saturday', dayName: 'Saturday', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'sunday', dayName: 'Sunday', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'monday', dayName: 'Monday', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'tuesday', dayName: 'Tuesday', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'wednesday', dayName: 'Wednesday', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'thursday', dayName: 'Thursday', hours: '1:00 PM – 9:00 PM', isFriday: false },
        { dayKey: 'friday', dayName: 'Friday', hours: '4:00 PM – 8:00 PM', isFriday: true },
      ],
    },
    footer: {
      intro:
        'ZAYAN Dental Cosmetic Clinics — modern dental, cosmetic, and orthodontic care designed around comfort and trust in Riyadh.',
      quickLinksTitle: 'Navigation',
      contactTitle: 'Contact',
      hoursTitle: 'Working Hours',
      hoursSummary: 'Sat – Thu: 1:00 PM – 9:00 PM',
      fridaySummary: 'Friday: 4:00 PM – 8:00 PM',
      copyright: '© 2026 ZAYAN Dental Cosmetic Clinics. All rights reserved.',
      googleMapsLink: 'View on Google Maps',
    },
    mobileBar: {
      call: 'Call',
      whatsapp: 'WhatsApp',
      book: 'Book',
    },
    notFound: {
      code: '404',
      title: 'Page Not Found',
      description: 'The page you requested could not be found. Return to the ZAYAN Dental Cosmetic Clinics homepage.',
      backHome: 'Return to Homepage',
    },
  },
};
