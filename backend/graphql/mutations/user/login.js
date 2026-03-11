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
} = require('../../../helpers/api.helper');
const { User, RefreshToken, UserRole } = require('../../models');
const { generateAccessToken } = require('../../../utils/jwt');
const { setAccessTokenCookie, setRefreshTokenCookie } = require('../../../helpers/cookieHelper');
const { ROLE_NAMES, addRole, ROLE_TYPES } = require('../../../helpers/roleHelper');

/* ------------------------------------
  User Type
------------------------------------ */
const LoggedInUserType = new GraphQLObjectType({
  name: 'LoggedInUser',
  fields: {
    usr_id: { type: GraphQLInt },
    usr_email: { type: GraphQLString },
    usr_first_name: { type: GraphQLString },
    usr_last_name: { type: GraphQLString },
    roles: { type: new GraphQLList(GraphQLString) },
    emailVerified: { type: GraphQLBoolean },
    requiresVerification: { type: GraphQLBoolean },
  },
});

/* ------------------------------------
  Auth Payload Type
------------------------------------ */
const LoginAuthPayloadType = new GraphQLObjectType({
  name: 'LoginAuthPayload',
  fields: {
    user: { type: LoggedInUserType },
    accessToken: { type: GraphQLString },
    refreshToken: { type: GraphQLString },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const LoginResponseType = new GraphQLObjectType({
  name: 'LoginResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: LoginAuthPayloadType },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const login = {
  type: LoginResponseType,
  args: {
    email: {
      type: new GraphQLNonNull(GraphQLString),
      description: "User email address"
    },
    password: {
      type: new GraphQLNonNull(GraphQLString),
      description: "User password"
    },
  },
  async resolve(_parent, { email, password }, req) {
    let responseSuccess = false;
    let responseMessage = '';
    let responseData = null;

    try {
      /* ---------------------------
        Find user by email (need password for comparison)
      ---------------------------- */
      const user = await User.findOne({ 
        where: { usr_email: email },
        attributes: ['usr_id', 'usr_email', 'usr_password', 'usr_first_name', 'usr_last_name', 'usr_is_enabled', 'usr_email_verified']
      });

      if (!user) {
        return generateErrorResponse('Invalid email or password');
      }

      /* ---------------------------
        Check if account is enabled
      ---------------------------- */
      if (!user.usr_is_enabled) {
        return generateErrorResponse('Account is disabled. Please contact support.');
      }

      /* ---------------------------
        Check if email is verified
      ---------------------------- */
      if (!user.usr_email_verified) {
        return {
          success: false,
          message: 'Please verify your email before logging in.',
          data: {
            user: {
              usr_id: user.usr_id,
              usr_email: user.usr_email,
              usr_first_name: user.usr_first_name,
              usr_last_name: user.usr_last_name,
              roles: [],
              emailVerified: false,
              requiresVerification: true
            }
          }
        };
      }

      /* ---------------------------
        Verify password
      ---------------------------- */
      const isValid = await user.comparePassword(password);

      if (!isValid) {
        return generateErrorResponse('Invalid email or password');
      }

      /* ---------------------------
        Update last login
      ---------------------------- */
      await User.update(
        { usr_last_login: new Date() },
        { where: { usr_id: user.usr_id } }
      );

      /* ---------------------------
        Fetch user data without password
      ---------------------------- */
      const userData = await User.findByPk(user.usr_id, {
        attributes: ['usr_id', 'usr_email', 'usr_first_name', 'usr_last_name']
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
      console.log("accessToken",accessToken);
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

      responseSuccess = true;
      responseMessage = 'Login successful';
      responseData = { 
        user: {
          usr_id: userData.usr_id,
          usr_email: userData.usr_email,
          usr_first_name: userData.usr_first_name,
          usr_last_name: userData.usr_last_name,
          roles: roleTypes,
          emailVerified: true,
          requiresVerification: false
        },
        accessToken,
        refreshToken: dbRefreshToken.rt_token
      };

      return generateResponse(responseSuccess, responseMessage, responseData);
    } catch (error) {
      console.error('Error during login:', error);
      return generateErrorResponse(error.message || 'Error during login');
    }
  },
};

module.exports = login;
