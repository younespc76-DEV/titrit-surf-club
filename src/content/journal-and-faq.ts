import type { FaqEntry, JournalArticle } from "@/types/domain";

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "beginners-guide-to-surfing-in-taghazout",
    publishedAt: "2026-10-15",
    readingTimeMinutes: 6,
    category: { en: "Surf Guide", fr: "Guide Surf", ar: "دليل السورف" },
    title: {
      en: "A Beginner's Guide to Surfing in Taghazout",
      fr: "Guide du Débutant pour Surfer à Taghazout",
      ar: "دليل المبتدئين لركوب الأمواج في تاغازوت",
    },
    excerpt: {
      en: "Why Taghazout works so well for first-time surfers, which sandy bays to choose, and how Morocco's surf seasons differ.",
      fr: "Pourquoi Taghazout est idéal pour débuter, quelles plages de sable choisir et comment fonctionnent les saisons de houle.",
      ar: "لماذا تُعدّ تاغازوت وجهة رائعة للمبتدئين، وأي الشواطئ الرملية تناسب خطواتك الأولى، وكيف تتغير المواسم.",
    },
    coverImage: "/images/surf-beginner-lessons.webp",
    coverAlt: {
      en: "Beginner surfers carrying boards into gentle Atlantic waves",
      fr: "Surfeurs débutants entrant dans les vagues douces de l'Atlantique",
      ar: "مبتدئون يدخلون إلى أمواج الأطلسي الهادئة",
    },
    sections: [
      {
        heading: {
          en: "Why Taghazout draws surfers from everywhere",
          fr: "Pourquoi Taghazout attire les surfeurs du monde entier",
          ar: "لماذا تجذب تاغازوت راكبي الأمواج من كل العالم",
        },
        paragraphs: {
          en: [
            "Perched on Morocco's Souss-Massa Atlantic coast roughly 20 kilometers north of Agadir, Taghazout evolved from a tranquil fishing village into one of North Africa's most welcoming surf hubs.",
            "Its magic lies in coastline geometry: within a fifteen-minute stretch, rocky winter point breaks sit beside sheltered sandy beach breaks. Beginners never need to paddle into intimidating reefs when gentle sand-bottom peaks are minutes away.",
          ],
          fr: [
            "Situé sur la côte atlantique du Souss-Massa à une vingtaine de kilomètres au nord d'Agadir, Taghazout est passé d'un paisible village de pêcheurs à l'un des pôles surf les plus accueillants d'Afrique du Nord.",
            "Sa force réside dans la variété de sa côte : en quelques kilomètres seulement, des plages de sable abritées côtoient les célèbres point breaks rocheux.",
          ],
          ar: [
            "تقع تاغازوت على الساحل الأطلسي لجهة سوس ماسة على بُعد نحو 20 كيلومتراً شمال أكادير، وقد تحوّلت من قرية صيد هادئة إلى واحدة من أبرز وجهات السورف في شمال إفريقيا.",
            "يكمن سرّها في تنوّع تضاريسها الساحلية؛ إذ تجاور الشواطئ الرملية المحمية النقاط الصخرية الشهيرة على امتداد بضعة كيلومترات فقط.",
          ],
        },
      },
      {
        heading: {
          en: "Best spots & seasons for your first waves",
          fr: "Les meilleurs spots et saisons pour débuter",
          ar: "أفضل الشواطئ والمواسم لموجاتك الأولى",
        },
        paragraphs: {
          en: [
            "From May through September, the North Atlantic settles into calmer, waist-high swells—prime conditions for complete beginners and longboarders. Between October and April, larger northwest groundswells arrive; during winter, beginners stick to protected sandy bays such as Panorama Beach, Crocro in Tamraght, or the inside bay of Imsouane rather than advanced reefs like Anchor Point.",
            "Always check daily tide and swell size before entering the water, and rely on qualified local guidance whenever conditions shift.",
          ],
          fr: [
            "De mai à septembre, l'Atlantique offre des houles plus calmes, idéales pour les grands débutants. D'octobre à avril, les houles hivernales grossissent : les débutants privilégient alors des baies sablonneuses abritées comme Panorama, Crocro à Tamraght ou l'intérieur de la baie d'Imsouane plutôt que des spots experts comme Anchor Point.",
            "Vérifiez toujours la marée et la taille de la houle chaque matin et appuyez-vous sur des conseils locaux avisés.",
          ],
          ar: [
            "من مايو إلى سبتمبر تهدأ أمواج الأطلسي لتصبح مثالية تماماً للمبتدئين، بينما تجلب أشهر الشتاء (أكتوبر إلى أبريل) أمواجاً أكبر يتجه خلالها المبتدئون إلى الشواطئ الرملية المحمية مثل بانوراما وكروكرو في تامراغت أو خليج إمسوان الداخلي، بعيداً عن النقاط الصخرية المتقدمة مثل أنكور بوينت.",
            "تأكّد دائماً من حركة المدّ وارتفاع الموج يومياً واستعن بالتوجيه المحلي المختص.",
          ],
        },
      },
    ],
    takeaways: {
      en: [
        "Choose sandy-bottom breaks like Panorama Beach or Tamraght for early sessions.",
        "Avoid advanced rocky point breaks like Anchor Point until you are a confident, independent surfer.",
        "Atlantic water stays between 16°C (winter) and 21°C (late summer), so a 3/2 mm or 4/3 mm wetsuit keeps sessions comfortable.",
      ],
      fr: [
        "Privilégiez les fonds sablonneux comme Panorama ou Tamraght pour débuter.",
        "Évitez les reefs avancés comme Anchor Point tant que vous n'êtes pas pleinement autonome.",
        "L'eau oscille entre 16 °C (hiver) et 21 °C (été) : une combinaison 3/2 ou 4/3 mm est idéale.",
      ],
      ar: [
        "اختر الشواطئ الرملية مثل بانوراما أو تامراغت في جلساتك الأولى.",
        "تجنّب النقاط الصخرية المتقدمة مثل أنكور بوينت حتى تكتسب خبرة واستقلالية كاملة.",
        "تتراوح حرارة الماء بين 16° شتاءً و21° صيفاً، لذا تضمن بدلة 3/2 أو 4/3 ملم راحة مثالية.",
      ],
    },
  },
  {
    slug: "what-to-pack-for-a-surf-trip-to-morocco",
    publishedAt: "2026-10-22",
    readingTimeMinutes: 5,
    category: { en: "Travel Prep", fr: "Préparation", ar: "تجهيز الرحلة" },
    title: {
      en: "What to Pack for a Surf Trip to Morocco",
      fr: "Que Mettre dans sa Valise pour un Surf Trip au Maroc",
      ar: "ماذا تحزم لرحلة ركوب الأمواج في المغرب",
    },
    excerpt: {
      en: "From wetsuit thickness and zinc sunscreen to cool Moroccan desert evenings—a realistic, lightweight packing checklist.",
      fr: "Épaisseur de combinaison, protection solaire au zinc et soirées fraîches sur la côte : la liste essentielle.",
      ar: "من سماكة بدلة السورف وواقي الشمس حتى ملابس الأمسيات الباردة على الساحل الأطلسي.",
    },
    coverImage: "/images/surf-board-quiver.webp",
    coverAlt: {
      en: "Surfboards lined in a cedar rack beside a warm sand Moroccan wall",
      fr: "Planches de surf alignées dans un rack en cèdre",
      ar: "ألواح سورف مصفوفة في حامل خشبي",
    },
    sections: [
      {
        heading: {
          en: "Sun-warmed days, surprisingly cool Atlantic nights",
          fr: "Journées ensoleillées, soirées atlantiques fraîches",
          ar: "أيام مشمسة وليالٍ أطلسية منعشة",
        },
        paragraphs: {
          en: [
            "Many first-time visitors expect scorching heat year-round, yet Taghazout's ocean currents keep the climate remarkably mild. Winter afternoons hover pleasantly around 20°C–22°C, while evenings dip to 8°C–13°C. Packing a breathable hoodie, light windbreaker, and comfortable layers makes rooftop dinners effortless.",
            "In summer, daytime highs reach 25°C–28°C with refreshing coastal breezes and practically zero rain—pack light linen clothing, reef-safe zinc sunscreen, sunglasses, and a wide-brim hat.",
          ],
          fr: [
            "Contrairement aux idées reçues, le courant atlantique adoucit le climat de Taghazout toute l'année. L'hiver offre 20 à 22 °C en journée mais des soirées fraîches entre 8 et 13 °C : prévoyez un pull chaud et un coupe-vent léger.",
            "En été (25 à 28 °C), les brises côtières rafraîchissent l'air : privilégiez le lin léger, le zinc solaire et un chapeau.",
          ],
          ar: [
            "يُلطّف تيار المحيط الأطلسي مناخ تاغازوت طوال العام؛ ففي الشتاء تصل الحرارة نهاراً إلى 20°–22° مئوية بينما تنخفض ليلاً إلى 8°–13°، لذا يُنصح بحمل سترة دافئة لسهرات السطح.",
            "أما في الصيف فتتراوح الحرارة بين 25° و28° مع نسيم بحري عليل، مما يجعل الملابس القطنية والكتانية وواقي الشمس المقاوم للماء ضرورة أساسية.",
          ],
        },
      },
      {
        heading: {
          en: "Surf essentials & respectful village attire",
          fr: "Essentiels surf et tenues respectueuses",
          ar: "أساسيات السورف واحترام الثقافة المحلية",
        },
        paragraphs: {
          en: [
            "Bring two swimsuits so one is always dry, high-SPF mineral surf zinc for strong Moroccan UV reflection, a quick-dry poncho towel, and a reusable water bottle. Wetsuits (3/2 mm summer/autumn; 4/3 mm winter/spring) and boards can be rented locally to save baggage fees.",
            "When strolling through Taghazout village or visiting markets like Agadir's Souk El Had, throwing on a light shirt, shorts, or flowing trousers shows warm respect for local Moroccan customs.",
          ],
          fr: [
            "Emportez deux maillots, du zinc solaire haute protection, un poncho de bain et une gourde réutilisable. Les planches et combinaisons se louent aisément sur place.",
            "Dans le village ou au souk d'Agadir, des tenues décontractées et respectueuses (t-shirt, pantalon léger en lin) sont toujours appréciées.",
          ],
          ar: [
            "أحضر بدلتَي سباحة ليبقى أحدهما جافاً دائماً، وواقي شمس معدني قوي للوجه، ومنشفة سريعة الجفاف وقنينة ماء قابلة لإعادة الاستخدام.",
            "وعند التجوّل داخل القرية أو الأسواق الشعبية، يعكس ارتداء ملابس مريحة ومحتشمة احتراماً لطيفاً لعادات المجتمع المحلي.",
          ],
        },
      },
    ],
    takeaways: {
      en: [
        "Layer up for winter nights (8°C–13°C) even though days feel sunny and spring-like.",
        "Pack mineral surf zinc, lip SPF, and a quick-dry changing poncho.",
        "Bring comfortable sandals for rocky paths and Paradise Valley walks.",
      ],
      fr: [
        "Prévoyez une couche chaude pour les soirées hivernales (8–13 °C).",
        "Emportez du zinc minéral, un baume SPF et un poncho de surf.",
        "Glissez des sandales solides pour les chemins côtiers et la Vallée du Paradis.",
      ],
      ar: [
        "احمل طبقة ملابس دافئة لليالي الشتاء (8°–13° مئوية).",
        "لا تنسَ واقي الشمس المعدني ومنشفة التبديل السريعة.",
        "أحضر صندلاً متيناً للمسارات الصخرية وزيارة وادي الجنة.",
      ],
    },
  },
  {
    slug: "discovering-amazigh-culture-in-souss-massa",
    publishedAt: "2026-11-02",
    readingTimeMinutes: 6,
    category: { en: "Heritage", fr: "Patrimoine", ar: "التراث والثقافة" },
    title: {
      en: "Discovering Amazigh Culture Around Taghazout",
      fr: "Découvrir la Culture Amazighe Autour de Taghazout",
      ar: "اكتشاف الثقافة الأمازيغية حول تاغازوت",
    },
    excerpt: {
      en: "From the Amazigh soul of OUAZZI SURF CLUB (ⵡⴰⵣⵣⵉ) to argan groves, hospitality rituals, and the living heritage of Souss-Massa.",
      fr: "De l'âme amazighe de OUAZZI SURF CLUB (ⵡⴰⵣⵣⵉ) aux arganeraies et à l'hospitalité vivante du Souss-Massa.",
      ar: "من الروح الأمازيغية في OUAZZI SURF CLUB (ⵡⴰⵣⵣⵉ) إلى غابات الأركان وطقوس الضيافة الحيّة في سوس ماسة.",
    },
    coverImage: "/images/brand-amazigh-coast.webp",
    coverAlt: {
      en: "Handwoven Amazigh wool rug beside a surfboard on warm plaster",
      fr: "Tapis amazigh tissé à la main près d'une planche de surf",
      ar: "نسيج أمازيغي تقليدي بجانب لوح سورف",
    },
    sections: [
      {
        heading: {
          en: "Ouazzi (ⵡⴰⵣⵣⵉ): Amazigh heritage along the Atlantic",
          fr: "Ouazzi (ⵡⴰⵣⵣⵉ) : Héritage amazigh sur l'Atlantique",
          ar: "أوازي (ⵡⴰⵣⵣⵉ): تراث أمازيغي على ساحل الأطلسي",
        },
        paragraphs: {
          en: [
            "The Souss-Massa region surrounding Taghazout and Agadir is a proud heartland of Tashelhit Amazigh heritage—one of the indigenous languages and cultural lineages of North Africa, written in the ancient geometric Tifinagh alphabet.",
            "Across centuries of maritime navigation and mountain travel, the night stars offered orientation, calm perspective, and shared wonder—inspiring the coastal star emblem and community spirit of OUAZZI SURF CLUB.",
          ],
          fr: [
            "La région du Souss-Massa autour de Taghazout et d'Agadir est un foyer vivant de la culture amazighe tachelhit, écrite en alphabet géométrique tifinagh.",
            "Depuis des siècles, les étoiles servent de repère aux voyageurs entre océan et montagnes — inspirant l'étoile emblématique et l'esprit d'accueil de OUAZZI SURF CLUB.",
          ],
          ar: [
            "تُعدّ جهة سوس ماسة المحيطة بتاغازوت وأكادير معقلاً أصيلاً للثقافة الأمازيغية التاشلحيت وخطها الهندسي العريق تيفيناغ.",
            "وعبر القرون كانت النجوم علامة هادية للمسافرين بين البحر والجبل، ومنها استلهمنا شعار النجمة وروح الضيافة في OUAZZI SURF CLUB.",
          ],
        },
      },
      {
        heading: {
          en: "Argan groves, geometry, and generous tables",
          fr: "Arganeraies, géométrie et tables généreuses",
          ar: "غابات الأركان والهندسة وكرم المائدة",
        },
        paragraphs: {
          en: [
            "Drive just minutes inland from the ocean and the coastal hills fill with endemic argan trees, nurtured for generations by local Amazigh women's cooperatives producing culinary oil and rich almond-argan amlou.",
            "Notice the quiet geometric language everywhere—diamonds and chevrons woven into wool blankets, carved into cedar doors, and echoed across coastal architecture. Experiencing Taghazout with curiosity and respect deepens every single day spent in the waves.",
          ],
          fr: [
            "À quelques minutes de l'océan, les collines se couvrent d'arganiers endémiques, valorisés par des coopératives féminines locales qui préparent l'huile d'argan et l'amlou.",
            "On retrouve aussi ce langage géométrique dans les tissages en laine et le bois de cèdre. Découvrir Taghazout avec curiosité et respect enrichit profondément chaque journée de surf.",
          ],
          ar: [
            "على بُعد دقائق قليلة من الشاطئ تمتد تلال شجر الأركان النادر، حيث تُنتج التعاونيات النسائية المحلية زيت الأركان وأملو اللوز الشهي.",
            "كما تتجلّى الرموز الهندسية الأمازيغية في المنسوجات الصوفية ونجارة الأرز، لتمنح زيارتك لتاغازوت بُعداً إنسانياً وثقافياً لا يُنسى.",
          ],
        },
      },
    ],
    takeaways: {
      en: [
        "Learn a warm greeting: 'Azul' (Hello) and 'Tanmmirt' (Thank you) in Tamazight.",
        "Support authentic women-led argan cooperatives when purchasing oil or amlou.",
        "Embrace the unhurried rhythm of mint tea shared after ocean sessions.",
      ],
      fr: [
        "Apprenez quelques mots : « Azul » (Bonjour) et « Tanmmirt » (Merci) en tamazight.",
        "Privilégiez les coopératives féminines locales pour l'huile d'argan et l'amlou.",
        "Prenez le temps du rituel du thé à la menthe après chaque session.",
      ],
      ar: [
        "تعلّم تحية لطيفة بالأمازيغية: «أزول» (مرحباً) و«تانمّيرت» (شكراً).",
        "ادعم التعاونيات النسائية المحلية الأصيلة عند اقتناء زيت الأركان أو أملو.",
        "استمتع بهدوء جلسات الشاي بالنعناع بعد الخروج من البحر.",
      ],
    },
  },
  {
    slug: "how-to-choose-your-first-surfboard",
    publishedAt: "2026-11-12",
    readingTimeMinutes: 5,
    category: { en: "Equipment", fr: "Équipement", ar: "المعدات" },
    title: {
      en: "How to Choose Your First Surfboard",
      fr: "Comment Choisir sa Première Planche de Surf",
      ar: "كيف تختار لوح ركوب الأمواج الأول لك",
    },
    excerpt: {
      en: "Volume, outline, soft-tops versus mid-lengths—understand what actually helps you catch more waves and progress faster.",
      fr: "Volume, shape, mousse ou mid-length : comprenez ce qui vous aide réellement à prendre plus de vagues.",
      ar: "الحجم والشكل والفارق بين اللوح الإسفنجي والمتوسط — ما الذي يساعدك فعلاً على التقاط مزيد من الأمواج.",
    },
    coverImage: "/images/surfboard-static.webp",
    coverAlt: {
      en: "Custom OUAZZI mid-length cream and Atlantic blue concept surfboard",
      fr: "Concept de planche mid-length OUAZZI crème et bleu Atlantique",
      ar: "تصوّر لوح أوازي متوسط الطول",
    },
    sections: [
      {
        heading: {
          en: "Volume is your greatest ally early on",
          fr: "Le volume est votre meilleur allié au début",
          ar: "حجم اللوح هو أفضل حليف لك في البداية",
        },
        paragraphs: {
          en: [
            "The most common mistake progressing surfers make is moving onto a narrow, low-volume shortboard far too early. More waves caught equals faster progression—and catching waves easily depends on foam volume and stable width under your chest.",
            "For brand-new surfers, an 8'0\" to 9'0\" soft-top foam board gives forgiving buoyancy, safe rails, and effortless wave entry even on mellow waist-high rollers.",
          ],
          fr: [
            "L'erreur la plus courante consiste à passer trop vite sur un shortboard étroit. Plus vous prenez de vagues, plus vous progressez : la flottabilité et la stabilité restent primordiales.",
            "Pour débuter, une planche en mousse de 8'0\" à 9'0\" offre sécurité, rame facile et prise de vague immédiate.",
          ],
          ar: [
            "أكثر خطأ شائع لدى المبتدئين هو الانتقال مبكراً إلى لوح قصير وضيق. كلما التقطت أمواجاً أكثر تطوّر مستواك أسرع، وذلك يعتمد على طفو اللوح وثباته تحت الصدر.",
            "للمبتدئ تماماً، يمنح اللوح الإسفنجي بطول 8'0\" إلى 9'0\" طفواً مريحاً وأماناً أعلى ودخولاً سهلاً للموجة.",
          ],
        },
      },
      {
        heading: {
          en: "Stepping up to a 7'0\"–7'6\" mid-length",
          fr: "Évoluer vers un mid-length 7'0\"–7'6\"",
          ar: "الانتقال إلى اللوح المتوسط 7'0\"–7'6\"",
        },
        paragraphs: {
          en: [
            "Once you consistently paddle into unbroken green waves and trim diagonally down the face, a classic 7'2\" to 7'6\" mid-length egg (like our OUAZZI concept shape) offers the best of both worlds: smooth paddling glide for Morocco's long right-hand shoulders paired with crisp responsiveness through turns.",
          ],
          fr: [
            "Une fois à l'aise sur les vagues vertes et les trajectoires en diagonale, un mid-length 7'2\" à 7'6\" combine glisse fluide sur les longues épaules marocaines et vraie maniabilité en virage.",
          ],
          ar: [
            "بمجرد إتقانك ركوب الأمواج الخضراء والانسياب المائل، يقدّم اللوح المتوسط بطول 7'2\" إلى 7'6\" توازناً رائعاً بين سهولة التجديف على أمواج المغرب الطويلة وسرعة الاستجابة في الانعطاف.",
          ],
        },
      },
    ],
    takeaways: {
      en: [
        "Start on a 8'0\"–9'0\" soft-top to maximize wave count and confidence.",
        "Transition to a 7'2\"–7'6\" mid-length once trimming along unbroken green waves.",
        "Test different shapes through rentals before investing in your own travel board.",
      ],
      fr: [
        "Commencez sur une mousse 8'0\"–9'0\" pour multiplier les vagues.",
        "Passez sur un mid-length 7'2\"–7'6\" lorsque vous suivez les vagues vertes.",
        "Essayez plusieurs shapes en location avant d'acheter votre propre planche.",
      ],
      ar: [
        "ابدأ بلوح إسفنجي 8'0\"–9'0\" لزيادة عدد الأمواج التي تركبها.",
        "انتقل إلى لوح متوسط 7'2\"–7'6\" عند إتقان ركوب الأمواج الخضراء.",
        "جرّب عدة مقاسات عبر التأجير قبل شراء لوحك الخاص.",
      ],
    },
  },
  {
    slug: "exploring-moroccos-atlantic-coast",
    publishedAt: "2026-11-24",
    readingTimeMinutes: 6,
    category: { en: "Destinations", fr: "Destinations", ar: "وجهات ساحلية" },
    title: {
      en: "Exploring Morocco's Atlantic Coast: From Imsouane to Agadir",
      fr: "Explorer la Côte Atlantique du Maroc : d'Imsouane à Agadir",
      ar: "استكشاف الساحل الأطلسي للمغرب: من إمسوان إلى أكادير",
    },
    excerpt: {
      en: "A road-trip portrait of the Souss-Massa coastline—longboard bays, headland point breaks, mountain canyons, and fishing villages.",
      fr: "Un itinéraire le long du Souss-Massa : baies de longboard, point breaks, canyons montagneux et ports de pêche.",
      ar: "رحلة مصوّرة عبر ساحل سوس ماسة: خلجان اللونغ بورد، النقاط الصخرية، أودية الأطلس، وقرى الصيد.",
    },
    coverImage: "/images/explore-imsouane-bay.webp",
    coverAlt: {
      en: "Imsouane Bay coastline and turquoise waves in Morocco",
      fr: "Baie d'Imsouane et vagues turquoise au Maroc",
      ar: "ساحل خليج إمسوان ومياهه الفيروزية في المغرب",
    },
    sections: [
      {
        heading: {
          en: "North to Imsouane, inland to Paradise Valley",
          fr: "Au nord vers Imsouane, dans les terres vers la Vallée du Paradis",
          ar: "شمالاً نحو إمسوان وشرقاً نحو وادي الجنة",
        },
        paragraphs: {
          en: [
            "Heading roughly 37 km north along the coastal cliff road from Taghazout leads to Imsouane, where ochre headlands curve around one of Africa's longest peeling right-hand bays. Watching wooden fishing skiffs launch through the morning mist feels timeless.",
            "On flat-swell or recovery afternoons, turning inland about 30 km into the Atlas foothills brings you to Paradise Valley—a dramatic palm-lined sandstone gorge dotted with natural emerald swimming pools.",
          ],
          fr: [
            "À environ 37 km au nord par la route côtière se dévoile Imsouane et sa célèbre baie déroulant l'une des plus longues droites d'Afrique, rythmée par les barques de pêche dans la brume matinale.",
            "Les jours de repos, cap à 30 km dans les terres vers la Vallée du Paradis et ses vasques émeraude au milieu des palmiers.",
          ],
          ar: [
            "على بُعد نحو 37 كم شمال تاغازوت عبر الطريق الجبلي الساحلي تقع إمسوان، حيث يحتضن الخليج واحدة من أطول موجات ركوب الأمواج في إفريقيا وسط قوارب الصيد التقليدية.",
            "وفي أيام الاستراحة، يبعد وادي الجنة نحو 30 كم شرقاً في سفوح الأطلس، بين بساتين النخيل والبرك الصخرية الزمردية.",
          ],
        },
      },
      {
        heading: {
          en: "South through Tamraght, Aourir, and Agadir",
          fr: "Au sud par Tamraght, Aourir et Agadir",
          ar: "جنوباً عبر تامراغت وأورير وأكادير",
        },
        paragraphs: {
          en: [
            "South of Taghazout lie the relaxed hillsides of Tamraght (3–4 km), the banana groves and playful point break of Aourir/Banana Beach (~4 km), and Agadir (~20 km), where you can wander colorful spice stalls inside Souk El Had before catching your flight from Agadir Al Massira Airport.",
          ],
          fr: [
            "Au sud s'enchaînent Tamraght (3–4 km), les bananeraies et la vague de Banana Point à Aourir (~4 km), puis Agadir (~20 km) et son vibrant Souk El Had.",
          ],
          ar: [
            "أما جنوب تاغازوت فتتوالى قرية تامراغت (3–4 كم)، وبساتين الموز وموجة بانانا بوينت في أورير (4 كم)، ثم مدينة أكادير (20 كم) وسوق الأحد النابض بالحياة.",
          ],
        },
      },
    ],
    takeaways: {
      en: [
        "Every major highlight sits within a 5-to-50-minute scenic drive of Taghazout.",
        "Combine ocean mornings with inland Atlas excursions for a rich Moroccan trip.",
        "Visit Imsouane early in the morning for lighter winds and quieter lineups.",
      ],
      fr: [
        "Tous les sites majeurs se trouvent entre 5 et 50 minutes de Taghazout.",
        "Alternez matinées océan et escapades dans les contreforts de l'Atlas.",
        "Partez tôt pour Imsouane afin de profiter du vent léger du matin.",
      ],
      ar: [
        "تقع جميع المعالم الرئيسية ضمن مسافة 5 إلى 50 دقيقة من تاغازوت.",
        "امزج صباحات البحر بنزهات جبال الأطلس لتجربة مغربية متكاملة.",
        "يُفضّل زيارة إمسوان باكراً للاستمتاع بهدوء الرياح وصفاء الموج.",
      ],
    },
  },
  {
    slug: "planning-a-surf-holiday-in-taghazout",
    publishedAt: "2026-12-05",
    readingTimeMinutes: 5,
    category: { en: "Trip Planning", fr: "Organisation", ar: "تخطيط الرحلة" },
    title: {
      en: "Planning a Surf Holiday in Taghazout: Timing, Flights & Rhythm",
      fr: "Organiser un Séjour Surf à Taghazout : Saisons, Vols et Rythme",
      ar: "تخطيط عطلة ركوب الأمواج في تاغازوت: التوقيت والمطار والإيقاع",
    },
    excerpt: {
      en: "Everything practical you need to map out your Atlantic escape—from Agadir Airport logistics to picking the right month for your level.",
      fr: "Tous les repères pratiques pour préparer votre voyage : arrivée via Agadir (AGA), choix du mois et durée idéale.",
      ar: "كل المعلومات العملية لتخطيط رحلتك الأطلسية من مطار أكادير حتى اختيار الشهر الأنسب لمستواك.",
    },
    coverImage: "/images/explore-taghazout-sunset.webp",
    coverAlt: {
      en: "Sunset glow over Taghazout beach and fishing boats",
      fr: "Lumière du coucher de soleil sur la plage de Taghazout",
      ar: "أضواء الغروب فوق شاطئ تاغازوت",
    },
    sections: [
      {
        heading: {
          en: "Arriving smoothly via Agadir Al Massira (AGA)",
          fr: "Arriver facilement via Agadir Al Massira (AGA)",
          ar: "الوصول المريح عبر مطار أكادير المسيرة (AGA)",
        },
        paragraphs: {
          en: [
            "Agadir Al Massira Airport (AGA) sits approximately 40 to 50 kilometers south of Taghazout—typically a smooth 45-to-50-minute coastal highway drive. Direct flights connect Agadir with major European cities as well as Casablanca and Marrakech.",
            "Moroccan Dirhams (MAD) are the local currency. While major hotels accept cards, keeping cash in MAD handy is useful for village cafés, local markets, and small taxis.",
          ],
          fr: [
            "L'aéroport Agadir Al Massira (AGA) se situe à environ 40–50 km au sud de Taghazout, soit 45 à 50 minutes de route fluide par la côte.",
            "La monnaie locale est le dirham marocain (MAD) : prévoyez des espèces pour les petits cafés, marchés et déplacements dans le village.",
          ],
          ar: [
            "يبعد مطار أكادير المسيرة الدولي نحو 40 إلى 50 كيلومتراً جنوب تاغازوت، أي قرابة 45–50 دقيقة بالسيارة عبر الطريق الساحلي.",
            "العملة المحلية هي الدرهم المغربي (MAD)، ويُستحسن حمل بعض النقود النقدية للمقاهي المحلية والأسواق والتنقّلات القصيرة.",
          ],
        },
      },
      {
        heading: {
          en: "How long to stay",
          fr: "Quelle durée choisir ?",
          ar: "ما المدة المثالية للإقامة؟",
        },
        paragraphs: {
          en: [
            "A 7-night stay gives beginners genuine muscle memory across five or six sessions while leaving room for Paradise Valley, sunset yoga, and unhurried afternoons. Remote workers and surfers chasing multiple swell pulses often stay two weeks or longer to sink fully into Taghazout's rhythm.",
          ],
          fr: [
            "Un séjour de 7 nuits permet aux débutants d'ancrer de vrais réflexes en 5 ou 6 sessions tout en gardant du temps pour explorer. Les nomades digitaux choisissent souvent 14 nuits ou plus.",
          ],
          ar: [
            "تمنح إقامة 7 ليالٍ للمبتدئين وقتاً كافياً لبناء الثقة عبر خمس أو ست جلسات مع مساحة للاستكشاف، بينما يفضّل الرحّالة الرقميون إقامة أسبوعين أو أكثر للاندماج التام في إيقاع تاغازوت.",
          ],
        },
      },
    ],
    takeaways: {
      en: [
        "Fly into Agadir Al Massira (AGA), approx. 45–50 minutes from Taghazout.",
        "October–April brings peak Atlantic swells; May–September favors gentle beginner waves.",
        "Plan 7 nights for solid surf progression or 14+ nights for work-and-surf balance.",
      ],
      fr: [
        "Atterrissez à Agadir Al Massira (AGA), à 45–50 minutes de Taghazout.",
        "Octobre–avril pour les houles puissantes ; mai–septembre pour des vagues plus douces.",
        "Prévoyez 7 nuits pour progresser ou 14 nuits et plus en mode télétravail.",
      ],
      ar: [
        "الوصول عبر مطار أكادير المسيرة (AGA) على بُعد 45–50 دقيقة من تاغازوت.",
        "أكتوبر–أبريل لموسم الأمواج القوية؛ ومايو–سبتمبر للموجات الهادئة للمبتدئين.",
        "خطّط لـ 7 ليالٍ لتطوّر ملموس، أو 14 ليلة فأكثر للجمع بين العمل عن بُعد والبحر.",
      ],
    },
  },
];

