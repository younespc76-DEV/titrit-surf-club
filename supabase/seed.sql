-- =============================================================================
-- OUAZZI SURF CLUB — DEVELOPMENT-ONLY SEED DATA
-- WARNING: Do NOT run this file in production. Contains concept placeholders
-- with NULL pricing and no invented customer reviews or credentials.
-- =============================================================================

INSERT INTO public.accommodations (
  slug, category, name_en, name_fr, name_ar,
  description_en, description_fr, description_ar,
  max_guests, bed_configuration, base_nightly_rate_mad, is_bookable, is_concept, sort_order
) VALUES
  (
    'shared-dormitories', 'shared-dormitory',
    'Shared Dormitories', 'Dortoirs Partagés', 'غرف مشتركة',
    'Concept design for cedar-framed bunk alcoves with privacy curtains and individual lighting.',
    'Concept architectural de lits superposés en cèdre avec rideaux d’intimité et éclairage individuel.',
    'تصميم تصوري لأسرّة خشب الأرز المزدوجة مع ستائر خصوصية وإضاءة فردية.',
    6, 'Custom cedar bunk alcoves (configuration finalized prior to launch)', NULL, true, true, 1
  ),
  (
    'private-double-rooms', 'private-double',
    'Private Double Rooms', 'Chambres Doubles Privées', 'غرف مزدوجة خاصة',
    'Concept design for serene tadelakt-plaster double rooms bathed in Atlantic light.',
    'Concept de chambres doubles en tadelakt baignées par la lumière de l’Atlantique.',
    'تصميم تصوري لغرف مزدوجة خاصة بجدران التادلاكت ونور المحيط الأطلسي.',
    2, '1 Queen / Double bed (final specs announced pre-opening)', NULL, true, true, 2
  ),
  (
    'twin-rooms', 'twin-room',
    'Twin Rooms', 'Chambres Twin', 'غرف بسريرين منفصلين',
    'Concept design for sunlit twin rooms designed for surf partners and friends.',
    'Concept de chambres twin lumineuses pensées pour les amis et partenaires de surf.',
    'تصميم تصوري لغرف مشمسة بسريرين منفصلين للأصدقاء ورفاق ركوب الأمواج.',
    2, '2 Single beds', NULL, true, true, 3
  ),
  (
    'premium-private-rooms', 'premium-private',
    'Premium Private Rooms', 'Chambres Privées Supérieures', 'غرف خاصة فاخرة',
    'Concept design for elevated coastal suites with private balcony space and artisanal finishes.',
    'Concept de suites côtières avec balcon privé et finitions artisanales.',
    'تصميم تصوري لأجنحة ساحلية راقية مع شرفة خاصة وتشطيبات تقليدية.',
    2, '1 King / Queen bed + private terrace concept', NULL, true, true, 4
  ),
  (
    'communal-spaces', 'communal-space',
    'Communal Spaces', 'Espaces Communs', 'المساحات المشتركة',
    'Concept lounge, board storage, and remote-work table built for slow mornings and conversation.',
    'Concept de salon commun, rack à planches et table de coworking.',
    'تصميم تصوري للصالون المشترك ومكان العمل عن بُعد وتخزين الألواح.',
    0, 'Shared hostel lounge & co-working concept', NULL, false, true, 5
  ),
  (
    'rooftop-terrace', 'rooftop-terrace',
    'Rooftop Terrace', 'Terrasse Panoramique', 'السطح البانورامي',
    'Concept rooftop space designed for Moroccan breakfasts, sunset tea, and Atlantic horizons.',
    'Concept de toit-terrasse pensé pour les petits-déjeuners marocains et couchers de soleil.',
    'تصميم تصوري لسطح بإطلالة أطلسية للفطور المغربي وغروب الشمس.',
    0, 'Shared ocean-facing rooftop concept', NULL, false, true, 6
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.packages (
  slug, name_en, name_fr, name_ar,
  description_en, description_fr, description_ar,
  duration_nights, base_price_mad, is_concept, sort_order
) VALUES
  ('surf-and-stay', 'Surf & Stay', 'Surf & Séjour', 'ركوب الأمواج والإقامة',
   'Balanced Atlantic week combining hostel life, daily surf rhythm, and Moroccan hospitality.',
   'Semaine équilibrée entre vie à l’auberge, rythme surf quotidien et hospitalité marocaine.',
   'أسبوع متوازن يجمع بين أجواء بيت الشباب وركوب الأمواج والضيافة المغربية.', 7, NULL, true, 1),
  ('beginner-surf-week', 'Beginner Surf Week', 'Semaine Surf Débutant', 'أسبوع ركوب الأمواج للمبتدئين',
   'Structured, welcoming introduction to ocean awareness, paddling, pop-ups, and gentle sandy breaks.',
   'Introduction bienveillante à l’océan, à la rame, au take-off et aux vagues douces.',
   'بداية مريحة وآمنة لفهم المحيط وتعلم أساسيات ركوب الأمواج على الشواطئ الرملية.', 7, NULL, true, 2),
  ('advanced-surf-adventure', 'Advanced Surf Adventure', 'Aventure Surf Confirmé', 'مغامرة الأمواج للمتقدمين',
   'Swell-timed exploration of Taghazout and neighboring coastal point breaks with local guidance.',
   'Exploration guidée des point breaks de Taghazout et de la côte au rythme de la houle.',
   'استكشاف منظم لنقاط ركوب الأمواج المتقدمة حول تاغازوت بإرشاد محلي.', 7, NULL, true, 3),
  ('digital-nomad-stay', 'Digital Nomad Stay', 'Séjour Digital Nomad', 'إقامة للرحّالة الرقميين',
   'Dawn patrol waves, focused daytime workspace, and community dinners by the Atlantic.',
   'Sessions matinales, espace de travail calme en journée et dîners communautaires.',
   'أمواج الصباح الباكر ومساحة عمل هادئة وعشاء جماعي عند الغروب.', 14, NULL, true, 4),
  ('surf-and-yoga-retreat', 'Surf & Yoga Retreat', 'Retraite Surf & Yoga', 'خلوة ركوب الأمواج واليوغا',
   'Ocean energy balanced with rooftop breathwork, mobility, and sunset recovery sessions.',
   'Énergie de l’océan équilibrée par le yoga, la mobilité et la récupération sur le toit.',
   'توازن بين طاقة المحيط وجلسات اليوغا والتمدد على السطح عند الغروب.', 7, NULL, true, 5),
  ('weekend-escape', 'Weekend Escape', 'Escapade Week-end', 'عطلة نهاية الأسبوع',
   'A restorative long-weekend reset along Taghazout’s sun-warmed coastline.',
   'Une parenthèse ressourçante d’un week-end sur la côte ensoleillée de Taghazout.',
   'استراحة قصيرة منعشة على ساحل تاغازوت المشمس.', 3, NULL, true, 6)
ON CONFLICT (slug) DO NOTHING;
