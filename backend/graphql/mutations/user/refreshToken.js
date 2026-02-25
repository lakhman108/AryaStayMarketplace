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
const { User, RefreshToken, UserRole } = require('../../models');
const { generateAccessToken } = require('../../../utils/jwt');
const { setAccessTokenCookie, getRefreshToken } = require('../../../helpers/cookieHelper');
const { ROLE_NAMES } = require('../../../helpers/roleHelper');

/* ------------------------------------
  Response Type
------------------------------------ */
const RefreshTokenResponseType = new GraphQLObjectType({
  name: 'RefreshTokenResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const refreshToken = {
  type: RefreshTokenResponseType,
  args: {},
  async resolve(_parent, _args, req) {
    try {
      /* ---------------------------
        Get refresh token from cookie
      ---------------------------- */
      const refreshTokenValue = getRefreshToken(req);

      if (!refreshTokenValue) {
        return generateErrorResponse('Refresh token not found');
      }

      /* ---------------------------
        Verify token in database
      ---------------------------- */
      const tokenRecord = await RefreshToken.verifyToken(refreshTokenValue);

      if (!tokenRecord.valid) {
        return generateErrorResponse(tokenRecord.message);
      }

      /* ---------------------------
        Get user data with roles
      ---------------------------- */
      const user = await User.findByPk(tokenRecord.refreshToken.rt_user_id, {
        attributes: ['usr_id', 'usr_email', 'usr_first_name', 'usr_last_name', 'usr_is_enabled']
      });

      if (!user) {
        return generateErrorResponse('User not found');
      }

      if (!user.usr_is_enabled) {
        return generateErrorResponse('Account is disabled');
      }

      /* ---------------------------
        Get user roles separately
      ---------------------------- */
      let roleTypes = [];
      try {
        const userRoles = await UserRole.findAll({
          where: { usr_rol_usr_id: user.usr_id },
          attributes: ['usr_rol_type']
        });
        roleTypes = userRoles.map(r => ROLE_NAMES[r.usr_rol_type]) || ['user'];
      } catch (roleError) {
        console.error('Error fetching roles:', roleError);
        roleTypes = ['user'];
      }
      
      user.roles = roleTypes;

      /* ---------------------------
        Generate new access token
      ---------------------------- */
      const newAccessToken = generateAccessToken(user);

      /* ---------------------------
        Set new access token cookie
      ---------------------------- */
      setAccessTokenCookie(req.res, newAccessToken);

      return generateResponse(true, 'Access token refreshed successfully', null);
    } catch (error) {
      console.error('Error refreshing token:', error);
      return generateErrorResponse(error.message || 'Error refreshing token');
    }
  },
};

module.exports = refreshToken;
