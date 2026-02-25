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
const { requireAuth } = require('../../../helpers/auth.helper');
const { User, UserRole } = require('../../models');
const { ROLE_NAMES } = require('../../../helpers/roleHelper');

/* ------------------------------------
  User Type
------------------------------------ */
const MeUserType = new GraphQLObjectType({
  name: 'MeUser',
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
    roles: { type: new GraphQLList(GraphQLString) },
    usr_is_active: { type: GraphQLBoolean },
    usr_is_enabled: { type: GraphQLBoolean },
    usr_last_login: { type: GraphQLString },
    usr_created_at: { type: GraphQLString },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GetMeResponseType = new GraphQLObjectType({
  name: 'GetMeResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: MeUserType },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getMe = {
  type: GetMeResponseType,
  args: {},
  async resolve(_parent, _args, req) {
    let responseSuccess = false;
    let responseMessage = '';
    let responseData = null;

    try {
      /* ---------------------------
        Auth Check (no role requirement - any authenticated user can access their own profile)
      ---------------------------- */
      const authResponse = await requireAuth(req);
      if (!authResponse.success) {
        return generateErrorResponse(authResponse.message);
      }

      /* ---------------------------
        Fetch Current User
      ---------------------------- */
      const user = await User.findByPk(authResponse.user.usr_id, {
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
          'usr_is_active',
          'usr_is_enabled',
          'usr_last_login',
          'created_at',
        ]
      });

      if (!user) {
        return generateErrorResponse('User not found');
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

      responseSuccess = true;
      responseMessage = 'Profile fetched successfully';
      responseData = user;

      return generateResponse(responseSuccess, responseMessage, responseData);
    } catch (error) {
      console.error('Error fetching profile:', error);
      return generateErrorResponse(error.message || 'Error fetching profile');
    }
  },
};

module.exports = getMe;
