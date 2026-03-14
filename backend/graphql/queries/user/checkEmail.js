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

/* ------------------------------------
  Check Email Data Type
------------------------------------ */
const CheckEmailDataType = new GraphQLObjectType({
  name: 'CheckEmailData',
  fields: {
    exists: { type: GraphQLBoolean },
    emailVerified: { type: GraphQLBoolean },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const CheckEmailResponseType = new GraphQLObjectType({
  name: 'CheckEmailResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: CheckEmailDataType },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const checkEmail = {
  type: CheckEmailResponseType,
  args: {
    email: {
      type: new GraphQLNonNull(GraphQLString),
      description: 'Email address to check',
    },
  },
  async resolve(_parent, { email }) {
    try {
      const user = await User.findOne({
        where: { usr_email: email },
        attributes: ['usr_id', 'usr_email_verified'],
      });

      if (!user) {
        return generateResponse(true, 'Email check complete', {
          exists: false,
          emailVerified: false,
        });
      }

      return generateResponse(true, 'Email check complete', {
        exists: true,
        emailVerified: !!user.usr_email_verified,
      });
    } catch (error) {
      console.error('Error checking email:', error);
      return generateErrorResponse(error.message || 'Error checking email');
    }
  },
};

module.exports = checkEmail;
