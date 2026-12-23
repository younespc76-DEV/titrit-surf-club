import type { AccommodationConcept } from "@/types/domain";

export const ACCOMMODATIONS: AccommodationConcept[] = [
  {
    slug: "shared-dormitories",
    category: "shared-dormitory",
    isConcept: true,
    bookableUnit: true,
    name: {
      en: "Shared Dormitories",
      fr: "Dortoirs Partagés",
      ar: "غرف النوم المشتركة",
    },
    tagline: {
      en: "Crafted cedar alcoves designed for solo travelers and surf camaraderie.",
      fr: "Alcôves en cèdre pensées pour les voyageurs solos et l'esprit surf.",
      ar: "أسرّة خشب الأرز المصممة للمسافرين المنفردين وروح المجتمع.",
    },
    description: {
      en: "An architectural concept for warm, restful shared sleeping quarters featuring recessed wooden bunk alcoves, unbleached linen privacy curtains, individual warm reading sconces, and secure personal lockers.",
      fr: "Un concept architectural de dortoirs apaisants avec alcôves en bois de cèdre, rideaux d'intimité en lin naturel, liseuses individuelles et casiers sécurisés.",
      ar: "تصوّر معماري لغرف مشتركة هادئة تضم أسرّة مزدوجة من خشب الأرز مع ستائر كتان للخصوصية وإضاءة قراءة فردية وخزائن آمنة.",
    },
    editorialStory: {
      en: "Shared spaces are the heartbeat of surf travel. Our proposed dormitory concept reimagines hostel bunk living with Moroccan cedar carpentry, breathable tadelakt walls, and generous personal space so you can socialize on the terrace and rest deeply between dawn patrols.",
      fr: "Les espaces partagés sont le cœur du voyage surf. Notre concept revisite le dortoir avec menuiserie en cèdre marocain, murs en tadelakt respirants et véritable intimité pour bien récupérer entre deux sessions.",
      ar: "تُعدّ الغرف المشتركة قلب ثقافة السفر لركوب الأمواج. يُعيد هذا التصوّر ابتكار تجربة النُزل عبر نجارة الأرز المغربي وجدران التادلاكت لتمنحك راحة عميقة بعد جلسات الصباح.",
    },
    guestCapacityLabel: {
      en: "Concept: 4–6 guests (final capacity TBA)",
      fr: "Concept : 4 à 6 voyageurs (capacité finale à confirmer)",
      ar: "تصوّر: 4–6 ضيوف (تُؤكّد السعة النهائية قبل الافتتاح)",
    },
    maxGuests: 6,
    bedConfig: {
      en: "Custom cedar bunk alcoves with privacy curtains",
      fr: "Lits superposés en cèdre avec rideaux d'intimité",
      ar: "أسرّة طابقية من خشب الأرز مع ستائر خصوصية",
    },
    amenities: {
      en: [
        "Linen privacy curtains",
        "Personal reading lamp & power outlet",
        "Dedicated gear locker",
        "Natural cross-ventilation",
        "High-speed Wi-Fi planned",
        "Access to communal kitchen & rooftop",
      ],
      fr: [
        "Rideaux d'intimité en lin",
        "Liseuse et prise individuelles",
        "Casier sécurisé",
        "Ventilation naturelle",
        "Wi-Fi haut débit prévu",
        "Accès salon commun & rooftop",
      ],
      ar: [
        "ستائر خصوصية من الكتان",
        "مصباح قراءة ومقبس كهرباء فردي",
        "خزانة أمتعة آمنة",
        "تهوية ساحلية طبيعية",
        "واي فاي سريع مُخطّط له",
        "دخول للمساحات المشتركة والسطح",
      ],
    },
    nightlyRateMad: null,
    heroImage: "/images/stay-dormitory-concept.webp",
    gallery: [
      {
        src: "/images/stay-dormitory-concept.webp",
        alt: {
          en: "Illustrative architectural concept of cedar bunk alcoves in a sunlit Taghazout surf hostel dormitory",
          fr: "Concept architectural illustratif d'un dortoir en cèdre baigné de lumière à Taghazout",
          ar: "تصوّر معماري توضيحي لغرفة مشتركة بأسرّة من خشب الأرز في تاغازوت",
        },
        isConcept: true,
      },
      {
        src: "/images/stay-communal-lounge-concept.webp",
        alt: {
          en: "Illustrative concept of the shared lounge and surfboard rack area",
          fr: "Concept illustratif du salon commun et du rack à planches",
          ar: "تصوّر توضيحي للصالون المشترك ومكان ألواح السورف",
        },
        isConcept: true,
      },
    ],
  },
  {
    slug: "private-double-rooms",
    category: "private-double",
    isConcept: true,
    bookableUnit: true,
    name: {
      en: "Private Double Rooms",
      fr: "Chambres Doubles Privées",
      ar: "الغرف المزدوجة الخاصة",
    },
    tagline: {
      en: "Quiet tadelakt minimalism bathed in Atlantic morning light.",
      fr: "Minimalisme en tadelakt baigné par la lumière matinale de l'Atlantique.",
      ar: "بساطة التادلاكت الهادئة في ضوء الصباح الأطلسي.",
    },
    description: {
      en: "An architectural concept for serene private double rooms designed for couples or solo travelers seeking calm privacy—featuring sand-toned lime plaster, crisp natural linens, and terracotta accents.",
      fr: "Un concept de chambres doubles privées pour couples ou voyageurs solos en quête de sérénité : enduits à la chaux couleur sable, lin naturel et détails terracotta.",
      ar: "تصوّر لغرف مزدوجة خاصة مثالية للأزواج أو الباحثين عن الخصوصية، بجدران جيرية بلون الرمل وأقمشة كتان طبيعية وتفاصيل طينية دافئة.",
    },
    editorialStory: {
      en: "After hours in the Atlantic salt and wind, a sanctuary should feel tactile and unhurried. Smooth lime-washed surfaces keep the interior cool under Moroccan sun, while arched apertures frame the coastal sky.",
      fr: "Après des heures dans le sel et le vent de l'Atlantique, votre refuge se doit d'être apaisant. Les enduits minéraux gardent une fraîcheur naturelle sous le soleil marocain.",
      ar: "بعد ساعات طويلة في أمواج الأطلسي، تحتاج إلى ملاذ هادئ. تحافظ الجدران الجيرية الطبيعية على برودة الغرفة وتمنحك سكوناً ساحلياً مريحاً.",
    },
    guestCapacityLabel: {
      en: "Concept: 1–2 guests",
      fr: "Concept : 1 à 2 voyageurs",
      ar: "تصوّر: ضيف واحد أو ضيفان",
    },
    maxGuests: 2,
    bedConfig: {
      en: "1 Double / Queen platform bed (final specs TBA)",
      fr: "1 lit double plateforme (dimensions finales à confirmer)",
      ar: "سرير مزدوج واحد (تُؤكّد المواصفات قبل الافتتاح)",
    },
    amenities: {
      en: [
        "Private room sanctuary",
        "Natural cotton & linen bedding",
        "En-suite bathroom concept",
        "Handcrafted Moroccan textiles",
        "Workspace nook planned",
        "Rooftop terrace access",
      ],
      fr: [
        "Intimité d'une chambre privée",
        "Linge en coton et lin naturel",
        "Salle de bain privative envisagée",
        "Textiles artisanaux marocains",
        "Coin bureau prévu",
        "Accès terrasse panoramique",
      ],
      ar: [
        "غرفة خاصة هادئة",
        "مفروشات من القطن والكتان الطبيعي",
        "حمّام خاص ضمن التصوّر",
        "منسوجات مغربية تقليدية",
        "ركن مخصص للعمل",
        "دخول للسطح البانورامي",
      ],
    },
    nightlyRateMad: null,
    heroImage: "/images/stay-private-double-concept.webp",
    gallery: [
      {
        src: "/images/stay-private-double-concept.webp",
        alt: {
          en: "Illustrative architectural concept of a Moroccan coastal private double bedroom with arched ocean window",
          fr: "Concept architectural illustratif d'une chambre double privée côtière au Maroc",
          ar: "تصوّر معماري توضيحي لغرفة مزدوجة خاصة بإطلالة أطلسية",
        },
        isConcept: true,
      },
      {
        src: "/images/stay-rooftop-terrace-concept.webp",
        alt: {
          en: "Illustrative architectural concept of the shared sunset rooftop terrace",
          fr: "Concept illustratif de la terrasse panoramique au coucher du soleil",
          ar: "تصوّر توضيحي للسطح البانورامي عند غروب الشمس",
        },
        isConcept: true,
      },
    ],
  },
  {
    slug: "twin-rooms",
    category: "twin-room",
    isConcept: true,
    bookableUnit: true,
    name: {
      en: "Twin Rooms",
      fr: "Chambres Twin",
      ar: "الغرف بسريرين منفصلين",
    },
    tagline: {
      en: "Sunlit simplicity tailored for friends chasing swells together.",
      fr: "Simplicité lumineuse pensée pour les amis venus partager la houle.",
      ar: "بساطة مشرقة مُصمّمة للأصدقاء الذين يشاركون شغف الأمواج.",
    },
    description: {
      en: "An architectural concept featuring two handcrafted timber single beds layered with Amazigh-inspired woven throws, terracotta floor tiles, and clean storage for wetsuits and travel packs.",
      fr: "Un concept réunissant deux lits simples en bois habillés de plaids inspirés du tissage amazigh, carreaux terracotta et rangements pratiques.",
      ar: "تصوّر لغرفة تضم سريرين منفصلين من الخشب الطبيعي مع أغطية مستوحاة من النسيج الأمازيغي وبلاط طيني ومساحات تخزين عملية.",
    },
    editorialStory: {
      en: "Built for surf buddies, siblings, and travel companions who want their own comfortable bed without losing the relaxed warmth of a private room.",
      fr: "Pensée pour les partenaires de surf et amis souhaitant chacun leur confort tout en gardant la tranquillité d'une chambre privée.",
      ar: "مثالية للأصدقاء ورفاق السفر الذين يرغبون في راحة سرير مستقل داخل غرفة خاصة دافئة ومشرقة.",
    },
    guestCapacityLabel: {
      en: "Concept: 2 guests",
      fr: "Concept : 2 voyageurs",
      ar: "تصوّر: ضيفان",
    },
    maxGuests: 2,
    bedConfig: {
      en: "2 Single oak beds",
      fr: "2 lits simples en chêne",
      ar: "سريران فرديان من خشب البلوط",
    },
    amenities: {
      en: [
        "Two independent single beds",
        "Artisanal Amazigh throws",
        "Natural light & woven palm details",
        "Gear drying & storage planned",
        "High-speed Wi-Fi planned",
        "Full club & rooftop access",
      ],
      fr: [
        "Deux lits simples indépendants",
        "Plaids artisanaux amazighs",
        "Lumière naturelle et fibre de palmier",
        "Rangement d'équipement prévu",
        "Wi-Fi haut débit prévu",
        "Accès club et terrasse",
      ],
      ar: [
        "سريران فرديان مستقلان",
        "أغطية منسوجة بطابع أمازيغي",
        "إضاءة طبيعية وتفاصيل سعف النخيل",
        "مساحة تخزين لمعدات البحر",
        "واي فاي سريع مُخطّط له",
        "دخول كامل للنادي والسطح",
      ],
    },
    nightlyRateMad: null,
    heroImage: "/images/stay-twin-room-concept.webp",
    gallery: [
      {
        src: "/images/stay-twin-room-concept.webp",
        alt: {
          en: "Illustrative architectural concept of a sunlit Moroccan twin room with Amazigh woven textiles",
          fr: "Concept architectural illustratif d'une chambre twin marocaine lumineuse",
          ar: "تصوّر معماري توضيحي لغرفة بسريرين منفصلين بطابع أمازيغي",
        },
        isConcept: true,
      },
    ],
  },
  {
    slug: "premium-private-rooms",
    category: "premium-private",
    isConcept: true,
    bookableUnit: true,
    name: {
      en: "Premium Private Rooms",
      fr: "Chambres Privées Supérieures",
      ar: "الغرف الخاصة الفاخرة",
    },
    tagline: {
      en: "Elevated coastal living with carved cedar details and ocean breezes.",
      fr: "Art de vivre côtier avec cèdre sculpté et brise atlantique.",
      ar: "إقامة ساحلية راقية بتفاصيل خشب الأرز المنحوت ونسيم البحر.",
    },
    description: {
      en: "Our highest-tier concept room category: expansive plaster volumes, private balcony aspirations, flowing linen drapery, and elevated artisanal Moroccan finishes for longer restorative stays.",
      fr: "Notre catégorie conceptuelle la plus spacieuse : volumes généreux, balcon privé envisagé, rideaux de lin léger et finitions artisanales marocaines.",
      ar: "أرقى فئة إقامة تصوّرية لدينا: مساحات رحبة، شرفة خاصة مُقترحة، ستائر كتان منسدلة وتشطيبات مغربية حرفية للإقامات الطويلة.",
    },
    editorialStory: {
      en: "Designed for travelers who love the communal heartbeat of a surf club downstairs and an unhurried, horizon-facing retreat upstairs.",
      fr: "Imaginée pour ceux qui aiment la convivialité du surf club tout en savourant un refuge calme tourné vers l'horizon.",
      ar: "مُصمّمة للمسافرين الذين يستمتعون بحيوية نادي السورف في الأسفل ويبحثون عن ملاذ هادئ بإطلالة ساحرة في الأعلى.",
    },
    guestCapacityLabel: {
      en: "Concept: 2 guests",
      fr: "Concept : 2 voyageurs",
      ar: "تصوّر: ضيفان",
    },
    maxGuests: 2,
    bedConfig: {
      en: "1 King / Queen bed + private outdoor nook concept",
      fr: "1 grand lit + espace balcon privé conceptuel",
      ar: "سرير كبير مع شرفة خاصة ضمن التصوّر",
    },
    amenities: {
      en: [
        "Private balcony concept",
        "Carved Moroccan cedar detailing",
        "Generous seating & remote-work desk",
        "Private en-suite bath concept",
        "Priority surf storage planned",
        "Panoramic rooftop access",
      ],
      fr: [
        "Concept de balcon privé",
        "Menuiserie en cèdre sculpté",
        "Espace détente et bureau",
        "Salle de bain privative",
        "Rangement planches dédié prévu",
        "Accès toit-terrasse panoramique",
      ],
      ar: [
        "تصوّر شرفة خاصة مطلّة",
        "تفاصيل خشب الأرز المغربي المنحوت",
        "مساحة جلوس ومكتب للعمل عن بُعد",
        "حمّام خاص متكامل",
        "تخزين مخصّص لألواح السورف",
        "دخول للسطح البانورامي",
      ],
    },
    nightlyRateMad: null,
    heroImage: "/images/stay-premium-suite-concept.webp",
    gallery: [
      {
        src: "/images/stay-premium-suite-concept.webp",
        alt: {
          en: "Illustrative architectural concept of a premium Moroccan coastal suite with cedar archway and ocean balcony",
          fr: "Concept architectural illustratif d'une suite privée côtière avec arche en cèdre",
          ar: "تصوّر معماري توضيحي لجناح ساحلي خاص بقوس من خشب الأرز وشرفة على المحيط",
        },
        isConcept: true,
      },
    ],
  },
  {
    slug: "communal-spaces",
    category: "communal-space",
    isConcept: true,
    bookableUnit: false,
    name: {
      en: "Communal Spaces",
      fr: "Espaces Communs",
      ar: "المساحات المشتركة",
    },
    tagline: {
      en: "A warm cedar table for remote work, shared stories, and salt-dried boards.",
      fr: "Une grande table en cèdre pour travailler, échanger et ranger les planches.",
      ar: "طاولة أرز دافئة للعمل عن بُعد والحكايات المشتركة وتخزين الألواح.",
    },
    description: {
      en: "Our concept heart of the hostel: a sunlit communal lounge and creative co-working area framed by terracotta bejmat tiles, board racks, and quiet corners for reading or planning tomorrow's swell.",
      fr: "Le cœur conceptuel de la maison : un salon baigné de lumière naturelle, une zone coworking, des carreaux bejmat et un rack à planches.",
      ar: "قلب بيت الشباب التصوّري: صالة مشمسة ومساحة عمل مشتركة بأرضيات طينية مغربية ورفوف مخصّصة لألواح السورف.",
    },
    editorialStory: {
      en: "True surf hostels come alive between sessions. This envisioned space welcomes digital nomads between calls, friends reviewing surf forecasts, and evening storytellers over mint tea.",
      fr: "Un vrai surf hostel prend vie entre les sessions. Cet espace accueille aussi bien les nomades digitaux que les discussions autour des prévisions de houle.",
      ar: "تنبض بيوت السورف بالحياة بين جلسات البحر؛ هنا يلتقي الرحّالة الرقميون والأصدقاء لمراجعة توقعات الأمواج وتبادل القصص.",
    },
    guestCapacityLabel: {
      en: "Shared guest space (concept)",
      fr: "Espace partagé pour tous les hôtes (concept)",
      ar: "مساحة مشتركة لجميع النزلاء (تصوّر)",
    },
    maxGuests: 0,
    bedConfig: {
      en: "Lounge, co-working table & board storage concept",
      fr: "Salon, table coworking et rack à planches",
      ar: "صالة جلوس وطاولة عمل مشترك ومخزن ألواح",
    },
    amenities: {
      en: [
        "Long solid cedar work & dining table",
        "Dedicated board rack & rinse zone",
        "Curated surf & Morocco library",
        "Fast fiber Wi-Fi planned",
        "Natural dappled daylight",
      ],
      fr: [
        "Grande table en cèdre massif",
        "Rack à planches et zone de rinçage",
        "Bibliothèque surf & culture marocaine",
        "Wi-Fi fibre prévu",
        "Lumière naturelle filtrée",
      ],
      ar: [
        "طاولة طويلة من خشب الأرز الطبيعي",
        "رفوف لألواح السورف ومنطقة شطف",
        "مكتبة عن السورف والثقافة المغربية",
        "إنترنت ألياف بصرية مُخطّط له",
        "إضاءة طبيعية هادئة",
      ],
    },
    nightlyRateMad: null,
    heroImage: "/images/stay-communal-lounge-concept.webp",
    gallery: [
      {
        src: "/images/stay-communal-lounge-concept.webp",
        alt: {
          en: "Illustrative concept of TITRIT communal lounge with cedar table and surfboards",
          fr: "Concept illustratif du salon commun TITRIT avec table en cèdre et planches",
          ar: "تصوّر توضيحي للصالة المشتركة وطاولة الأرز وألواح السورف",
        },
        isConcept: true,
      },
    ],
  },
  {
    slug: "rooftop-terrace",
    category: "rooftop-terrace",
    isConcept: true,
    bookableUnit: false,
    name: {
      en: "Rooftop Terrace",
      fr: "Terrasse Panoramique",
      ar: "السطح البانورامي",
    },
    tagline: {
      en: "Golden-hour horizons, morning msemen, and starlight nights.",
      fr: "Horizons dorés, petits-déjeuners marocains et nuits étoilées.",
      ar: "آفاق الغروب الذهبي، فطور المسمن الصباحي، وليالي النجوم.",
    },
    description: {
      en: "Our signature rooftop concept: lime-plaster banquettes, terracotta linen cushions, a woven palm pergola, and uninterrupted open-air views designed for sunrise stretches, shared dinners, and stargazing.",
      fr: "Notre concept de toit-terrasse signature : banquettes maçonnées, coussins terracotta, pergola en palme tressée pour le yoga du matin, les dîners et le coucher de soleil.",
      ar: "تصوّرنا المميّز للسطح: جلسات مبنية بالجير ووسائد طينية وعريشة من سعف النخيل، مُصمّمة لليوغا الصباحية والعشاء الجماعي ومراقبة النجوم.",
    },
    editorialStory: {
      en: "In Taghazout, the day begins with checking the ocean lines from above and ends watching the Atlantic slip from amber into midnight blue beneath the stars—our namesake Titrit.",
      fr: "À Taghazout, la journée commence en observant les lignes de houle depuis les hauteurs et s'achève quand l'Atlantique passe de l'ambre au bleu nuit sous les étoiles.",
      ar: "في تاغازوت، يبدأ اليوم بمراقبة خطوط الأمواج من الأعلى وينتهي حين يتحوّل الأطلسي من العنبر إلى الأزرق الليلي تحت نجمة تيتريت.",
    },
    guestCapacityLabel: {
      en: "Shared open-air terrace (concept)",
      fr: "Terrasse plein air partagée (concept)",
      ar: "سطح مفتوح مشترك (تصوّر)",
    },
    maxGuests: 0,
    bedConfig: {
      en: "Rooftop dining, lounge & sunset yoga deck concept",
      fr: "Espace petit-déjeuner, salon et yoga coucher de soleil",
      ar: "مساحة فطور وجلوس ويوغا عند الغروب",
    },
    amenities: {
      en: [
        "Woven palm pergola shade",
        "Sunset tea & breakfast setting",
        "Yoga & mobility deck space",
        "Evening lantern atmosphere",
        "Atlantic horizon orientation planned",
      ],
      fr: [
        "Pergola ombragée en palme",
        "Cadre petit-déjeuner & thé au coucher du soleil",
        "Espace yoga & étirements",
        "Ambiance lanternes en soirée",
        "Orientation océan envisagée",
      ],
      ar: [
        "عريشة ظليلة من سعف النخيل",
        "جلسة فطور وشاي وقت الغروب",
        "مساحة لليوغا والتمدد بعد السورف",
        "إضاءة فوانيس مسائية دافئة",
        "إطلالة نحو الأفق الأطلسي ضمن التصوّر",
      ],
    },
    nightlyRateMad: null,
    heroImage: "/images/stay-rooftop-terrace-concept.webp",
    gallery: [
      {
        src: "/images/stay-rooftop-terrace-concept.webp",
        alt: {
          en: "Illustrative concept of a Moroccan surf hostel rooftop terrace at golden hour overlooking the Atlantic",
          fr: "Concept illustratif d'un toit-terrasse d'auberge de surf marocaine face à l'Atlantique",
          ar: "تصوّر توضيحي لسطح بيت شباب للسورف يطل على المحيط الأطلسي عند الغروب",
        },
        isConcept: true,
      },
    ],
  },
];

export function getAccommodationBySlug(slug: string): AccommodationConcept | undefined {
  return ACCOMMODATIONS.find((item) => item.slug === slug);
}
