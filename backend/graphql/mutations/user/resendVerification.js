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
const { resendVerificationEmail } = require('../../../utils/email');

/* ------------------------------------
  Response Type
------------------------------------ */
const ResendVerificationResponseType = new GraphQLObjectType({
  name: 'ResendVerificationResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const resendVerification = {
  type: ResendVerificationResponseType,
  args: {
    email: {
      type: new GraphQLNonNull(GraphQLString),
      description: "User email address"
    },
  },
  async resolve(_parent, { email }) {
    try {
      /* ---------------------------
        Find user by email
      ---------------------------- */
      const user = await User.findOne({
        where: { usr_email: email }
      });

      if (!user) {
        // Don't reveal if email exists or not (security)
        return generateResponse(true, 'If the email exists, a verification code has been sent.', null);
      }

      /* ---------------------------
        Check if already verified
      ---------------------------- */
      if (user.usr_email_verified) {
        return generateErrorResponse('Email is already verified. You can login now.');
      }

      /* ---------------------------
        Generate new verification code
      ---------------------------- */
      const verificationCode = user.generateVerificationCode();
      await user.save();

      /* ---------------------------
        Send verification email
      ---------------------------- */
      const userName = user.usr_first_name || 'User';
      const emailResult = await resendVerificationEmail(email, verificationCode, userName);
      
      if (!emailResult.success) {
        console.error('Failed to send verification email:', emailResult.error);
        return generateErrorResponse('Failed to send verification email. Please try again.');
      }

      return generateResponse(true, 'Verification code sent! Please check your email.', null);
    } catch (error) {
      console.error('Error resending verification:', error);
      return generateErrorResponse(error.message || 'Error resending verification code');
    }
  },
};

module.exports = resendVerification;
