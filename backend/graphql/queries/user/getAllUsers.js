const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLList,
  GraphQLInt,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { checkAuthValid } = require('../../../helpers/auth.helper');
const { User } = require('../../models');

/* ------------------------------------
  Row Type (User Fields)
------------------------------------ */
const UserRowType = new GraphQLObjectType({
  name: 'UserRow',
  fields: {
    usr_id: { type: GraphQLInt },
    usr_email: { type: GraphQLString },
    usr_first_name: { type: GraphQLString },
    usr_last_name: { type: GraphQLString },
    usr_phone_number: { type: GraphQLString },
    usr_role: { type: GraphQLString },
    usr_is_active: { type: GraphQLBoolean },
    usr_is_enabled: { type: GraphQLBoolean },
    usr_created_at: { type: GraphQLString },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GetAllUsersResponseType = new GraphQLObjectType({
  name: 'GetAllUsersResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: new GraphQLList(UserRowType) },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getAllUsers = {
  type: GetAllUsersResponseType,
  args: {},
  async resolve(_parent, _args, { req }) {
    let responseSuccess = false;
    let responseMessage = '';
    let responseData = null;

    try {
      /* ---------------------------
        Auth Check
      ---------------------------- */
      const authResponse = await checkAuthValid(req, 2, "users");
      if (!authResponse.success) {
        return generateErrorResponse(authResponse.message);
      }

      /* ---------------------------
        Fetch All Users (only needed fields)
      ---------------------------- */
      const users = await User.findAll({
        where: { usr_is_enabled: true },
        attributes: [
          'usr_id',
          'usr_email',
          'usr_first_name',
          'usr_last_name',
          'usr_phone_number',
          'usr_role',
          'usr_is_active',
          'usr_is_enabled',
          'created_at',
        ],
        order: [['created_at', 'DESC']],
      });

      responseSuccess = true;
      responseMessage = 'Users fetched successfully';
      responseData = users;

      return generateResponse(responseSuccess, responseMessage, responseData);
    } catch (error) {
      console.error('Error fetching users:', error);
      return generateErrorResponse(error.message || 'Error fetching users');
    }
  },
};

module.exports = getAllUsers;
