import { executeGraphQL, executeGraphQLUpload } from '@/lib/graphql/client';
import {
  CreatePropertyDraftDocument,
  SaveListingStepDocument,
  GetUserPropertyListingsDocument,
  GetPropertyProgressDocument,
  GetPropertySpaceDetailsDocument,
  GetPropertyLocationDocument,
  GetPropertyPricingDocument,
  GetPropertyImagesDocument,
  UploadPropertyImageDocument,
  DeletePropertyImageDocument,
  ListingStep,
  type CreatePropertyDraftMutation,
  type SaveListingStepMutation,
  type GetUserPropertyListingsQuery,
  type GetPropertyProgressQuery,
  type GetPropertySpaceDetailsQuery,
  type GetPropertyLocationQuery,
  type GetPropertyPricingQuery,
  type GetPropertyImagesQuery,
  type UploadPropertyImageMutation,
  type DeletePropertyImageMutation,
} from '@/lib/graphql/queries/property';

/**
 * Property Service
 * 
 * Handles all property-related business logic
 * Following the architecture: components → hooks → services → API
 */
export class PropertyService {
  /**
   * Create a new property draft
   */
  static async createPropertyDraft(input?: {
    hostId?: number;
  }): Promise<CreatePropertyDraftMutation> {
    return executeGraphQL(CreatePropertyDraftDocument, input);
  }

  /**
   * Save a listing step
   */
  static async saveListingStep(input: {
    propertyId: number;
    step: ListingStep;
    payload?: Record<string, unknown>;
  }): Promise<SaveListingStepMutation> {
    return executeGraphQL(SaveListingStepDocument, input);
  }

  /**
   * Get user's property listings
   */
  static async getUserPropertyListings(input?: {
    page?: number;
    limit?: number;
  }): Promise<GetUserPropertyListingsQuery> {
    return executeGraphQL(GetUserPropertyListingsDocument, input);
  }

  /**
   * Get property progress
   */
  static async getPropertyProgress(input: {
    propertyId: number;
  }): Promise<GetPropertyProgressQuery> {
    return executeGraphQL(GetPropertyProgressDocument, input);
  }

  /**
   * Get property space details
   */
  static async getPropertySpaceDetails(input: {
    propertyId: number;
  }): Promise<GetPropertySpaceDetailsQuery> {
    return executeGraphQL(GetPropertySpaceDetailsDocument, input);
  }

  /**
   * Get property location
   */
  static async getPropertyLocation(input: {
    propertyId: number;
  }): Promise<GetPropertyLocationQuery> {
    return executeGraphQL(GetPropertyLocationDocument, input);
  }

  /**
   * Get property pricing
   */
  static async getPropertyPricing(input: {
    propertyId: number;
  }): Promise<GetPropertyPricingQuery> {
    return executeGraphQL(GetPropertyPricingDocument, input);
  }

  /**
   * Get property images
   */
  static async getPropertyImages(input: {
    propertyId: number;
  }): Promise<GetPropertyImagesQuery> {
    return executeGraphQL(GetPropertyImagesDocument, input);
  }

  /**
   * Upload property image
   */
  static async uploadPropertyImage(input: {
    propertyId: number;
    file: File;
    caption?: string;
    isCover?: boolean;
    sortOrder?: number;
  }): Promise<UploadPropertyImageMutation> {
    return executeGraphQLUpload(UploadPropertyImageDocument, input);
  }

  /**
   * Delete property image
   */
  static async deletePropertyImage(input: {
    photoId: number;
  }): Promise<DeletePropertyImageMutation> {
    return executeGraphQL(DeletePropertyImageDocument, input);
  }
}
