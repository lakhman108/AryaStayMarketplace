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
  Response Type
------------------------------------ */
const DeleteUserResponseType = new GraphQLObjectType({
  name: 'DeleteUserResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: GraphQLBoolean },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const deleteUser = {
  type: DeleteUserResponseType,
  args: {
    id: {
      type: new GraphQLNonNull(GraphQLInt),
      description: "User ID to delete"
    },
  },
  async resolve(_parent, { id }, { req }) {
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
        Prevent self-delete
      ---------------------------- */
      if (authResponse.user.usr_id === id) {
        return generateErrorResponse('You cannot delete your own account');
      }

      /* ---------------------------
        Delete user
      ---------------------------- */
      await User.destroy({ where: { usr_id: id } });

      responseSuccess = true;
      responseMessage = 'User deleted successfully';
      responseData = true;

      return generateResponse(responseSuccess, responseMessage, responseData);
    } catch (error) {
      console.error('Error deleting user:', error);
      return generateErrorResponse(error.message || 'Error deleting user');
    }
  },
};

module.exports = deleteUser;
