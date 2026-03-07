import { executeGraphQL } from '@/lib/graphql/client';
import {
  GetUserDocument,
  UpdateUserDocument,
  type GetUserQuery,
  type UpdateUserMutation,
} from '@/lib/graphql/queries/user';

/**
 * User Service
 * 
 * Handles all user-related business logic
 * Following the architecture: components → hooks → services → API
 */
export class UserService {
  /**
   * Get current authenticated user profile
   */
  static async getUser(): Promise<GetUserQuery> {
    return executeGraphQL(GetUserDocument);
  }

  /**
   * Update user profile
   */
  static async updateUser(input: {
    id: number;
    email?: string;
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    postcode?: string;
  }): Promise<UpdateUserMutation> {
    return executeGraphQL(UpdateUserDocument, input);
  }
}
