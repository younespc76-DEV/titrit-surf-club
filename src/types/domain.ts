export type Locale = "en" | "fr" | "ar";

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export type AccommodationCategory =
  | "shared-dormitory"
  | "private-double"
  | "twin-room"
  | "premium-private"
  | "communal-space"
  | "rooftop-terrace";

export interface AccommodationConcept {
  slug: string;
  category: AccommodationCategory;
  isConcept: boolean;
  bookableUnit: boolean;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  editorialStory: LocalizedText;
  guestCapacityLabel: LocalizedText;
  maxGuests: number;
  bedConfig: LocalizedText;
  amenities: LocalizedList;
  /** Null in prelaunch mode until owner confirms published nightly rates in MAD */
  nightlyRateMad: number | null;
  heroImage: string;
  gallery: {
    src: string;
    alt: LocalizedText;
    isConcept: boolean;
  }[];
}

export type SurfSkillLevel = "beginner" | "intermediate" | "advanced" | "all-levels";

export interface SurfServiceItem {
  id: string;
  slug: string;
  route: "/surf/lessons" | "/surf/rentals" | "/surf/guiding";
  category: "lessons" | "coaching" | "guiding" | "rentals";
  skillLevel: SurfSkillLevel;
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  sessionDuration: LocalizedText;
  whatToExpect: LocalizedList;
  equipmentIncluded: LocalizedList;
  safetyNote: LocalizedText;
  priceMad: number | null;
  image: string;
  isConcept: boolean;
}

export interface SurfPackageConcept {
  slug: string;
  isConcept: boolean;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  durationLabel: LocalizedText;
  recommendedNights: number;
  accommodationSummary: LocalizedText;
  surfSessionsSummary: LocalizedText;
  equipmentSummary: LocalizedText;
  mealsSummary: LocalizedText;
  included: LocalizedList;
  excluded: LocalizedList;
  optionalActivities: LocalizedList;
  priceMad: number | null;
  heroImage: string;
  highlightTag: LocalizedText;
}

export interface LifestyleExperience {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  image: string;
  isConcept: boolean;
}

export interface TaghazoutDestination {
  id: string;
  name: string;
  localizedName: LocalizedText;
  kind: "surf-spot" | "village" | "nature" | "city";
  distanceFromTaghazout: LocalizedText;
  driveTime: LocalizedText;
  waveType: LocalizedText;
  skillLevel: SurfSkillLevel | "non-surf";
  skillGuidance: LocalizedText;
  description: LocalizedText;
  coordinates: { lat: number; lng: number };
  /** SVG viewport map position (0..1000 x 0..640) accurately scaled from verified coordinates */
  mapPoint: { x: number; y: number };
  image: string;
  isRealLocationPhoto: boolean;
}

export type GalleryCategory =
  | "surf"
  | "taghazout"
  | "lifestyle"
  | "accommodation"
  | "culture";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  src: string;
  width: number;
  height: number;
  title: LocalizedText;
  caption: LocalizedText;
  alt: LocalizedText;
  imageKind: "concept" | "real-location";
}

export interface JournalArticle {
  slug: string;
  publishedAt: string;
  readingTimeMinutes: number;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  coverImage: string;
  coverAlt: LocalizedText;
  sections: {
    heading: LocalizedText;
    paragraphs: Record<Locale, string[]>;
  }[];
  takeaways: LocalizedList;
}

export interface FaqEntry {
  id: string;
  topic:
    | "surfing"
    | "equipment"
    | "accommodation"
    | "packing"
    | "transport"
    | "booking"
    | "payments"
    | "weather"
    | "conditions"
    | "opening";
  question: LocalizedText;
  answer: LocalizedText;
}

export type AdminRole =
  | "owner"
  | "manager"
  | "receptionist"
  | "surf_instructor"
  | "content_editor";

export interface AuthenticatedReview {
  id: string;
  guestName: string;
  country: string;
  stayPeriod: string;
  rating: number;
  quote: string;
  verifiedBookingId: string;
}
