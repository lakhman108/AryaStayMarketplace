const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { checkAuthValid } = require('../../../helpers/auth.helper');
const { User } = require('../../models');

/* ------------------------------------
  User Status Type
------------------------------------ */
const UserStatusType = new GraphQLObjectType({
  name: 'UserStatus',
  fields: {
    usr_id: { type: GraphQLInt },
    usr_email: { type: GraphQLString },
    usr_is_enabled: { type: GraphQLBoolean },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const ToggleUserStatusResponseType = new GraphQLObjectType({
  name: 'ToggleUserStatusResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: UserStatusType },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const toggleUserStatus = {
  type: ToggleUserStatusResponseType,
  args: {
    id: {
      type: new GraphQLNonNull(GraphQLInt),
      description: "User ID"
    },
    isEnabled: {
      type: new GraphQLNonNull(GraphQLBoolean),
      description: "Enable or disable user"
    },
  },
  async resolve(_parent, { id, isEnabled }, { req }) {
    let responseSuccess = false;
    let responseMessage = '';
    let responseData = null;

    try {
      /* ---------------------------
        Auth Check (Admin only)
      ---------------------------- */
      const authResponse = await checkAuthValid(req, 3, "users");

      /* ---------------------------
        Find user (only check if exists)
      ---------------------------- */
      const user = await User.findByPk(id, {
        attributes: ['usr_id']
      });

      if (!user) {
        return generateErrorResponse('User not found');
      }

      /* ---------------------------
        Prevent self-disable
      ---------------------------- */
      if (authResponse.user.usr_id === id) {
        return generateErrorResponse('You cannot disable your own account');
      }

      /* ---------------------------
        Update status
      ---------------------------- */
      await User.update(
        { usr_is_enabled: isEnabled },
        { where: { usr_id: id } }
      );

      /* ---------------------------
        Fetch updated user (only needed fields)
      ---------------------------- */
      const updatedUser = await User.findByPk(id, {
        attributes: ['usr_id', 'usr_email', 'usr_is_enabled']
      });

      responseSuccess = true;
      responseMessage = `User ${isEnabled ? 'enabled' : 'disabled'} successfully`;
      responseData = updatedUser;

      return generateResponse(responseSuccess, responseMessage, responseData);
    } catch (error) {
      console.error('Error toggling user status:', error);
      return generateErrorResponse(error.message || 'Error toggling user status');
    }
  },
};

module.exports = toggleUserStatus;
