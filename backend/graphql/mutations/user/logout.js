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
const { RefreshToken } = require('../../models');
const { clearAuthCookies, getRefreshToken } = require('../../../helpers/cookieHelper');

/* ------------------------------------
  Response Type
------------------------------------ */
const LogoutResponseType = new GraphQLObjectType({
  name: 'LogoutResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const logout = {
  type: LogoutResponseType,
  args: {},
  async resolve(_parent, _args, req) {
    try {
      /* ---------------------------
        Get refresh token from cookie
      ---------------------------- */
      const refreshToken = getRefreshToken(req);

      if (refreshToken) {
        /* ---------------------------
          Revoke refresh token in database
        ---------------------------- */
        await RefreshToken.revokeToken(refreshToken);
      }

      /* ---------------------------
        Clear HTTP-only cookies
      ---------------------------- */
      clearAuthCookies(req.res);

      return generateResponse(true, 'Logged out successfully', null);
    } catch (error) {
      console.error('Error during logout:', error);
      return generateErrorResponse(error.message || 'Error during logout');
    }
  },
};

module.exports = logout;
