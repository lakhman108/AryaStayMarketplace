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
  Updated User Type
------------------------------------ */
const UpdatedUserType = new GraphQLObjectType({
  name: 'UpdatedUser',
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
    usr_updated_at: { type: GraphQLString },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const UpdateUserResponseType = new GraphQLObjectType({
  name: 'UpdateUserResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: UpdatedUserType },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const updateUser = {
  type: UpdateUserResponseType,
  args: {
    id: {
      type: new GraphQLNonNull(GraphQLInt),
      description: "User ID to update"
    },
    email: {
      type: GraphQLString,
      description: "New email address"
    },
    firstName: {
      type: GraphQLString,
      description: "New first name"
    },
    lastName: {
      type: GraphQLString,
      description: "New last name"
    },
    phoneNumber: {
      type: GraphQLString,
      description: "New phone number"
    },
    addressLine1: {
      type: GraphQLString,
      description: "Address line 1"
    },
    addressLine2: {
      type: GraphQLString,
      description: "Address line 2"
    },
    city: {
      type: GraphQLString,
      description: "City"
    },
    postcode: {
      type: GraphQLString,
      description: "Postal code"
    },
  },
  async resolve(_parent, { id, email, firstName, lastName, phoneNumber, addressLine1, addressLine2, city, postcode }, { req }) {
    let responseSuccess = false;
    let responseMessage = '';
    let responseData = null;

    try {
      /* ---------------------------
        Auth Check
      ---------------------------- */
      const authResponse = await checkAuthValid(req, 1, "users");

      /* ---------------------------
        Find user (only check if exists)
      ---------------------------- */
      const user = await User.findByPk(id, {
        attributes: ['usr_id', 'usr_email']
      });

      if (!user) {
        return generateErrorResponse('User not found');
      }

      /* ---------------------------
        Check permission
      ---------------------------- */
      if (authResponse.user.usr_id !== id && authResponse.user.usr_role !== 'admin') {
        return generateErrorResponse('You can only update your own profile');
      }

      /* ---------------------------
        Prepare updates
      ---------------------------- */
      const updates = {};
      if (email) updates.usr_email = email;
      if (firstName) updates.usr_first_name = firstName;
      if (lastName) updates.usr_last_name = lastName;
      if (phoneNumber) updates.usr_phone_number = phoneNumber;
      if (addressLine1) updates.usr_address_line1 = addressLine1;
      if (addressLine2) updates.usr_address_line2 = addressLine2;
      if (city) updates.usr_city = city;
      if (postcode) updates.usr_postcode = postcode;

      /* ---------------------------
        Update user
      ---------------------------- */
      await User.update(updates, { where: { usr_id: id } });

      /* ---------------------------
        Fetch updated user (only needed fields)
      ---------------------------- */
      const updatedUser = await User.findByPk(id, {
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
          'updated_at',
        ]
      });

      responseSuccess = true;
      responseMessage = 'User updated successfully';
      responseData = updatedUser;

      return generateResponse(responseSuccess, responseMessage, responseData);
    } catch (error) {
      console.error('Error updating user:', error);
      return generateErrorResponse(error.message || 'Error updating user');
    }
  },
};

module.exports = updateUser;
