export type Money = number;
export type DateISO = string;
export type Slug = string;

export type GalleryCategory = "entrance" | "bbq" | "floor-1" | "floor-2";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
};

export type CottageImages = {
  hero: string | null;
  gallery: GalleryImage[];
};

export type ServiceGalleryImage = {
  src: string;
  alt: string;
};

export type ServiceImages = {
  hero: string | null;
  gallery: ServiceGalleryImage[];
};

export type Cottage = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  areaSqM: number | null;
  maxGuests: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  amenities: string[];
  highlights: string[];
  weekdayPrice: Money;
  weekendPrice: Money;
  deposit: Money;
  images: CottageImages;
  isAvailableForBooking: boolean;
};

export type ServiceSeason = "summer" | "winter" | "all-year";

export type ServiceUnit = "hour" | "day" | "package-10h" | "request";

export type Service = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  season: ServiceSeason;
  maxGuests: number | null;
  highlights: string[];
  unit: ServiceUnit;
  weekdayPrice: Money | null;
  weekendPrice: Money | null;
  minimum: string;
  prepayment: string;
  deposit: Money | null;
  priceOnRequest: boolean;
  images: ServiceImages;
  isAvailableForBooking: boolean;
};

export type SpecialCottageOffer = {
  cottageId: string;
  fixedDailyPrice?: Money;
  weekdayPrice?: Money;
  weekendPrice?: Money;
  priceIncreasePercent?: number;
  minNights?: number;
  disableDiscount?: boolean;
  prepayPercent?: number;
  prepayNonRefundable?: boolean;
};

export type SpecialPeriod = {
  id: string;
  title: string;
  startDate: DateISO;
  endDate: DateISO;
  isActive: boolean;
  isMock?: boolean;
  description?: string;
  cottageIds: string[];
  cottageOffers?: SpecialCottageOffer[];
  fixedNightlyPrice?: Money;
  weekdayPrice?: Money;
  weekendPrice?: Money;
  minNights?: number;
  disableDiscount?: boolean;
  prepayPercent?: number;
  prepayNonRefundable?: boolean;
  priceIncreasePercent?: number;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type Tip = {
  id: string;
  title: string;
  text: string;
  icon?: string;
};

export type PaymentMethod = {
  id: string;
  title: string;
  description: string;
  icon?: string;
  note?: string;
};

export type RuleSection = {
  id: string;
  title: string;
  paragraphs: string[];
  list?: string[];
};

export type RatingLinkId = "twogis" | "flamp" | "yandex-maps";

export type RatingLink = {
  id: RatingLinkId;
  label: string;
  url: string;
  ariaLabel: string;
};

export type LegacyRedirect = {
  source: string;
  destination: string;
  permanent: true;
};

export type BookingObjectId = string;

export type BookingRequest = {
  fullName: string;
  objectIds: BookingObjectId[];
  checkIn: DateISO;
  checkOut: DateISO;
  guests: number;
  phone: string;
  email: string;
  comment: string;
  birthday: boolean;
  consent: boolean;
  website: string;
  idempotencyKey: string;
};

export type BookingSuccessResponse = {
  ok: true;
  bookingId: string;
  message: string;
};

export type BookingErrorCode =
  | "method_not_allowed"
  | "service_unavailable"
  | "unsupported_media_type"
  | "payload_too_large"
  | "invalid_json"
  | "forbidden"
  | "validation_error"
  | "duplicate_request"
  | "too_many_requests"
  | "email_send_failed"
  | "internal_error";

export type ValidationFieldError = Partial<Record<keyof BookingRequest | "root", string>>;

export type BookingErrorResponse = {
  ok: false;
  error: BookingErrorCode;
  fields?: ValidationFieldError;
  message?: string;
};

export type BookingResponse = BookingSuccessResponse | BookingErrorResponse;

export type CalculatorInput = {
  cottageIds: string[];
  checkIn: DateISO;
  checkOut: DateISO;
  birthday: boolean;
};

export type CalculatorResult = {
  valid: boolean;
  errors: string[];
  warnings: string[];
  nights: number;
  weekdayNights: number;
  weekendNights: number;
  subtotal: Money | null;
  discountRate: number;
  discountAmount: Money | null;
  total: Money | null;
  estimatedPrepay: Money | null;
  depositTotal: Money | null;
  specialPeriodDetected: boolean;
  affectedCottageIds: string[];
  specialPeriodUrl: string;
};

export type BookingObjectOption = {
  id: string;
  label: string;
  sublabel?: string;
  kind: "cottage" | "additional-services";
};

export type HealthResponse = {
  ok: true;
};
