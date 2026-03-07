/**
 * Property Type Constants
 * Static data for property listing flow
 * Following rulebook: No console.log, proper TypeScript types
 */

export interface PropertyStructure {
  id: string;
  label: string;
  icon: string;
}

export interface PrivacyType {
  id: string;
  label: string;
  description: string;
}

export const PROPERTY_STRUCTURES: PropertyStructure[] = [
  { id: 'house', label: 'House', icon: '🏠' },
  { id: 'apartment', label: 'Flat/apartment', icon: '🏢' },
  { id: 'barn', label: 'Barn', icon: '🏚️' },
  { id: 'bnb', label: 'Bed & breakfast', icon: '🛏️' },
  { id: 'boat', label: 'Boat', icon: '⛵' },
  { id: 'cabin', label: 'Cabin', icon: '🏕️' },
  { id: 'campervan', label: 'Campervan/motorhome', icon: '🚐' },
  { id: 'casa', label: 'Casa particular', icon: '🏘️' },
  { id: 'castle', label: 'Castle', icon: '🏰' },
  { id: 'cave', label: 'Cave', icon: '⛰️' },
  { id: 'container', label: 'Container', icon: '📦' },
  { id: 'cycladic', label: 'Cycladic home', icon: '🏛️' },
  { id: 'dammuso', label: 'Dammuso', icon: '🏠' },
  { id: 'dome', label: 'Dome', icon: '⛺' },
  { id: 'earth', label: 'Earth home', icon: '🌍' },
];

export const PRIVACY_TYPES: PrivacyType[] = [
  {
    id: 'entire_place',
    label: 'An entire place',
    description: 'Guests have the whole place to themselves',
  },
  {
    id: 'private_room',
    label: 'A private room',
    description: 'Guests have their own room in a home, plus access to shared spaces',
  },
  {
    id: 'shared_room',
    label: 'A shared room',
    description: 'Guests sleep in a room or common area that may be shared with you or others',
  },
];

export const LISTING_STEP_ROUTES = {
  CHAPTER_ABOUT_YOUR_PLACE: 'chapter-about-your-place',
  STRUCTURE: 'structure',
  PRIVACY_TYPE: 'privacy-type',
  LOCATION: 'location',
  FLOOR_PLAN: 'floor-plan',
  BATHROOMS: 'bathrooms',
  OCCUPANCY: 'occupancy',
  CHAPTER_STAND_OUT: 'chapter-stand-out',
  PHOTO_LANDING: 'photos',
  TITLE: 'title',
  DESCRIPTION: 'description',
  CHAPTER_FINISH_SETUP: 'chapter-finish-setup',
  INSTANT_BOOK: 'instant-book',
  PRICE: 'price',
  PRICE_WEEKEND: 'weekend-price',
  DISCOUNT: 'discounts',
} as const;

export const STEP_TO_ROUTE: Record<string, string> = {
  CHAPTER_ABOUT_YOUR_PLACE: LISTING_STEP_ROUTES.CHAPTER_ABOUT_YOUR_PLACE,
  STRUCTURE: LISTING_STEP_ROUTES.STRUCTURE,
  PRIVACY_TYPE: LISTING_STEP_ROUTES.PRIVACY_TYPE,
  LOCATION: LISTING_STEP_ROUTES.LOCATION,
  FLOOR_PLAN: LISTING_STEP_ROUTES.FLOOR_PLAN,
  BATHROOMS: LISTING_STEP_ROUTES.BATHROOMS,
  OCCUPANCY: LISTING_STEP_ROUTES.OCCUPANCY,
  CHAPTER_STAND_OUT: LISTING_STEP_ROUTES.CHAPTER_STAND_OUT,
  PHOTO_LANDING: LISTING_STEP_ROUTES.PHOTO_LANDING,
  TITLE: LISTING_STEP_ROUTES.TITLE,
  DESCRIPTION: LISTING_STEP_ROUTES.DESCRIPTION,
  CHAPTER_FINISH_SETUP: LISTING_STEP_ROUTES.CHAPTER_FINISH_SETUP,
  INSTANT_BOOK: LISTING_STEP_ROUTES.INSTANT_BOOK,
  PRICE: LISTING_STEP_ROUTES.PRICE,
  PRICE_WEEKEND: LISTING_STEP_ROUTES.PRICE_WEEKEND,
  DISCOUNT: LISTING_STEP_ROUTES.DISCOUNT,
};
