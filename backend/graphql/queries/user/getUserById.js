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
  User Type
------------------------------------ */
const UserType = new GraphQLObjectType({
  name: 'UserDetail',
  fields: {
    usr_id: { type: GraphQLInt },
    usr_email: { type: GraphQLString },
    usr_first_name: { type: GraphQLString },
    usr_last_name: { type: GraphQLString },
    usr_phone_number: { type: GraphQLString },
    usr_address_line1: { type: GraphQLString },
    usr_address_line2: { type: GraphQLString },
    usr_city: { type: GraphQLString },
    usr_postcode: { type: GraphQLString },
    usr_role: { type: GraphQLString },
    usr_is_active: { type: GraphQLBoolean },
    usr_is_enabled: { type: GraphQLBoolean },
    usr_last_login: { type: GraphQLString },
    usr_created_at: { type: GraphQLString },
    usr_updated_at: { type: GraphQLString },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GetUserByIdResponseType = new GraphQLObjectType({
  name: 'GetUserByIdResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: UserType },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getUserById = {
  type: GetUserByIdResponseType,
  args: {
    id: {
      type: new GraphQLNonNull(GraphQLInt),
      description: "User ID"
    },
  },
  async resolve(_parent, { id }, { req }) {
    let responseSuccess = false;
    let responseMessage = '';
    let responseData = null;

    try {
      /* ---------------------------
        Auth Check
      ---------------------------- */
      const authResponse = await checkAuthValid(req, 1, "users");
      if (!authResponse.success) {
        return generateErrorResponse(authResponse.message);
      }

      /* ---------------------------
        Fetch User by ID (only needed fields)
      ---------------------------- */
      const user = await User.findByPk(id, {
        attributes: [
          'usr_id',
          'usr_email',
          'usr_first_name',
          'usr_last_name',
          'usr_phone_number',
          'usr_address_line1',
          'usr_address_line2',
          'usr_city',
          'usr_postcode',
          'usr_role',
          'usr_is_active',
          'usr_is_enabled',
          'usr_last_login',
          'created_at',
          'updated_at',
        ]
      });

      if (!user) {
        return generateErrorResponse('User not found');
      }

      responseSuccess = true;
      responseMessage = 'User fetched successfully';
      responseData = user;

      return generateResponse(responseSuccess, responseMessage, responseData);
    } catch (error) {
      console.error('Error fetching user:', error);
      return generateErrorResponse(error.message || 'Error fetching user');
    }
  },
};

module.exports = getUserById;
