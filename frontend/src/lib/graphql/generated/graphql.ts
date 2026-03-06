import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  JSON: { input: Record<string, any>; output: Record<string, any>; }
  Upload: { input: File; output: File; }
};

export type BathroomInput = {
  bathroom_count?: InputMaybe<Scalars['Int']['input']>;
  bathroom_type?: InputMaybe<Scalars['String']['input']>;
};

export type CreatePropertyDraftResponse = {
  __typename?: 'CreatePropertyDraftResponse';
  data?: Maybe<PropertyDraftResponse>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type DeletePropertyImageResponse = {
  __typename?: 'DeletePropertyImageResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type DeleteUserResponse = {
  __typename?: 'DeleteUserResponse';
  data?: Maybe<Scalars['Boolean']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type DiscountInput = {
  early_bird_discount_percent?: InputMaybe<Scalars['Float']['input']>;
  last_minute_discount_percent?: InputMaybe<Scalars['Float']['input']>;
  monthly_discount_percent?: InputMaybe<Scalars['Float']['input']>;
  weekly_discount_percent?: InputMaybe<Scalars['Float']['input']>;
};

export type FloorPlanInput = {
  adults?: InputMaybe<Scalars['Int']['input']>;
  bedrooms?: InputMaybe<Scalars['Int']['input']>;
  beds?: InputMaybe<Scalars['Int']['input']>;
  children?: InputMaybe<Scalars['Int']['input']>;
  floor_number?: InputMaybe<Scalars['Int']['input']>;
  infants?: InputMaybe<Scalars['Int']['input']>;
  max_guests?: InputMaybe<Scalars['Int']['input']>;
};

export type GetAllUsersResponse = {
  __typename?: 'GetAllUsersResponse';
  data?: Maybe<Array<Maybe<UserRow>>>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GetMeResponse = {
  __typename?: 'GetMeResponse';
  data?: Maybe<MeUser>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GetPropertyHouseRulesResponse = {
  __typename?: 'GetPropertyHouseRulesResponse';
  data?: Maybe<HouseRulesData>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GetPropertyImagesResponse = {
  __typename?: 'GetPropertyImagesResponse';
  data?: Maybe<Array<Maybe<PropertyPhoto>>>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GetPropertyLocationResponse = {
  __typename?: 'GetPropertyLocationResponse';
  data?: Maybe<PropertyAddressLocation>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GetPropertyPricingResponse = {
  __typename?: 'GetPropertyPricingResponse';
  data?: Maybe<PropertyPricingData>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GetPropertySpaceDetailsResponse = {
  __typename?: 'GetPropertySpaceDetailsResponse';
  data?: Maybe<PropertySpaceDetailsData>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GetUserByIdResponse = {
  __typename?: 'GetUserByIdResponse';
  data?: Maybe<UserDetail>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GetUserPropertyListingsResponse = {
  __typename?: 'GetUserPropertyListingsResponse';
  data?: Maybe<PropertyListingsData>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GoogleAuthPayload = {
  __typename?: 'GoogleAuthPayload';
  user?: Maybe<GoogleAuthUser>;
};

export type GoogleAuthResponse = {
  __typename?: 'GoogleAuthResponse';
  data?: Maybe<GoogleAuthPayload>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type GoogleAuthUser = {
  __typename?: 'GoogleAuthUser';
  emailVerified?: Maybe<Scalars['Boolean']['output']>;
  isNewUser?: Maybe<Scalars['Boolean']['output']>;
  requiresVerification?: Maybe<Scalars['Boolean']['output']>;
  roles?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  usr_email?: Maybe<Scalars['String']['output']>;
  usr_first_name?: Maybe<Scalars['String']['output']>;
  usr_id?: Maybe<Scalars['Int']['output']>;
  usr_last_name?: Maybe<Scalars['String']['output']>;
  usr_profile_picture?: Maybe<Scalars['String']['output']>;
};

export type GuestCapacity = {
  __typename?: 'GuestCapacity';
  adults?: Maybe<Scalars['Int']['output']>;
  bedrooms?: Maybe<Scalars['Int']['output']>;
  beds?: Maybe<Scalars['Int']['output']>;
  children?: Maybe<Scalars['Int']['output']>;
  infants?: Maybe<Scalars['Int']['output']>;
  max_guests?: Maybe<Scalars['Int']['output']>;
};

export type HouseRulesData = {
  __typename?: 'HouseRulesData';
  additional_data?: Maybe<Scalars['JSON']['output']>;
  commercialPhotographyAllowed?: Maybe<Scalars['Boolean']['output']>;
  eventsAllowed?: Maybe<Scalars['Boolean']['output']>;
  guest_capacity?: Maybe<GuestCapacity>;
  pets?: Maybe<PropertyPets>;
  quiet_hours?: Maybe<PropertyQuietHours>;
  smokingAllowed?: Maybe<Scalars['Boolean']['output']>;
};

export enum ListingStep {
  Bathrooms = 'BATHROOMS',
  ChapterAboutYourPlace = 'CHAPTER_ABOUT_YOUR_PLACE',
  ChapterFinishSetup = 'CHAPTER_FINISH_SETUP',
  ChapterStandOut = 'CHAPTER_STAND_OUT',
  Description = 'DESCRIPTION',
  Discount = 'DISCOUNT',
  FloorPlan = 'FLOOR_PLAN',
  InstantBook = 'INSTANT_BOOK',
  Location = 'LOCATION',
  Occupancy = 'OCCUPANCY',
  PhotoLanding = 'PHOTO_LANDING',
  Price = 'PRICE',
  PriceWeekend = 'PRICE_WEEKEND',
  PrivacyType = 'PRIVACY_TYPE',
  Structure = 'STRUCTURE',
  Title = 'TITLE'
}

export type ListingStepInput = {
  bathrooms?: InputMaybe<Array<InputMaybe<BathroomInput>>>;
  description?: InputMaybe<Scalars['String']['input']>;
  discounts?: InputMaybe<DiscountInput>;
  floor_plan?: InputMaybe<FloorPlanInput>;
  instant_book?: InputMaybe<Scalars['Boolean']['input']>;
  location?: InputMaybe<LocationInput>;
  pricing?: InputMaybe<PricingInput>;
  privacy_type?: InputMaybe<Scalars['String']['input']>;
  structure?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  weekend_pricing?: InputMaybe<WeekendPricingInput>;
};

export type LocationInput = {
  address_line1: Scalars['String']['input'];
  address_line2?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country: Scalars['String']['input'];
  latitude?: InputMaybe<Scalars['Float']['input']>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  postal_code?: InputMaybe<Scalars['String']['input']>;
  state?: InputMaybe<Scalars['String']['input']>;
};

export type LoggedInUser = {
  __typename?: 'LoggedInUser';
  emailVerified?: Maybe<Scalars['Boolean']['output']>;
  requiresVerification?: Maybe<Scalars['Boolean']['output']>;
  roles?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  usr_email?: Maybe<Scalars['String']['output']>;
  usr_first_name?: Maybe<Scalars['String']['output']>;
  usr_id?: Maybe<Scalars['Int']['output']>;
  usr_last_name?: Maybe<Scalars['String']['output']>;
};

export type LoginAuthPayload = {
  __typename?: 'LoginAuthPayload';
  user?: Maybe<LoggedInUser>;
};

export type LoginResponse = {
  __typename?: 'LoginResponse';
  data?: Maybe<LoginAuthPayload>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type LogoutResponse = {
  __typename?: 'LogoutResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type MeUser = {
  __typename?: 'MeUser';
  roles?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  usr_address_line1?: Maybe<Scalars['String']['output']>;
  usr_address_line2?: Maybe<Scalars['String']['output']>;
  usr_city?: Maybe<Scalars['String']['output']>;
  usr_created_at?: Maybe<Scalars['String']['output']>;
  usr_email?: Maybe<Scalars['String']['output']>;
  usr_first_name?: Maybe<Scalars['String']['output']>;
  usr_id?: Maybe<Scalars['Int']['output']>;
  usr_is_active?: Maybe<Scalars['Boolean']['output']>;
  usr_is_enabled?: Maybe<Scalars['Boolean']['output']>;
  usr_last_login?: Maybe<Scalars['String']['output']>;
  usr_last_name?: Maybe<Scalars['String']['output']>;
  usr_phone_number?: Maybe<Scalars['String']['output']>;
  usr_postcode?: Maybe<Scalars['String']['output']>;
};

export type PricingInput = {
  base_price: Scalars['Float']['input'];
  cleaning_fee?: InputMaybe<Scalars['Float']['input']>;
  currency?: InputMaybe<Scalars['String']['input']>;
  service_fee?: InputMaybe<Scalars['Float']['input']>;
};

export type PropertyAddressLocation = {
  __typename?: 'PropertyAddressLocation';
  proloc_address_line1?: Maybe<Scalars['String']['output']>;
  proloc_address_line2?: Maybe<Scalars['String']['output']>;
  proloc_city?: Maybe<Scalars['String']['output']>;
  proloc_country?: Maybe<Scalars['String']['output']>;
  proloc_latitude?: Maybe<Scalars['Float']['output']>;
  proloc_longitude?: Maybe<Scalars['Float']['output']>;
  proloc_postal_code?: Maybe<Scalars['String']['output']>;
  proloc_state?: Maybe<Scalars['String']['output']>;
};

export type PropertyDescription = {
  __typename?: 'PropertyDescription';
  pro_description?: Maybe<Scalars['String']['output']>;
  pro_guest_access?: Maybe<Scalars['String']['output']>;
  pro_interaction_guests?: Maybe<Scalars['String']['output']>;
  pro_other_details?: Maybe<Scalars['String']['output']>;
  pro_your_property?: Maybe<Scalars['String']['output']>;
};

export type PropertyDetails = {
  __typename?: 'PropertyDetails';
  pro_listing_floor?: Maybe<Scalars['Int']['output']>;
  pro_property_size?: Maybe<Scalars['Float']['output']>;
  pro_property_type?: Maybe<Scalars['String']['output']>;
  pro_size_unit?: Maybe<Scalars['String']['output']>;
  pro_total_floors?: Maybe<Scalars['Int']['output']>;
  pro_year_built?: Maybe<Scalars['Int']['output']>;
};

export type PropertyDraftResponse = {
  __typename?: 'PropertyDraftResponse';
  message?: Maybe<Scalars['String']['output']>;
  next_step?: Maybe<Scalars['String']['output']>;
  pro_id: Scalars['Int']['output'];
  pro_status: Scalars['String']['output'];
};

export type PropertyListingPaginationInfo = {
  __typename?: 'PropertyListingPaginationInfo';
  currentPage?: Maybe<Scalars['Int']['output']>;
  total?: Maybe<Scalars['Int']['output']>;
  totalPages?: Maybe<Scalars['Int']['output']>;
};

export type PropertyListingsData = {
  __typename?: 'PropertyListingsData';
  pagination?: Maybe<PropertyListingPaginationInfo>;
  properties?: Maybe<Array<Maybe<UserPropertyListing>>>;
};

export type PropertyPets = {
  __typename?: 'PropertyPets';
  allowed?: Maybe<Scalars['Boolean']['output']>;
  number_of_pets?: Maybe<Scalars['Int']['output']>;
};

export type PropertyPhoto = {
  __typename?: 'PropertyPhoto';
  created_at?: Maybe<Scalars['String']['output']>;
  image_url?: Maybe<Scalars['String']['output']>;
  pro_pho_caption?: Maybe<Scalars['String']['output']>;
  pro_pho_id?: Maybe<Scalars['Int']['output']>;
  pro_pho_is_cover?: Maybe<Scalars['Boolean']['output']>;
  pro_pho_name?: Maybe<Scalars['String']['output']>;
  pro_pho_pro_id?: Maybe<Scalars['Int']['output']>;
  pro_pho_sort_order?: Maybe<Scalars['Int']['output']>;
};

export type PropertyPricingData = {
  __typename?: 'PropertyPricingData';
  base_price?: Maybe<Scalars['Float']['output']>;
  cleaning_fee?: Maybe<Scalars['Float']['output']>;
  currency?: Maybe<Scalars['String']['output']>;
  monthly_discount_percent?: Maybe<Scalars['Float']['output']>;
  service_fee?: Maybe<Scalars['Float']['output']>;
  weekend_price?: Maybe<Scalars['Float']['output']>;
  weekend_pricing_enabled?: Maybe<Scalars['Boolean']['output']>;
  weekly_discount_percent?: Maybe<Scalars['Float']['output']>;
};

export type PropertyProgressData = {
  __typename?: 'PropertyProgressData';
  completed_count?: Maybe<Scalars['Int']['output']>;
  completed_steps?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  next_step?: Maybe<Scalars['String']['output']>;
  pro_id?: Maybe<Scalars['Int']['output']>;
  pro_status?: Maybe<Scalars['String']['output']>;
  total_steps?: Maybe<Scalars['Int']['output']>;
};

export type PropertyProgressResponse = {
  __typename?: 'PropertyProgressResponse';
  data?: Maybe<PropertyProgressData>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type PropertyQuietHours = {
  __typename?: 'PropertyQuietHours';
  enabled?: Maybe<Scalars['Boolean']['output']>;
  end_time?: Maybe<Scalars['String']['output']>;
  start_time?: Maybe<Scalars['String']['output']>;
};

export type PropertySpaceDetailsData = {
  __typename?: 'PropertySpaceDetailsData';
  description?: Maybe<PropertyDescription>;
  pro_id?: Maybe<Scalars['Int']['output']>;
  property_details?: Maybe<PropertyDetails>;
  title?: Maybe<Scalars['String']['output']>;
};

export type RefreshTokenResponse = {
  __typename?: 'RefreshTokenResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type RegisterAuthPayload = {
  __typename?: 'RegisterAuthPayload';
  user?: Maybe<RegisteredUser>;
};

export type RegisterResponse = {
  __typename?: 'RegisterResponse';
  data?: Maybe<RegisterAuthPayload>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type RegisteredUser = {
  __typename?: 'RegisteredUser';
  emailVerified?: Maybe<Scalars['Boolean']['output']>;
  requiresVerification?: Maybe<Scalars['Boolean']['output']>;
  roles?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  usr_email?: Maybe<Scalars['String']['output']>;
  usr_first_name?: Maybe<Scalars['String']['output']>;
  usr_id?: Maybe<Scalars['Int']['output']>;
  usr_last_name?: Maybe<Scalars['String']['output']>;
};

export type ResendVerificationResponse = {
  __typename?: 'ResendVerificationResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type RootMutationType = {
  __typename?: 'RootMutationType';
  createPropertyDraft?: Maybe<CreatePropertyDraftResponse>;
  deletePropertyImage?: Maybe<DeletePropertyImageResponse>;
  deleteUser?: Maybe<DeleteUserResponse>;
  googleAuth?: Maybe<GoogleAuthResponse>;
  login?: Maybe<LoginResponse>;
  logout?: Maybe<LogoutResponse>;
  refreshToken?: Maybe<RefreshTokenResponse>;
  register?: Maybe<RegisterResponse>;
  resendVerification?: Maybe<ResendVerificationResponse>;
  saveListingStep?: Maybe<SaveListingStepFullResponse>;
  setPassword?: Maybe<SetPasswordResponse>;
  toggleUserStatus?: Maybe<ToggleUserStatusResponse>;
  updateProperty?: Maybe<UpdatePropertyResponse>;
  updateUser?: Maybe<UpdateUserResponse>;
  uploadPropertyImage?: Maybe<UploadPropertyImageResponse>;
  verifyEmail?: Maybe<VerifyEmailResponse>;
};


export type RootMutationTypeCreatePropertyDraftArgs = {
  hostId: Scalars['Int']['input'];
};


export type RootMutationTypeDeletePropertyImageArgs = {
  photoId: Scalars['Int']['input'];
};


export type RootMutationTypeDeleteUserArgs = {
  id: Scalars['Int']['input'];
};


export type RootMutationTypeGoogleAuthArgs = {
  token: Scalars['String']['input'];
};


export type RootMutationTypeLoginArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type RootMutationTypeRegisterArgs = {
  email: Scalars['String']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  registerAsHost?: InputMaybe<Scalars['Boolean']['input']>;
};


export type RootMutationTypeResendVerificationArgs = {
  email: Scalars['String']['input'];
};


export type RootMutationTypeSaveListingStepArgs = {
  payload?: InputMaybe<ListingStepInput>;
  propertyId: Scalars['Int']['input'];
  step: ListingStep;
};


export type RootMutationTypeSetPasswordArgs = {
  newPassword: Scalars['String']['input'];
};


export type RootMutationTypeToggleUserStatusArgs = {
  id: Scalars['Int']['input'];
  isEnabled: Scalars['Boolean']['input'];
};


export type RootMutationTypeUpdatePropertyArgs = {
  additionalData?: InputMaybe<Scalars['JSON']['input']>;
  commercialPhotographyAllowed?: InputMaybe<Scalars['Boolean']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  eventsAllowed?: InputMaybe<Scalars['Boolean']['input']>;
  guestAccess?: InputMaybe<Scalars['String']['input']>;
  interactionGuests?: InputMaybe<Scalars['String']['input']>;
  listingFloor?: InputMaybe<Scalars['Int']['input']>;
  maxGuest?: InputMaybe<Scalars['Int']['input']>;
  monthlyDiscount?: InputMaybe<Scalars['Float']['input']>;
  nightPrice?: InputMaybe<Scalars['Float']['input']>;
  numberOfPets?: InputMaybe<Scalars['Int']['input']>;
  otherDetails?: InputMaybe<Scalars['String']['input']>;
  petsAllowed?: InputMaybe<Scalars['Boolean']['input']>;
  propertyId: Scalars['Int']['input'];
  propertySize?: InputMaybe<Scalars['Float']['input']>;
  propertyType?: InputMaybe<Scalars['String']['input']>;
  quietHoursEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  quietHoursEnd?: InputMaybe<Scalars['String']['input']>;
  quietHoursStart?: InputMaybe<Scalars['String']['input']>;
  sizeUnit?: InputMaybe<Scalars['String']['input']>;
  smokingAllowed?: InputMaybe<Scalars['Boolean']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  totalFloors?: InputMaybe<Scalars['Int']['input']>;
  weekendPrice?: InputMaybe<Scalars['Float']['input']>;
  weekendPriceEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  weeklyDiscount?: InputMaybe<Scalars['Float']['input']>;
  yearBuilt?: InputMaybe<Scalars['Int']['input']>;
  yourProperty?: InputMaybe<Scalars['String']['input']>;
};


export type RootMutationTypeUpdateUserArgs = {
  addressLine1?: InputMaybe<Scalars['String']['input']>;
  addressLine2?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['Int']['input'];
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  postcode?: InputMaybe<Scalars['String']['input']>;
};


export type RootMutationTypeUploadPropertyImageArgs = {
  caption?: InputMaybe<Scalars['String']['input']>;
  file: Scalars['Upload']['input'];
  isCover?: InputMaybe<Scalars['Boolean']['input']>;
  propertyId: Scalars['Int']['input'];
  sortOrder?: InputMaybe<Scalars['Int']['input']>;
};


export type RootMutationTypeVerifyEmailArgs = {
  code: Scalars['String']['input'];
  email: Scalars['String']['input'];
};

export type RootQueryType = {
  __typename?: 'RootQueryType';
  getAllUsers?: Maybe<GetAllUsersResponse>;
  getMe?: Maybe<GetMeResponse>;
  getPropertyHouseRules?: Maybe<GetPropertyHouseRulesResponse>;
  getPropertyImages?: Maybe<GetPropertyImagesResponse>;
  getPropertyLocation?: Maybe<GetPropertyLocationResponse>;
  getPropertyPricing?: Maybe<GetPropertyPricingResponse>;
  getPropertyProgress?: Maybe<PropertyProgressResponse>;
  getPropertySpaceDetails?: Maybe<GetPropertySpaceDetailsResponse>;
  getUserById?: Maybe<GetUserByIdResponse>;
  getUserPropertyListings?: Maybe<GetUserPropertyListingsResponse>;
};


export type RootQueryTypeGetPropertyHouseRulesArgs = {
  propertyId: Scalars['Int']['input'];
};


export type RootQueryTypeGetPropertyImagesArgs = {
  propertyId: Scalars['Int']['input'];
};


export type RootQueryTypeGetPropertyLocationArgs = {
  propertyId: Scalars['Int']['input'];
};


export type RootQueryTypeGetPropertyPricingArgs = {
  propertyId: Scalars['Int']['input'];
};


export type RootQueryTypeGetPropertyProgressArgs = {
  propertyId: Scalars['Int']['input'];
};


export type RootQueryTypeGetPropertySpaceDetailsArgs = {
  propertyId: Scalars['Int']['input'];
};


export type RootQueryTypeGetUserByIdArgs = {
  id: Scalars['Int']['input'];
};


export type RootQueryTypeGetUserPropertyListingsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
};

export type SaveListingStepFullResponse = {
  __typename?: 'SaveListingStepFullResponse';
  data?: Maybe<SaveListingStepResponse>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type SaveListingStepResponse = {
  __typename?: 'SaveListingStepResponse';
  completed_steps?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  message?: Maybe<Scalars['String']['output']>;
  next_step?: Maybe<Scalars['String']['output']>;
  pro_id: Scalars['Int']['output'];
  pro_status?: Maybe<Scalars['String']['output']>;
};

export type SetPasswordResponse = {
  __typename?: 'SetPasswordResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type ToggleUserStatusResponse = {
  __typename?: 'ToggleUserStatusResponse';
  data?: Maybe<UserStatus>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type UpdatePropertyResponse = {
  __typename?: 'UpdatePropertyResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type UpdateUserResponse = {
  __typename?: 'UpdateUserResponse';
  data?: Maybe<UpdatedUser>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type UpdatedUser = {
  __typename?: 'UpdatedUser';
  usr_address_line1?: Maybe<Scalars['String']['output']>;
  usr_address_line2?: Maybe<Scalars['String']['output']>;
  usr_city?: Maybe<Scalars['String']['output']>;
  usr_email?: Maybe<Scalars['String']['output']>;
  usr_first_name?: Maybe<Scalars['String']['output']>;
  usr_id?: Maybe<Scalars['Int']['output']>;
  usr_last_name?: Maybe<Scalars['String']['output']>;
  usr_phone_number?: Maybe<Scalars['String']['output']>;
  usr_postcode?: Maybe<Scalars['String']['output']>;
  usr_updated_at?: Maybe<Scalars['String']['output']>;
};

export type UploadPropertyImageResponse = {
  __typename?: 'UploadPropertyImageResponse';
  data?: Maybe<UploadedPhoto>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type UploadedPhoto = {
  __typename?: 'UploadedPhoto';
  created_at?: Maybe<Scalars['String']['output']>;
  image_url?: Maybe<Scalars['String']['output']>;
  pro_pho_caption?: Maybe<Scalars['String']['output']>;
  pro_pho_id?: Maybe<Scalars['Int']['output']>;
  pro_pho_is_cover?: Maybe<Scalars['Boolean']['output']>;
  pro_pho_name?: Maybe<Scalars['String']['output']>;
  pro_pho_pro_id?: Maybe<Scalars['Int']['output']>;
  pro_pho_sort_order?: Maybe<Scalars['Int']['output']>;
};

export type UserDetail = {
  __typename?: 'UserDetail';
  usr_address_line1?: Maybe<Scalars['String']['output']>;
  usr_address_line2?: Maybe<Scalars['String']['output']>;
  usr_city?: Maybe<Scalars['String']['output']>;
  usr_created_at?: Maybe<Scalars['String']['output']>;
  usr_email?: Maybe<Scalars['String']['output']>;
  usr_first_name?: Maybe<Scalars['String']['output']>;
  usr_id?: Maybe<Scalars['Int']['output']>;
  usr_is_active?: Maybe<Scalars['Boolean']['output']>;
  usr_is_enabled?: Maybe<Scalars['Boolean']['output']>;
  usr_last_login?: Maybe<Scalars['String']['output']>;
  usr_last_name?: Maybe<Scalars['String']['output']>;
  usr_phone_number?: Maybe<Scalars['String']['output']>;
  usr_postcode?: Maybe<Scalars['String']['output']>;
  usr_role?: Maybe<Scalars['String']['output']>;
  usr_updated_at?: Maybe<Scalars['String']['output']>;
};

export type UserPropertyListing = {
  __typename?: 'UserPropertyListing';
  firstPhoto?: Maybe<UserPropertyListingPhoto>;
  location?: Maybe<UserPropertyListingLocation>;
  pro_id?: Maybe<Scalars['Int']['output']>;
  pro_property_type?: Maybe<Scalars['String']['output']>;
  pro_status?: Maybe<Scalars['String']['output']>;
  pro_title?: Maybe<Scalars['String']['output']>;
};

export type UserPropertyListingLocation = {
  __typename?: 'UserPropertyListingLocation';
  proloc_address_line1?: Maybe<Scalars['String']['output']>;
  proloc_city?: Maybe<Scalars['String']['output']>;
  proloc_country?: Maybe<Scalars['String']['output']>;
  proloc_state?: Maybe<Scalars['String']['output']>;
};

export type UserPropertyListingPhoto = {
  __typename?: 'UserPropertyListingPhoto';
  image_url?: Maybe<Scalars['String']['output']>;
  pro_pho_id?: Maybe<Scalars['Int']['output']>;
  pro_pho_name?: Maybe<Scalars['String']['output']>;
};

export type UserRow = {
  __typename?: 'UserRow';
  usr_created_at?: Maybe<Scalars['String']['output']>;
  usr_email?: Maybe<Scalars['String']['output']>;
  usr_first_name?: Maybe<Scalars['String']['output']>;
  usr_id?: Maybe<Scalars['Int']['output']>;
  usr_is_active?: Maybe<Scalars['Boolean']['output']>;
  usr_is_enabled?: Maybe<Scalars['Boolean']['output']>;
  usr_last_name?: Maybe<Scalars['String']['output']>;
  usr_phone_number?: Maybe<Scalars['String']['output']>;
  usr_role?: Maybe<Scalars['String']['output']>;
};

export type UserStatus = {
  __typename?: 'UserStatus';
  usr_email?: Maybe<Scalars['String']['output']>;
  usr_id?: Maybe<Scalars['Int']['output']>;
  usr_is_enabled?: Maybe<Scalars['Boolean']['output']>;
};

export type VerifyEmailResponse = {
  __typename?: 'VerifyEmailResponse';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type WeekendPricingInput = {
  enabled?: InputMaybe<Scalars['Boolean']['input']>;
  weekend_price?: InputMaybe<Scalars['Float']['input']>;
};

/**
 * A Directive provides a way to describe alternate runtime execution and type validation behavior in a GraphQL document.
 *
 * In some cases, you need to provide options to alter GraphQL's execution behavior in ways field arguments will not suffice, such as conditionally including or skipping a field. Directives provide this by describing additional information to the executor.
 */
export type __Directive = {
  __typename?: '__Directive';
  name: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  isRepeatable: Scalars['Boolean']['output'];
  locations: Array<__DirectiveLocation>;
  args: Array<__InputValue>;
};


/**
 * A Directive provides a way to describe alternate runtime execution and type validation behavior in a GraphQL document.
 *
 * In some cases, you need to provide options to alter GraphQL's execution behavior in ways field arguments will not suffice, such as conditionally including or skipping a field. Directives provide this by describing additional information to the executor.
 */
export type __DirectiveArgsArgs = {
  includeDeprecated?: InputMaybe<Scalars['Boolean']['input']>;
};

/** A Directive can be adjacent to many parts of the GraphQL language, a __DirectiveLocation describes one such possible adjacencies. */
export enum __DirectiveLocation {
  /** Location adjacent to a query operation. */
  Query = 'QUERY',
  /** Location adjacent to a mutation operation. */
  Mutation = 'MUTATION',
  /** Location adjacent to a subscription operation. */
  Subscription = 'SUBSCRIPTION',
  /** Location adjacent to a field. */
  Field = 'FIELD',
  /** Location adjacent to a fragment definition. */
  FragmentDefinition = 'FRAGMENT_DEFINITION',
  /** Location adjacent to a fragment spread. */
  FragmentSpread = 'FRAGMENT_SPREAD',
  /** Location adjacent to an inline fragment. */
  InlineFragment = 'INLINE_FRAGMENT',
  /** Location adjacent to a variable definition. */
  VariableDefinition = 'VARIABLE_DEFINITION',
  /** Location adjacent to a schema definition. */
  Schema = 'SCHEMA',
  /** Location adjacent to a scalar definition. */
  Scalar = 'SCALAR',
  /** Location adjacent to an object type definition. */
  Object = 'OBJECT',
  /** Location adjacent to a field definition. */
  FieldDefinition = 'FIELD_DEFINITION',
  /** Location adjacent to an argument definition. */
  ArgumentDefinition = 'ARGUMENT_DEFINITION',
  /** Location adjacent to an interface definition. */
  Interface = 'INTERFACE',
  /** Location adjacent to a union definition. */
  Union = 'UNION',
  /** Location adjacent to an enum definition. */
  Enum = 'ENUM',
  /** Location adjacent to an enum value definition. */
  EnumValue = 'ENUM_VALUE',
  /** Location adjacent to an input object type definition. */
  InputObject = 'INPUT_OBJECT',
  /** Location adjacent to an input object field definition. */
  InputFieldDefinition = 'INPUT_FIELD_DEFINITION'
}

/** One possible value for a given Enum. Enum values are unique values, not a placeholder for a string or numeric value. However an Enum value is returned in a JSON response as a string. */
export type __EnumValue = {
  __typename?: '__EnumValue';
  name: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  isDeprecated: Scalars['Boolean']['output'];
  deprecationReason?: Maybe<Scalars['String']['output']>;
};

/** Object and Interface types are described by a list of Fields, each of which has a name, potentially a list of arguments, and a return type. */
export type __Field = {
  __typename?: '__Field';
  name: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  args: Array<__InputValue>;
  type: __Type;
  isDeprecated: Scalars['Boolean']['output'];
  deprecationReason?: Maybe<Scalars['String']['output']>;
};


/** Object and Interface types are described by a list of Fields, each of which has a name, potentially a list of arguments, and a return type. */
export type __FieldArgsArgs = {
  includeDeprecated?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Arguments provided to Fields or Directives and the input fields of an InputObject are represented as Input Values which describe their type and optionally a default value. */
export type __InputValue = {
  __typename?: '__InputValue';
  name: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  type: __Type;
  /** A GraphQL-formatted string representing the default value for this input value. */
  defaultValue?: Maybe<Scalars['String']['output']>;
  isDeprecated: Scalars['Boolean']['output'];
  deprecationReason?: Maybe<Scalars['String']['output']>;
};

/** A GraphQL Schema defines the capabilities of a GraphQL server. It exposes all available types and directives on the server, as well as the entry points for query, mutation, and subscription operations. */
export type __Schema = {
  __typename?: '__Schema';
  description?: Maybe<Scalars['String']['output']>;
  /** A list of all types supported by this server. */
  types: Array<__Type>;
  /** The type that query operations will be rooted at. */
  queryType: __Type;
  /** If this server supports mutation, the type that mutation operations will be rooted at. */
  mutationType?: Maybe<__Type>;
  /** If this server support subscription, the type that subscription operations will be rooted at. */
  subscriptionType?: Maybe<__Type>;
  /** A list of all directives supported by this server. */
  directives: Array<__Directive>;
};

/**
 * The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.
 *
 * Depending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name, description and optional `specifiedByURL`, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.
 */
export type __Type = {
  __typename?: '__Type';
  kind: __TypeKind;
  name?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  specifiedByURL?: Maybe<Scalars['String']['output']>;
  fields?: Maybe<Array<__Field>>;
  interfaces?: Maybe<Array<__Type>>;
  possibleTypes?: Maybe<Array<__Type>>;
  enumValues?: Maybe<Array<__EnumValue>>;
  inputFields?: Maybe<Array<__InputValue>>;
  ofType?: Maybe<__Type>;
  isOneOf?: Maybe<Scalars['Boolean']['output']>;
};


/**
 * The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.
 *
 * Depending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name, description and optional `specifiedByURL`, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.
 */
export type __TypeFieldsArgs = {
  includeDeprecated?: InputMaybe<Scalars['Boolean']['input']>;
};


/**
 * The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.
 *
 * Depending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name, description and optional `specifiedByURL`, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.
 */
export type __TypeEnumValuesArgs = {
  includeDeprecated?: InputMaybe<Scalars['Boolean']['input']>;
};


/**
 * The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.
 *
 * Depending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name, description and optional `specifiedByURL`, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.
 */
export type __TypeInputFieldsArgs = {
  includeDeprecated?: InputMaybe<Scalars['Boolean']['input']>;
};

/** An enum describing what kind of type a given `__Type` is. */
export enum __TypeKind {
  /** Indicates this type is a scalar. */
  Scalar = 'SCALAR',
  /** Indicates this type is an object. `fields` and `interfaces` are valid fields. */
  Object = 'OBJECT',
  /** Indicates this type is an interface. `fields`, `interfaces`, and `possibleTypes` are valid fields. */
  Interface = 'INTERFACE',
  /** Indicates this type is a union. `possibleTypes` is a valid field. */
  Union = 'UNION',
  /** Indicates this type is an enum. `enumValues` is a valid field. */
  Enum = 'ENUM',
  /** Indicates this type is an input object. `inputFields` is a valid field. */
  InputObject = 'INPUT_OBJECT',
  /** Indicates this type is a list. `ofType` is a valid field. */
  List = 'LIST',
  /** Indicates this type is a non-null. `ofType` is a valid field. */
  NonNull = 'NON_NULL'
}

export type HealthCheckQueryVariables = Exact<{ [key: string]: never; }>;


export type HealthCheckQuery = { __typename?: 'RootQueryType', __schema: { __typename?: '__Schema', queryType: { __typename?: '__Type', name?: string | null } } };


export const HealthCheckDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"HealthCheck"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__schema"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"queryType"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]} as unknown as DocumentNode<HealthCheckQuery, HealthCheckQueryVariables>;