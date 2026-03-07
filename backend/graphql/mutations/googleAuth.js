const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
  GraphQLList,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../helpers/api.helper');
const { User, RefreshToken, UserRole } = require('../models');
const { generateAccessToken } = require('../../utils/jwt');
const { setAccessTokenCookie, setRefreshTokenCookie } = require('../../helpers/cookieHelper');
const { addRole, ROLE_TYPES, ROLE_NAMES } = require('../../helpers/roleHelper');
const { verifyGoogleToken } = require('../../helpers/googleAuth');

/* ------------------------------------
  User Type
------------------------------------ */
const GoogleAuthUserType = new GraphQLObjectType({
  name: 'GoogleAuthUser',
  fields: {
    usr_id: { type: GraphQLInt },
    usr_email: { type: GraphQLString },
    usr_first_name: { type: GraphQLString },
    usr_last_name: { type: GraphQLString },
    usr_profile_picture: { type: GraphQLString },
    roles: { type: new GraphQLList(GraphQLString) },
    emailVerified: { type: GraphQLBoolean },
    requiresVerification: { type: GraphQLBoolean },
    isNewUser: { type: GraphQLBoolean },
  },
});

/* ------------------------------------
  Auth Payload Type
------------------------------------ */
const GoogleAuthPayloadType = new GraphQLObjectType({
  name: 'GoogleAuthPayload',
  fields: {
    user: { type: GoogleAuthUserType },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GoogleAuthResponseType = new GraphQLObjectType({
  name: 'GoogleAuthResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: GoogleAuthPayloadType },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const googleAuth = {
  type: GoogleAuthResponseType,
  args: {
    token: {
      type: new GraphQLNonNull(GraphQLString),
      description: "Google ID token from frontend"
    },
    registerAsHost: {
      type: GraphQLBoolean,
      description: "Register as host (assigns both user and host roles)",
      defaultValue: false
    },
  },
  async resolve(_parent, { token, registerAsHost }, req) {
    try {
      /* ---------------------------
        Verify Google token
      ---------------------------- */
      const googleUser = await verifyGoogleToken(token);

      /* ---------------------------
        Check if user exists by Google ID
      ---------------------------- */
      let user = await User.findOne({
        where: { usr_google_id: googleUser.googleId },
        attributes: ['usr_id', 'usr_email', 'usr_first_name', 'usr_last_name', 'usr_profile_picture', 'usr_is_enabled', 'usr_email_verified']
      });

      let isNewUser = false;

      /* ---------------------------
        If not found by Google ID, check by email
      ---------------------------- */
      if (!user) {
        user = await User.findOne({
          where: { usr_email: googleUser.email },
          attributes: ['usr_id', 'usr_email', 'usr_first_name', 'usr_last_name', 'usr_profile_picture', 'usr_is_enabled', 'usr_email_verified', 'usr_google_id', 'usr_oauth_provider']
        });

        if (user) {
          // Link Google account to existing user
          user.usr_google_id = googleUser.googleId;
          user.usr_oauth_provider = 'google';
          user.usr_email_verified = true; // Google verified the email
          user.usr_profile_picture = googleUser.profilePicture;
          await user.save();
        }
      }

      /* ---------------------------
        Create new user if doesn't exist
      ---------------------------- */
      if (!user) {
        user = await User.create({
          usr_email: googleUser.email,
          usr_google_id: googleUser.googleId,
          usr_oauth_provider: 'google',
          usr_first_name: googleUser.firstName,
          usr_last_name: googleUser.lastName,
          usr_profile_picture: googleUser.profilePicture,
          usr_email_verified: true, // Google verified the email
          usr_password: Math.random().toString(36).slice(-12), // Random password (won't be used)
        });

        isNewUser = true;

        // Assign default user role
        await addRole(user.usr_id, ROLE_TYPES.USER);
        
        // If registering as host, also assign host role
        if (registerAsHost) {
          await addRole(user.usr_id, ROLE_TYPES.HOST);
          console.log(`✅ User ${user.usr_id} registered as HOST via Google OAuth`);
        }
      } else if (registerAsHost) {
        // Existing user wants to become a host
        const hasHostRole = await UserRole.findOne({
          where: {
            usr_rol_usr_id: user.usr_id,
            usr_rol_type: ROLE_TYPES.HOST
          }
        });
        
        if (!hasHostRole) {
          await addRole(user.usr_id, ROLE_TYPES.HOST);
          console.log(`✅ Existing user ${user.usr_id} upgraded to HOST via Google OAuth`);
        }
      }

      /* ---------------------------
        Check if account is enabled
      ---------------------------- */
      if (!user.usr_is_enabled) {
        return generateErrorResponse('Account is disabled. Please contact support.');
      }

      /* ---------------------------
        Update last login
      ---------------------------- */
      await User.update(
        { usr_last_login: new Date() },
        { where: { usr_id: user.usr_id } }
      );

      /* ---------------------------
        Fetch user data
      ---------------------------- */
      const userData = await User.findByPk(user.usr_id, {
        attributes: ['usr_id', 'usr_email', 'usr_first_name', 'usr_last_name', 'usr_profile_picture']
      });

      /* ---------------------------
        Get user roles separately
      ---------------------------- */
      let roleTypes = [];
      try {
        const userRoles = await UserRole.findAll({
          where: { usr_rol_usr_id: user.usr_id },
          attributes: ['usr_rol_type']
        });
        roleTypes = userRoles.map(r => ROLE_NAMES[r.usr_rol_type]);
        
        // If no roles, assign default user role
        if (roleTypes.length === 0) {
          await addRole(user.usr_id, ROLE_TYPES.USER);
          roleTypes = ['user'];
        }
      } catch (roleError) {
        console.error('Error fetching roles:', roleError);
        roleTypes = ['user'];
      }

      /* ---------------------------
        Generate tokens
      ---------------------------- */
      const accessToken = generateAccessToken(userData);

      /* ---------------------------
        Store refresh token in database
      ---------------------------- */
      const userAgent = (req.headers && req.headers['user-agent']) || req.get?.('user-agent') || null;
      const ipAddress = req.ip || (req.connection && req.connection.remoteAddress) || null;
      
      const dbRefreshToken = await RefreshToken.createToken(
        userData.usr_id,
        userAgent,
        ipAddress
      );

      /* ---------------------------
        Set HTTP-only cookies
      ---------------------------- */
      setAccessTokenCookie(req.res, accessToken);
      setRefreshTokenCookie(req.res, dbRefreshToken.rt_token);

      const message = isNewUser 
        ? 'Account created successfully with Google!' 
        : 'Login successful with Google!';

      return generateResponse(true, message, {
        user: {
          usr_id: userData.usr_id,
          usr_email: userData.usr_email,
          usr_first_name: userData.usr_first_name,
          usr_last_name: userData.usr_last_name,
          usr_profile_picture: userData.usr_profile_picture,
          roles: roleTypes,
          emailVerified: true,
          requiresVerification: false,
          isNewUser,
        }
      });
    } catch (error) {
      console.error('Error during Google authentication:', error);
      return generateErrorResponse(error.message || 'Error during Google authentication');
    }
  },
};

module.exports = googleAuth;
