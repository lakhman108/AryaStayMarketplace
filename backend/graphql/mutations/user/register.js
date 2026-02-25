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
const { addRole, ROLE_TYPES, ROLE_NAMES } = require('../../../helpers/roleHelper');
const { sendVerificationEmail } = require('../../../utils/email');

/* ------------------------------------
  User Type
------------------------------------ */
const RegisteredUserType = new GraphQLObjectType({
  name: 'RegisteredUser',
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
const RegisterAuthPayloadType = new GraphQLObjectType({
  name: 'RegisterAuthPayload',
  fields: {
    user: { type: RegisteredUserType },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const RegisterResponseType = new GraphQLObjectType({
  name: 'RegisterResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: RegisterAuthPayloadType },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const register = {
  type: RegisterResponseType,
  args: {
    email: {
      type: new GraphQLNonNull(GraphQLString),
      description: "User email address"
    },
    password: {
      type: new GraphQLNonNull(GraphQLString),
      description: "User password"
    },
    firstName: {
      type: GraphQLString,
      description: "User first name"
    },
    lastName: {
      type: GraphQLString,
      description: "User last name"
    },
    phoneNumber: {
      type: GraphQLString,
      description: "User phone number"
    },
    registerAsHost: {
      type: GraphQLBoolean,
      description: "Register as host (creates both user and host roles)",
      defaultValue: false
    },
  },
  async resolve(_parent, { email, password, firstName, lastName, phoneNumber, registerAsHost }, req) {
    let responseSuccess = false;
    let responseMessage = '';
    let responseData = null;

    try {
      /* ---------------------------
        Check if user exists
      ---------------------------- */
      const existingUser = await User.findOne({
        where: { usr_email: email },
        attributes: ['usr_id']
      });

      if (existingUser) {
        return generateErrorResponse('User with this email already exists');
      }

      /* ---------------------------
        Create new user
      ---------------------------- */
      const user = await User.create({
        usr_email: email,
        usr_password: password,
        usr_first_name: firstName,
        usr_last_name: lastName,
        usr_phone_number: phoneNumber,
        usr_email_verified: false
      });

      /* ---------------------------
        Generate verification code
      ---------------------------- */
      const verificationCode = user.generateVerificationCode();
      await user.save();

      /* ---------------------------
        Send verification email
      ---------------------------- */
      const userName = firstName || 'User';
      const emailResult = await sendVerificationEmail(email, verificationCode, userName);
      
      if (!emailResult.success) {
        console.error('Failed to send verification email:', emailResult.error);
      }

      /* ---------------------------
        Assign default user role (0 = user)
        If registerAsHost, also assign host role (2 = host)
      ---------------------------- */
      await addRole(user.usr_id, ROLE_TYPES.USER);
      
      if (registerAsHost) {
        await addRole(user.usr_id, ROLE_TYPES.HOST);
        console.log(`✅ User ${user.usr_id} registered as HOST`);
      }

      /* ---------------------------
        Fetch created user with only needed fields
      ---------------------------- */
      const createdUser = await User.findByPk(user.usr_id, {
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
      } catch (roleError) {
        console.error('Error fetching roles:', roleError);
        roleTypes = ['user'];
      }

      /* ---------------------------
        Generate tokens
      ---------------------------- */
      const accessToken = generateAccessToken(createdUser);

      /* ---------------------------
        Store refresh token in database
      ---------------------------- */
      const userAgent = (req.headers && req.headers['user-agent']) || req.get?.('user-agent') || null;
      const ipAddress = req.ip || (req.connection && req.connection.remoteAddress) || null;
      
      const dbRefreshToken = await RefreshToken.createToken(
        createdUser.usr_id,
        userAgent,
        ipAddress
      );

      /* ---------------------------
        Set HTTP-only cookies
      ---------------------------- */
      setAccessTokenCookie(req.res, accessToken);
      setRefreshTokenCookie(req.res, dbRefreshToken.rt_token);

      responseSuccess = true;
      responseMessage = registerAsHost 
        ? 'Host registration successful! Please check your email for the verification code.'
        : 'Registration successful! Please check your email for the verification code.';
      responseData = { 
        user: {
          usr_id: createdUser.usr_id,
          usr_email: createdUser.usr_email,
          usr_first_name: createdUser.usr_first_name,
          usr_last_name: createdUser.usr_last_name,
          roles: roleTypes,
          emailVerified: false,
          requiresVerification: true
        }
      };

      return generateResponse(responseSuccess, responseMessage, responseData);
    } catch (error) {
      console.error('Error registering user:', error);
      return generateErrorResponse(error.message || 'Error registering user');
    }
  },
};

module.exports = register;
