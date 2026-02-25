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
const { sendWelcomeEmail } = require('../../../utils/email');

/* ------------------------------------
  Response Type
------------------------------------ */
const VerifyEmailResponseType = new GraphQLObjectType({
  name: 'VerifyEmailResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const verifyEmail = {
  type: VerifyEmailResponseType,
  args: {
    email: {
      type: new GraphQLNonNull(GraphQLString),
      description: "User email address"
    },
    code: {
      type: new GraphQLNonNull(GraphQLString),
      description: "6-digit verification code"
    },
  },
  async resolve(_parent, { email, code }) {
    try {
      /* ---------------------------
        Find user by email and code
      ---------------------------- */
      const user = await User.findOne({
        where: { 
          usr_email: email,
          usr_verification_code: code
        }
      });

      if (!user) {
        return generateErrorResponse('Invalid verification code');
      }

      /* ---------------------------
        Check if already verified
      ---------------------------- */
      if (user.usr_email_verified) {
        return generateResponse(true, 'Email already verified. You can login now.', null);
      }

      /* ---------------------------
        Check if code is expired
      ---------------------------- */
      if (!user.isVerificationCodeValid()) {
        return generateErrorResponse('Verification code has expired. Please request a new one.');
      }

      /* ---------------------------
        Verify email
      ---------------------------- */
      user.usr_email_verified = true;
      user.usr_verification_code = null;
      user.usr_verification_code_expires = null;
      await user.save();

      /* ---------------------------
        Send welcome email
      ---------------------------- */
      const userName = user.usr_first_name || 'User';
      await sendWelcomeEmail(user.usr_email, userName);

      return generateResponse(true, 'Email verified successfully! You can now login.', null);
    } catch (error) {
      console.error('Error verifying email:', error);
      return generateErrorResponse(error.message || 'Error verifying email');
    }
  },
};

module.exports = verifyEmail;
