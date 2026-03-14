import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null;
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
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
  Upload: { input: File; output: File; }
};

export type BathroomInput = {
  bathroom_count?: InputMaybe<Scalars['Int']['input']>;
  bathroom_type?: InputMaybe<Scalars['String']['input']>;
};

export type CheckEmailData = {
  __typename?: 'CheckEmailData';
  exists?: Maybe<Scalars['Boolean']['output']>;
  emailVerified?: Maybe<Scalars['Boolean']['output']>;
};

export type CheckEmailResponse = {
  __typename?: 'CheckEmailResponse';
  data?: Maybe<CheckEmailData>;
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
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
  accessToken?: Maybe<Scalars['String']['output']>;
  refreshToken?: Maybe<Scalars['String']['output']>;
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
  hostId?: InputMaybe<Scalars['Int']['input']>;
};


export type RootMutationTypeDeletePropertyImageArgs = {
  photoId: Scalars['Int']['input'];
};


export type RootMutationTypeDeleteUserArgs = {
  id: Scalars['Int']['input'];
};


export type RootMutationTypeGoogleAuthArgs = {
  registerAsHost?: InputMaybe<Scalars['Boolean']['input']>;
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
  base_price?: Maybe<Scalars['String']['output']>;
  currency?: Maybe<Scalars['String']['output']>;
  firstPhoto?: Maybe<UserPropertyListingPhoto>;
  location?: Maybe<UserPropertyListingLocation>;
  pro_description?: Maybe<Scalars['String']['output']>;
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

export type RegisterMutationVariables = Exact<{
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  registerAsHost?: InputMaybe<Scalars['Boolean']['input']>;
}>;


export type RegisterMutation = { __typename?: 'RootMutationType', register?: { __typename?: 'RegisterResponse', success: boolean, message?: string | null, data?: { __typename?: 'RegisterAuthPayload', user?: { __typename?: 'RegisteredUser', usr_id?: number | null, usr_email?: string | null, usr_first_name?: string | null, usr_last_name?: string | null, emailVerified?: boolean | null, requiresVerification?: boolean | null, roles?: Array<string | null> | null } | null } | null } | null };

export type LoginMutationVariables = Exact<{
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
}>;


export type LoginMutation = { __typename?: 'RootMutationType', login?: { __typename?: 'LoginResponse', success: boolean, message?: string | null, data?: { __typename?: 'LoginAuthPayload', accessToken?: string | null, refreshToken?: string | null, user?: { __typename?: 'LoggedInUser', usr_id?: number | null, usr_email?: string | null, usr_first_name?: string | null, usr_last_name?: string | null, emailVerified?: boolean | null, requiresVerification?: boolean | null, roles?: Array<string | null> | null } | null } | null } | null };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { __typename?: 'RootMutationType', logout?: { __typename?: 'LogoutResponse', success: boolean, message?: string | null } | null };

export type VerifyEmailMutationVariables = Exact<{
  email: Scalars['String']['input'];
  code: Scalars['String']['input'];
}>;


export type VerifyEmailMutation = { __typename?: 'RootMutationType', verifyEmail?: { __typename?: 'VerifyEmailResponse', success: boolean, message?: string | null } | null };

export type ResendVerificationMutationVariables = Exact<{
  email: Scalars['String']['input'];
}>;


export type ResendVerificationMutation = { __typename?: 'RootMutationType', resendVerification?: { __typename?: 'ResendVerificationResponse', success: boolean, message?: string | null } | null };

export type RefreshTokenMutationVariables = Exact<{ [key: string]: never; }>;


export type RefreshTokenMutation = { __typename?: 'RootMutationType', refreshToken?: { __typename?: 'RefreshTokenResponse', success: boolean, message?: string | null } | null };

export type GoogleAuthMutationVariables = Exact<{
  token: Scalars['String']['input'];
  registerAsHost?: InputMaybe<Scalars['Boolean']['input']>;
}>;


export type GoogleAuthMutation = { __typename?: 'RootMutationType', googleAuth?: { __typename?: 'GoogleAuthResponse', success: boolean, message?: string | null, data?: { __typename?: 'GoogleAuthPayload', user?: { __typename?: 'GoogleAuthUser', usr_id?: number | null, usr_email?: string | null, usr_first_name?: string | null, usr_last_name?: string | null, usr_profile_picture?: string | null, emailVerified?: boolean | null, requiresVerification?: boolean | null, isNewUser?: boolean | null, roles?: Array<string | null> | null } | null } | null } | null };

export type GetMeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMeQuery = { __typename?: 'RootQueryType', getMe?: { __typename?: 'GetMeResponse', success: boolean, message?: string | null, data?: { __typename?: 'MeUser', usr_id?: number | null, usr_email?: string | null, usr_first_name?: string | null, usr_last_name?: string | null, usr_phone_number?: string | null, usr_address_line1?: string | null, usr_address_line2?: string | null, usr_city?: string | null, usr_postcode?: string | null, usr_is_active?: boolean | null, usr_is_enabled?: boolean | null, usr_created_at?: string | null, usr_last_login?: string | null, roles?: Array<string | null> | null } | null } | null };

export type CheckEmailQueryVariables = Exact<{
  email: Scalars['String']['input'];
}>;


export type CheckEmailQuery = { __typename?: 'RootQueryType', checkEmail?: { __typename?: 'CheckEmailResponse', success: boolean, message?: string | null, data?: { __typename?: 'CheckEmailData', exists?: boolean | null, emailVerified?: boolean | null } | null } | null };

export type HealthCheckQueryVariables = Exact<{ [key: string]: never; }>;


export type HealthCheckQuery = { __typename?: 'RootQueryType', __schema: { __typename?: '__Schema', queryType: { __typename?: '__Type', name?: string | null } } };

export type CreatePropertyDraftMutationVariables = Exact<{
  hostId?: InputMaybe<Scalars['Int']['input']>;
}>;


export type CreatePropertyDraftMutation = { __typename?: 'RootMutationType', createPropertyDraft?: { __typename?: 'CreatePropertyDraftResponse', success: boolean, message?: string | null, data?: { __typename?: 'PropertyDraftResponse', pro_id: number, pro_status: string, next_step?: string | null, message?: string | null } | null } | null };

export type SaveListingStepMutationVariables = Exact<{
  propertyId: Scalars['Int']['input'];
  step: ListingStep;
  payload?: InputMaybe<ListingStepInput>;
}>;


export type SaveListingStepMutation = { __typename?: 'RootMutationType', saveListingStep?: { __typename?: 'SaveListingStepFullResponse', success: boolean, message?: string | null, data?: { __typename?: 'SaveListingStepResponse', pro_id: number, completed_steps?: Array<string | null> | null, next_step?: string | null, pro_status?: string | null, message?: string | null } | null } | null };

export type GetUserPropertyListingsQueryVariables = Exact<{
  page?: InputMaybe<Scalars['Int']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetUserPropertyListingsQuery = { __typename?: 'RootQueryType', getUserPropertyListings?: { __typename?: 'GetUserPropertyListingsResponse', success: boolean, message?: string | null, data?: { __typename?: 'PropertyListingsData', properties?: Array<{ __typename?: 'UserPropertyListing', pro_id?: number | null, pro_title?: string | null, pro_description?: string | null, pro_property_type?: string | null, pro_status?: string | null, base_price?: string | null, currency?: string | null, location?: { __typename?: 'UserPropertyListingLocation', proloc_city?: string | null, proloc_state?: string | null, proloc_country?: string | null, proloc_address_line1?: string | null } | null, firstPhoto?: { __typename?: 'UserPropertyListingPhoto', pro_pho_id?: number | null, pro_pho_name?: string | null, image_url?: string | null } | null } | null> | null, pagination?: { __typename?: 'PropertyListingPaginationInfo', total?: number | null, currentPage?: number | null, totalPages?: number | null } | null } | null } | null };

export type GetPropertyProgressQueryVariables = Exact<{
  propertyId: Scalars['Int']['input'];
}>;


export type GetPropertyProgressQuery = { __typename?: 'RootQueryType', getPropertyProgress?: { __typename?: 'PropertyProgressResponse', success: boolean, message?: string | null, data?: { __typename?: 'PropertyProgressData', pro_id?: number | null, pro_status?: string | null, completed_steps?: Array<string | null> | null, next_step?: string | null, total_steps?: number | null, completed_count?: number | null } | null } | null };

export type GetPropertySpaceDetailsQueryVariables = Exact<{
  propertyId: Scalars['Int']['input'];
}>;


export type GetPropertySpaceDetailsQuery = { __typename?: 'RootQueryType', getPropertySpaceDetails?: { __typename?: 'GetPropertySpaceDetailsResponse', success: boolean, message?: string | null, data?: { __typename?: 'PropertySpaceDetailsData', pro_id?: number | null, title?: string | null, property_details?: { __typename?: 'PropertyDetails', pro_property_type?: string | null, pro_total_floors?: number | null, pro_listing_floor?: number | null, pro_year_built?: number | null, pro_property_size?: number | null, pro_size_unit?: string | null } | null, description?: { __typename?: 'PropertyDescription', pro_description?: string | null, pro_your_property?: string | null, pro_guest_access?: string | null, pro_interaction_guests?: string | null, pro_other_details?: string | null } | null } | null } | null };

export type GetPropertyLocationQueryVariables = Exact<{
  propertyId: Scalars['Int']['input'];
}>;


export type GetPropertyLocationQuery = { __typename?: 'RootQueryType', getPropertyLocation?: { __typename?: 'GetPropertyLocationResponse', success: boolean, message?: string | null, data?: { __typename?: 'PropertyAddressLocation', proloc_country?: string | null, proloc_state?: string | null, proloc_city?: string | null, proloc_address_line1?: string | null, proloc_address_line2?: string | null, proloc_postal_code?: string | null, proloc_latitude?: number | null, proloc_longitude?: number | null } | null } | null };

export type GetPropertyPricingQueryVariables = Exact<{
  propertyId: Scalars['Int']['input'];
}>;


export type GetPropertyPricingQuery = { __typename?: 'RootQueryType', getPropertyPricing?: { __typename?: 'GetPropertyPricingResponse', success: boolean, message?: string | null, data?: { __typename?: 'PropertyPricingData', base_price?: number | null, currency?: string | null, cleaning_fee?: number | null, service_fee?: number | null, weekend_pricing_enabled?: boolean | null, weekend_price?: number | null, weekly_discount_percent?: number | null, monthly_discount_percent?: number | null } | null } | null };

export type GetPropertyImagesQueryVariables = Exact<{
  propertyId: Scalars['Int']['input'];
}>;


export type GetPropertyImagesQuery = { __typename?: 'RootQueryType', getPropertyImages?: { __typename?: 'GetPropertyImagesResponse', success: boolean, message?: string | null, data?: Array<{ __typename?: 'PropertyPhoto', pro_pho_id?: number | null, pro_pho_name?: string | null, pro_pho_caption?: string | null, pro_pho_is_cover?: boolean | null, pro_pho_sort_order?: number | null, image_url?: string | null } | null> | null } | null };

export type UploadPropertyImageMutationVariables = Exact<{
  propertyId: Scalars['Int']['input'];
  file: Scalars['Upload']['input'];
  caption?: InputMaybe<Scalars['String']['input']>;
  isCover?: InputMaybe<Scalars['Boolean']['input']>;
  sortOrder?: InputMaybe<Scalars['Int']['input']>;
}>;


export type UploadPropertyImageMutation = { __typename?: 'RootMutationType', uploadPropertyImage?: { __typename?: 'UploadPropertyImageResponse', success: boolean, message?: string | null, data?: { __typename?: 'UploadedPhoto', pro_pho_id?: number | null, pro_pho_name?: string | null, pro_pho_caption?: string | null, pro_pho_is_cover?: boolean | null, pro_pho_sort_order?: number | null, image_url?: string | null } | null } | null };

export type DeletePropertyImageMutationVariables = Exact<{
  photoId: Scalars['Int']['input'];
}>;


export type DeletePropertyImageMutation = { __typename?: 'RootMutationType', deletePropertyImage?: { __typename?: 'DeletePropertyImageResponse', success: boolean, message?: string | null } | null };

export type GetUserQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserQuery = { __typename?: 'RootQueryType', getMe?: { __typename?: 'GetMeResponse', success: boolean, message?: string | null, data?: { __typename?: 'MeUser', usr_id?: number | null, usr_email?: string | null, usr_first_name?: string | null, usr_last_name?: string | null, usr_phone_number?: string | null, usr_address_line1?: string | null, usr_address_line2?: string | null, usr_city?: string | null, usr_postcode?: string | null, roles?: Array<string | null> | null, usr_is_active?: boolean | null, usr_is_enabled?: boolean | null, usr_last_login?: string | null, usr_created_at?: string | null } | null } | null };

export type UpdateUserMutationVariables = Exact<{
  id: Scalars['Int']['input'];
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  addressLine1?: InputMaybe<Scalars['String']['input']>;
  addressLine2?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  postcode?: InputMaybe<Scalars['String']['input']>;
}>;


export type UpdateUserMutation = { __typename?: 'RootMutationType', updateUser?: { __typename?: 'UpdateUserResponse', success: boolean, message?: string | null, data?: { __typename?: 'UpdatedUser', usr_id?: number | null, usr_email?: string | null, usr_first_name?: string | null, usr_last_name?: string | null, usr_phone_number?: string | null, usr_address_line1?: string | null, usr_address_line2?: string | null, usr_city?: string | null, usr_postcode?: string | null, usr_updated_at?: string | null } | null } | null };


export const RegisterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Register"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"password"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"firstName"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"lastName"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"phoneNumber"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"registerAsHost"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"register"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}},{"kind":"Argument","name":{"kind":"Name","value":"password"},"value":{"kind":"Variable","name":{"kind":"Name","value":"password"}}},{"kind":"Argument","name":{"kind":"Name","value":"firstName"},"value":{"kind":"Variable","name":{"kind":"Name","value":"firstName"}}},{"kind":"Argument","name":{"kind":"Name","value":"lastName"},"value":{"kind":"Variable","name":{"kind":"Name","value":"lastName"}}},{"kind":"Argument","name":{"kind":"Name","value":"phoneNumber"},"value":{"kind":"Variable","name":{"kind":"Name","value":"phoneNumber"}}},{"kind":"Argument","name":{"kind":"Name","value":"registerAsHost"},"value":{"kind":"Variable","name":{"kind":"Name","value":"registerAsHost"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"usr_id"}},{"kind":"Field","name":{"kind":"Name","value":"usr_email"}},{"kind":"Field","name":{"kind":"Name","value":"usr_first_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_last_name"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"requiresVerification"}},{"kind":"Field","name":{"kind":"Name","value":"roles"}}]}}]}}]}}]}}]} as unknown as DocumentNode<RegisterMutation, RegisterMutationVariables>;
export const LoginDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Login"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"password"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}},{"kind":"Argument","name":{"kind":"Name","value":"password"},"value":{"kind":"Variable","name":{"kind":"Name","value":"password"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"usr_id"}},{"kind":"Field","name":{"kind":"Name","value":"usr_email"}},{"kind":"Field","name":{"kind":"Name","value":"usr_first_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_last_name"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"requiresVerification"}},{"kind":"Field","name":{"kind":"Name","value":"roles"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessToken"}},{"kind":"Field","name":{"kind":"Name","value":"refreshToken"}}]}}]}}]}}]} as unknown as DocumentNode<LoginMutation, LoginMutationVariables>;
export const LogoutDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Logout"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"logout"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<LogoutMutation, LogoutMutationVariables>;
export const VerifyEmailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"VerifyEmail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"code"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verifyEmail"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}},{"kind":"Argument","name":{"kind":"Name","value":"code"},"value":{"kind":"Variable","name":{"kind":"Name","value":"code"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<VerifyEmailMutation, VerifyEmailMutationVariables>;
export const ResendVerificationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ResendVerification"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"resendVerification"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<ResendVerificationMutation, ResendVerificationMutationVariables>;
export const RefreshTokenDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RefreshToken"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"refreshToken"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<RefreshTokenMutation, RefreshTokenMutationVariables>;
export const GoogleAuthDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"GoogleAuth"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"token"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"registerAsHost"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"googleAuth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"token"},"value":{"kind":"Variable","name":{"kind":"Name","value":"token"}}},{"kind":"Argument","name":{"kind":"Name","value":"registerAsHost"},"value":{"kind":"Variable","name":{"kind":"Name","value":"registerAsHost"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"usr_id"}},{"kind":"Field","name":{"kind":"Name","value":"usr_email"}},{"kind":"Field","name":{"kind":"Name","value":"usr_first_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_last_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_profile_picture"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"requiresVerification"}},{"kind":"Field","name":{"kind":"Name","value":"isNewUser"}},{"kind":"Field","name":{"kind":"Name","value":"roles"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GoogleAuthMutation, GoogleAuthMutationVariables>;
export const GetMeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"usr_id"}},{"kind":"Field","name":{"kind":"Name","value":"usr_email"}},{"kind":"Field","name":{"kind":"Name","value":"usr_first_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_last_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_phone_number"}},{"kind":"Field","name":{"kind":"Name","value":"usr_address_line1"}},{"kind":"Field","name":{"kind":"Name","value":"usr_address_line2"}},{"kind":"Field","name":{"kind":"Name","value":"usr_city"}},{"kind":"Field","name":{"kind":"Name","value":"usr_postcode"}},{"kind":"Field","name":{"kind":"Name","value":"usr_is_active"}},{"kind":"Field","name":{"kind":"Name","value":"usr_is_enabled"}},{"kind":"Field","name":{"kind":"Name","value":"usr_created_at"}},{"kind":"Field","name":{"kind":"Name","value":"usr_last_login"}},{"kind":"Field","name":{"kind":"Name","value":"roles"}}]}}]}}]}}]} as unknown as DocumentNode<GetMeQuery, GetMeQueryVariables>;
export const CheckEmailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CheckEmail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"checkEmail"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"exists"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}}]}}]}}]}}]} as unknown as DocumentNode<CheckEmailQuery, CheckEmailQueryVariables>;
export const HealthCheckDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"HealthCheck"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__schema"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"queryType"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]} as unknown as DocumentNode<HealthCheckQuery, HealthCheckQueryVariables>;
export const CreatePropertyDraftDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreatePropertyDraft"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"hostId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createPropertyDraft"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"hostId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"hostId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_id"}},{"kind":"Field","name":{"kind":"Name","value":"pro_status"}},{"kind":"Field","name":{"kind":"Name","value":"next_step"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]}}]} as unknown as DocumentNode<CreatePropertyDraftMutation, CreatePropertyDraftMutationVariables>;
export const SaveListingStepDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SaveListingStep"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"step"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ListingStep"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"payload"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ListingStepInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"saveListingStep"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"propertyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}}},{"kind":"Argument","name":{"kind":"Name","value":"step"},"value":{"kind":"Variable","name":{"kind":"Name","value":"step"}}},{"kind":"Argument","name":{"kind":"Name","value":"payload"},"value":{"kind":"Variable","name":{"kind":"Name","value":"payload"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_id"}},{"kind":"Field","name":{"kind":"Name","value":"completed_steps"}},{"kind":"Field","name":{"kind":"Name","value":"next_step"}},{"kind":"Field","name":{"kind":"Name","value":"pro_status"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]}}]} as unknown as DocumentNode<SaveListingStepMutation, SaveListingStepMutationVariables>;
export const GetUserPropertyListingsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetUserPropertyListings"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getUserPropertyListings"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"properties"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_id"}},{"kind":"Field","name":{"kind":"Name","value":"pro_title"}},{"kind":"Field","name":{"kind":"Name","value":"pro_description"}},{"kind":"Field","name":{"kind":"Name","value":"pro_property_type"}},{"kind":"Field","name":{"kind":"Name","value":"pro_status"}},{"kind":"Field","name":{"kind":"Name","value":"base_price"}},{"kind":"Field","name":{"kind":"Name","value":"currency"}},{"kind":"Field","name":{"kind":"Name","value":"location"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"proloc_city"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_state"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_country"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_address_line1"}}]}},{"kind":"Field","name":{"kind":"Name","value":"firstPhoto"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_pho_id"}},{"kind":"Field","name":{"kind":"Name","value":"pro_pho_name"}},{"kind":"Field","name":{"kind":"Name","value":"image_url"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"pagination"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"total"}},{"kind":"Field","name":{"kind":"Name","value":"currentPage"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetUserPropertyListingsQuery, GetUserPropertyListingsQueryVariables>;
export const GetPropertyProgressDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPropertyProgress"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getPropertyProgress"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"propertyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_id"}},{"kind":"Field","name":{"kind":"Name","value":"pro_status"}},{"kind":"Field","name":{"kind":"Name","value":"completed_steps"}},{"kind":"Field","name":{"kind":"Name","value":"next_step"}},{"kind":"Field","name":{"kind":"Name","value":"total_steps"}},{"kind":"Field","name":{"kind":"Name","value":"completed_count"}}]}}]}}]}}]} as unknown as DocumentNode<GetPropertyProgressQuery, GetPropertyProgressQueryVariables>;
export const GetPropertySpaceDetailsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPropertySpaceDetails"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getPropertySpaceDetails"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"propertyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"property_details"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_property_type"}},{"kind":"Field","name":{"kind":"Name","value":"pro_total_floors"}},{"kind":"Field","name":{"kind":"Name","value":"pro_listing_floor"}},{"kind":"Field","name":{"kind":"Name","value":"pro_year_built"}},{"kind":"Field","name":{"kind":"Name","value":"pro_property_size"}},{"kind":"Field","name":{"kind":"Name","value":"pro_size_unit"}}]}},{"kind":"Field","name":{"kind":"Name","value":"description"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_description"}},{"kind":"Field","name":{"kind":"Name","value":"pro_your_property"}},{"kind":"Field","name":{"kind":"Name","value":"pro_guest_access"}},{"kind":"Field","name":{"kind":"Name","value":"pro_interaction_guests"}},{"kind":"Field","name":{"kind":"Name","value":"pro_other_details"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetPropertySpaceDetailsQuery, GetPropertySpaceDetailsQueryVariables>;
export const GetPropertyLocationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPropertyLocation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getPropertyLocation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"propertyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"proloc_country"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_state"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_city"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_address_line1"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_address_line2"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_postal_code"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_latitude"}},{"kind":"Field","name":{"kind":"Name","value":"proloc_longitude"}}]}}]}}]}}]} as unknown as DocumentNode<GetPropertyLocationQuery, GetPropertyLocationQueryVariables>;
export const GetPropertyPricingDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPropertyPricing"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getPropertyPricing"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"propertyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"base_price"}},{"kind":"Field","name":{"kind":"Name","value":"currency"}},{"kind":"Field","name":{"kind":"Name","value":"cleaning_fee"}},{"kind":"Field","name":{"kind":"Name","value":"service_fee"}},{"kind":"Field","name":{"kind":"Name","value":"weekend_pricing_enabled"}},{"kind":"Field","name":{"kind":"Name","value":"weekend_price"}},{"kind":"Field","name":{"kind":"Name","value":"weekly_discount_percent"}},{"kind":"Field","name":{"kind":"Name","value":"monthly_discount_percent"}}]}}]}}]}}]} as unknown as DocumentNode<GetPropertyPricingQuery, GetPropertyPricingQueryVariables>;
export const GetPropertyImagesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPropertyImages"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getPropertyImages"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"propertyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_pho_id"}},{"kind":"Field","name":{"kind":"Name","value":"pro_pho_name"}},{"kind":"Field","name":{"kind":"Name","value":"pro_pho_caption"}},{"kind":"Field","name":{"kind":"Name","value":"pro_pho_is_cover"}},{"kind":"Field","name":{"kind":"Name","value":"pro_pho_sort_order"}},{"kind":"Field","name":{"kind":"Name","value":"image_url"}}]}}]}}]}}]} as unknown as DocumentNode<GetPropertyImagesQuery, GetPropertyImagesQueryVariables>;
export const UploadPropertyImageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UploadPropertyImage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"file"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"caption"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"isCover"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sortOrder"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"uploadPropertyImage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"propertyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"propertyId"}}},{"kind":"Argument","name":{"kind":"Name","value":"file"},"value":{"kind":"Variable","name":{"kind":"Name","value":"file"}}},{"kind":"Argument","name":{"kind":"Name","value":"caption"},"value":{"kind":"Variable","name":{"kind":"Name","value":"caption"}}},{"kind":"Argument","name":{"kind":"Name","value":"isCover"},"value":{"kind":"Variable","name":{"kind":"Name","value":"isCover"}}},{"kind":"Argument","name":{"kind":"Name","value":"sortOrder"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sortOrder"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pro_pho_id"}},{"kind":"Field","name":{"kind":"Name","value":"pro_pho_name"}},{"kind":"Field","name":{"kind":"Name","value":"pro_pho_caption"}},{"kind":"Field","name":{"kind":"Name","value":"pro_pho_is_cover"}},{"kind":"Field","name":{"kind":"Name","value":"pro_pho_sort_order"}},{"kind":"Field","name":{"kind":"Name","value":"image_url"}}]}}]}}]}}]} as unknown as DocumentNode<UploadPropertyImageMutation, UploadPropertyImageMutationVariables>;
export const DeletePropertyImageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeletePropertyImage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"photoId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deletePropertyImage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"photoId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"photoId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<DeletePropertyImageMutation, DeletePropertyImageMutationVariables>;
export const GetUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"usr_id"}},{"kind":"Field","name":{"kind":"Name","value":"usr_email"}},{"kind":"Field","name":{"kind":"Name","value":"usr_first_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_last_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_phone_number"}},{"kind":"Field","name":{"kind":"Name","value":"usr_address_line1"}},{"kind":"Field","name":{"kind":"Name","value":"usr_address_line2"}},{"kind":"Field","name":{"kind":"Name","value":"usr_city"}},{"kind":"Field","name":{"kind":"Name","value":"usr_postcode"}},{"kind":"Field","name":{"kind":"Name","value":"roles"}},{"kind":"Field","name":{"kind":"Name","value":"usr_is_active"}},{"kind":"Field","name":{"kind":"Name","value":"usr_is_enabled"}},{"kind":"Field","name":{"kind":"Name","value":"usr_last_login"}},{"kind":"Field","name":{"kind":"Name","value":"usr_created_at"}}]}}]}}]}}]} as unknown as DocumentNode<GetUserQuery, GetUserQueryVariables>;
export const UpdateUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"firstName"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"lastName"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"phoneNumber"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"addressLine1"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"addressLine2"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"city"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"postcode"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}},{"kind":"Argument","name":{"kind":"Name","value":"firstName"},"value":{"kind":"Variable","name":{"kind":"Name","value":"firstName"}}},{"kind":"Argument","name":{"kind":"Name","value":"lastName"},"value":{"kind":"Variable","name":{"kind":"Name","value":"lastName"}}},{"kind":"Argument","name":{"kind":"Name","value":"phoneNumber"},"value":{"kind":"Variable","name":{"kind":"Name","value":"phoneNumber"}}},{"kind":"Argument","name":{"kind":"Name","value":"addressLine1"},"value":{"kind":"Variable","name":{"kind":"Name","value":"addressLine1"}}},{"kind":"Argument","name":{"kind":"Name","value":"addressLine2"},"value":{"kind":"Variable","name":{"kind":"Name","value":"addressLine2"}}},{"kind":"Argument","name":{"kind":"Name","value":"city"},"value":{"kind":"Variable","name":{"kind":"Name","value":"city"}}},{"kind":"Argument","name":{"kind":"Name","value":"postcode"},"value":{"kind":"Variable","name":{"kind":"Name","value":"postcode"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"usr_id"}},{"kind":"Field","name":{"kind":"Name","value":"usr_email"}},{"kind":"Field","name":{"kind":"Name","value":"usr_first_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_last_name"}},{"kind":"Field","name":{"kind":"Name","value":"usr_phone_number"}},{"kind":"Field","name":{"kind":"Name","value":"usr_address_line1"}},{"kind":"Field","name":{"kind":"Name","value":"usr_address_line2"}},{"kind":"Field","name":{"kind":"Name","value":"usr_city"}},{"kind":"Field","name":{"kind":"Name","value":"usr_postcode"}},{"kind":"Field","name":{"kind":"Name","value":"usr_updated_at"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateUserMutation, UpdateUserMutationVariables>;