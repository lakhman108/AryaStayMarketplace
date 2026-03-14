import { executeGraphQL } from '@/lib/graphql/client';
import {
  RegisterDocument,
  LoginDocument,
  LogoutDocument,
  VerifyEmailDocument,
  ResendVerificationDocument,
  RefreshTokenDocument,
  GoogleAuthDocument,
  GetMeDocument,
  CheckEmailDocument,
  type RegisterMutation,
  type LoginMutation,
  type LogoutMutation,
  type VerifyEmailMutation,
  type ResendVerificationMutation,
  type RefreshTokenMutation,
  type GoogleAuthMutation,
  type GetMeQuery,
  type CheckEmailQuery,
} from '@/lib/graphql/queries/auth';

/**
 * Auth Service
 * 
 * Handles all authentication-related business logic
 * Following the architecture: components → hooks → services → API
 */
export class AuthService {
  /**
   * Register a new user
   */
  static async register(input: {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    registerAsHost?: boolean;
  }): Promise<RegisterMutation> {
    return executeGraphQL(RegisterDocument, input);
  }

  /**
   * Login user with email and password
   */
  static async login(input: {
    email: string;
    password: string;
  }): Promise<LoginMutation> {
    return executeGraphQL(LoginDocument, input);
  }

  /**
   * Logout current user
   */
  static async logout(): Promise<LogoutMutation> {
    return executeGraphQL(LogoutDocument);
  }

  /**
   * Verify email with 6-digit code
   */
  static async verifyEmail(input: {
    email: string;
    code: string;
  }): Promise<VerifyEmailMutation> {
    return executeGraphQL(VerifyEmailDocument, input);
  }

  /**
   * Resend verification code to email
   */
  static async resendVerification(input: {
    email: string;
  }): Promise<ResendVerificationMutation> {
    return executeGraphQL(ResendVerificationDocument, input);
  }

  /**
   * Refresh access token
   */
  static async refreshToken(): Promise<RefreshTokenMutation> {
    return executeGraphQL(RefreshTokenDocument);
  }

  /**
   * Authenticate with Google OAuth
   */
  static async googleAuth(input: {
    token: string;
    registerAsHost?: boolean;
  }): Promise<GoogleAuthMutation> {
    return executeGraphQL(GoogleAuthDocument, input);
  }

  /**
   * Get current authenticated user
   */
  static async getMe(): Promise<GetMeQuery> {
    return executeGraphQL(GetMeDocument);
  }

  /**
   * Check if email is registered and verified
   */
  static async checkEmail(input: {
    email: string;
  }): Promise<CheckEmailQuery> {
    return executeGraphQL(CheckEmailDocument, input);
  }
}