export function getJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "opening-status",
    topic: "opening",
    question: {
      en: "Is OUAZZI SURF CLUB open for live stays right now?",
      fr: "OUAZZI SURF CLUB est-il déjà ouvert aux séjours ?",
      ar: "هل OUAZZI SURF CLUB مفتوح حالياً لاستقبال الحجوزات الفعلية؟",
    },
    answer: {
      en: "Not yet — OUAZZI SURF CLUB is currently an upcoming project in pre-launch mode in Taghazout, Morocco. An official opening date, confirmed street address, room inventory, and nightly MAD prices will be announced prior to launch. You can join our waitlist or submit a non-binding reservation interest today.",
      fr: "Pas encore — OUAZZI SURF CLUB est un projet en cours de préparation à Taghazout. La date d'ouverture officielle, l'adresse exacte, l'inventaire et les tarifs en MAD seront annoncés avant le lancement. Vous pouvez dès aujourd'hui vous inscrire sur la liste d'attente.",
      ar: "ليس بعد — OUAZZI SURF CLUB مشروع مستقبلي في مرحلة ما قبل الافتتاح في تاغازوت. سيُعلن موعد الافتتاح والعنوان الدقيق والأسعار بالدرهم قبل الافتتاح الرسمي، ويمكنك تسجيل اهتمامك اليوم لأولوية الوصول.",
    },
  },
  {
    id: "surfing-experience",
    topic: "surfing",
    question: {
      en: "Do I need prior surfing experience to join?",
      fr: "Faut-il déjà savoir surfer pour venir ?",
      ar: "هل أحتاج إلى خبرة سابقة في ركوب الأمواج؟",
    },
    answer: {
      en: "Not at all. Our planned surf club welcomes complete first-timers, returning beginners, intermediate surfers, and experienced point-break riders. Sessions will be grouped by skill level and matched to suitable beaches each day.",
      fr: "Pas du tout. Le futur club est conçu pour accueillir aussi bien les grands débutants que les surfeurs intermédiaires et confirmés, avec des sessions adaptées à chaque niveau.",
      ar: "إطلاقاً. نخطّط لاستقبال المبتدئين تماماً إلى جانب المتوسطين والمحترفين، مع توزيع الجلسات والشواطئ حسب مستوى كل ضيف.",
    },
  },
  {
    id: "equipment-included",
    topic: "equipment",
    question: {
      en: "Will surfboards and wetsuits be available to rent?",
      fr: "Des planches et combinaisons seront-elles disponibles à la location ?",
      ar: "هل ستتوفر ألواح السورف وبدلات السباحة للإيجار؟",
    },
    answer: {
      en: "Yes — we plan to offer a well-maintained rental quiver ranging from beginner soft-tops to mid-lengths, longboards, and seasonal 3/2 mm and 4/3 mm wetsuits. Confirmed board inventory and daily MAD tariffs will be published ahead of opening.",
      fr: "Oui — nous prévoyons un quiver entretenu allant des planches mousse aux mid-lengths et longboards, ainsi que des combinaisons 3/2 et 4/3 mm. Les tarifs en MAD seront publiés avant l'ouverture.",
      ar: "نعم، نخطّط لتوفير تشكيلة ألواح مصانة بعناية للمبتدئين والمتوسطين مع بدلات سباحة 3/2 و4/3 ملم، وستُعلن الأسعار بالدرهم قبل الافتتاح.",
    },
  },
  {
    id: "accommodation-concepts",
    topic: "accommodation",
    question: {
      en: "Are the accommodation photos shown on the website real photographs of the hostel?",
      fr: "Les photos d'hébergement sur le site sont-elles des photos réelles de l'auberge ?",
      ar: "هل صور الغرف المعروضة على الموقع هي صور حقيقية لبيت الشباب؟",
    },
    answer: {
      en: "No, and we label them transparently. Because OUAZZI SURF CLUB is in pre-launch, all room and rooftop interior visuals are illustrative architectural concepts showing our design direction. Authentic photography of our finished rooms will replace concepts before live bookings open.",
      fr: "Non, et nous l'indiquons en toute transparence. En phase de pré-lancement, les visuels intérieurs sont des concepts architecturaux illustratifs. De vraies photographies les remplaceront avant l'ouverture des réservations.",
      ar: "لا، ونوضّح ذلك بشفافية تامة. بما أن المشروع في مرحلة ما قبل الافتتاح، فإن صور الغرف والسطح هي تصوّرات معمارية توضيحية سيتم استبدالها بصور حقيقية قبل فتح الحجز المباشر.",
    },
  },
  {
    id: "what-to-bring",
    topic: "packing",
    question: {
      en: "What should I pack for a Taghazout surf stay?",
      fr: "Que faut-il prévoir dans sa valise pour Taghazout ?",
      ar: "ماذا يُنصح بإحضاره لرحلة سورف في تاغازوت؟",
    },
    answer: {
      en: "Pack two swimsuits, high-SPF mineral surf zinc, a quick-dry towel or poncho, comfortable sandals, sunglasses, and warm layers (a sweatshirt or light jacket) for breezy Atlantic evenings—especially from November to March.",
      fr: "Prévoyez deux maillots, du zinc solaire haute protection, une serviette légère, des sandales confortables et des vêtements chauds pour les soirées fraîches de l'Atlantique, surtout en hiver.",
      ar: "أحضر بدلتَي سباحة، واقي شمس معدني قوي، منشفة سريعة الجفاف، صندلاً مريحاً، وملابس دافئة لأمسيات الساحل الباردة خاصة بين نوفمبر ومارس.",
    },
  },
  {
    id: "transportation-airport",
    topic: "transport",
    question: {
      en: "How do travelers reach Taghazout from the airport?",
      fr: "Comment rejoindre Taghazout depuis l'aéroport ?",
      ar: "كيف يمكن الوصول إلى تاغازوت من المطار؟",
    },
    answer: {
      en: "The nearest airport is Agadir Al Massira Airport (AGA), roughly 40–50 km south of Taghazout (about 45–50 minutes by car or taxi). Optional airport transfer arrangements will be confirmed alongside our opening details.",
      fr: "L'aéroport le plus proche est Agadir Al Massira (AGA), situé à environ 40–50 km au sud de Taghazout (45 à 50 minutes de route). Les modalités de transfert aéroport seront confirmées à l'ouverture.",
      ar: "أقرب مطار هو مطار أكادير المسيرة الدولي (AGA) على بُعد نحو 40–50 كم جنوب تاغازوت (45–50 دقيقة بالسيارة). ستُؤكّد خيارات النقل من المطار مع تفاصيل الافتتاح.",
    },
  },
  {
    id: "booking-process",
    topic: "booking",
    question: {
      en: "How does booking work right now?",
      fr: "Comment fonctionne la réservation actuellement ?",
      ar: "كيف تعمل عملية الحجز في الوقت الحالي؟",
    },
    answer: {
      en: "While we are in pre-launch mode, our reservation interface operates as a non-binding Reservation Interest form so you can share your preferred dates, room concept, and surf goals. Live availability and instant reservations will activate only once the property is officially ready.",
      fr: "En mode pré-lancement, notre module fonctionne comme un formulaire d'intérêt sans engagement. Les disponibilités en direct et réservations fermes s'ouvriront uniquement lorsque l'établissement sera prêt.",
      ar: "خلال مرحلة ما قبل الافتتاح، يعمل نظام الحجز كنموذج تسجيل اهتمام غير مُلزم لمشاركة تفضيلاتك. وسيُفعّل الحجز الفعلي فور جاهزية المشروع رسمياً.",
    },
  },
  {
    id: "payments-currency",
    topic: "payments",
    question: {
      en: "What currency and payment methods will be accepted?",
      fr: "Quelle devise et quels moyens de paiement seront acceptés ?",
      ar: "ما العملة وطرق الدفع المعتمدة مستقبلاً؟",
    },
    answer: {
      en: "No online payments are processed during pre-launch. Once operational, Moroccan Dirham (MAD) will serve as the primary booking currency, with verified payment providers compliant with Moroccan regulations and clear cancellation policies published before opening.",
      fr: "Aucun paiement en ligne n'est encaissé durant le pré-lancement. À l'ouverture, le dirham marocain (MAD) sera la devise principale, avec des prestataires vérifiés et des conditions claires publiées au préalable.",
      ar: "لا يتم تحصيل أي مدفوعات حالياً. عند التشغيل الرسمي سيكون الدرهم المغربي (MAD) هو العملة الأساسية مع بوابات دفع مرخّصة ومعتمدة في المغرب وشروط إلغاء واضحة.",
    },
  },
  {
    id: "weather-water",
    topic: "weather",
    question: {
      en: "What are the air and ocean temperatures in Taghazout?",
      fr: "Quelles sont les températures de l'air et de l'eau à Taghazout ?",
      ar: "كيف تكون درجات حرارة الجو ومياه البحر في تاغازوت؟",
    },
    answer: {
      en: "Taghazout enjoys abundant sunshine year-round. Winter daytime air averages 20°C–22°C (nights 8°C–13°C) with water around 16°C–18°C (4/3 mm or 3/2 mm wetsuit recommended). Summer air averages 25°C–28°C with water around 19°C–21°C (3/2 mm or shorty).",
      fr: "Taghazout bénéficie d'un ensoleillement généreux toute l'année : 20–22 °C en journée l'hiver (eau 16–18 °C, combinaison 4/3 ou 3/2 mm) et 25–28 °C l'été (eau 19–21 °C).",
      ar: "تنعم تاغازوت بطقس مشمس أغلب السنة: نهاراً 20°–22° شتاءً (حرارة الماء 16°–18°) و25°–28° صيفاً (حرارة الماء 19°–21°).",
    },
  },
  {
    id: "surf-conditions",
    topic: "conditions",
    question: {
      en: "Are all Taghazout surf spots safe for beginners?",
      fr: "Tous les spots autour de Taghazout conviennent-ils aux débutants ?",
      ar: "هل جميع نقاط ركوب الأمواج في تاغازوت آمنة للمبتدئين؟",
    },
    answer: {
      en: "No. Famous spots such as Anchor Point break over rocky reefs with strong currents and technical jump-off entries meant for experienced surfers only. Beginners should stick to sandy beach breaks like Panorama Beach or Tamraght, guided by local ocean knowledge.",
      fr: "Non. Des spots célèbres comme Anchor Point déroulent sur reef rocheux avec courants et mises à l'eau techniques réservés aux surfeurs expérimentés. Les débutants doivent privilégier des plages de sable comme Panorama ou Tamraght.",
      ar: "لا. النقاط الشهيرة مثل أنكور بوينت تتكسر فوق صخور وتيارات قوية وتُناسب المتمرسين فقط، بينما يُنصح المبتدئون بالشواطئ الرملية مثل بانوراما وتامراغت مع إرشاد محلي.",
    },
  },
];
