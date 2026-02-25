const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { User } = require('../../models');
const { verifyAccessToken } = require('../../../utils/jwt');

/* ------------------------------------
  Response Type
------------------------------------ */
const SetPasswordResponseType = new GraphQLObjectType({
  name: 'SetPasswordResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const setPassword = {
  type: SetPasswordResponseType,
  args: {
    newPassword: {
      type: new GraphQLNonNull(GraphQLString),
      description: "New password to set"
    },
  },
  async resolve(_parent, { newPassword }, req) {
    try {
      /* ---------------------------
        Get user from token
      ---------------------------- */
      const token = req.cookies?.accessToken || req.headers?.authorization?.replace('Bearer ', '');
      
      if (!token) {
        return generateErrorResponse('Authentication required');
      }

      const decoded = verifyAccessToken(token);
      if (!decoded) {
        return generateErrorResponse('Invalid token');
      }

      /* ---------------------------
        Find user
      ---------------------------- */
      const user = await User.findByPk(decoded.usr_id);

      if (!user) {
        return generateErrorResponse('User not found');
      }

      /* ---------------------------
        Validate password
      ---------------------------- */
      if (newPassword.length < 6) {
        return generateErrorResponse('Password must be at least 6 characters');
      }

      /* ---------------------------
        Update password
      ---------------------------- */
      user.usr_password = newPassword;
      await user.save();

      return generateResponse(true, 'Password set successfully! You can now login with email and password.', null);
    } catch (error) {
      console.error('Error setting password:', error);
      return generateErrorResponse(error.message || 'Error setting password');
    }
  },
};

module.exports = setPassword;
