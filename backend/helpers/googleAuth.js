const { OAuth2Client } = require('google-auth-library');
const axios = require('axios');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * Verify Google token (supports both ID tokens and access tokens)
 * @param {string} token - Google token from frontend
 * @returns {Promise<Object>} - User info from Google
 */
async function verifyGoogleToken(token) {
  try {
    // First, try to verify as ID token
    try {
      const ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      
      const payload = ticket.getPayload();
      
      return {
        googleId: payload.sub,
        email: payload.email,
        emailVerified: payload.email_verified,
        firstName: payload.given_name,
        lastName: payload.family_name,
        profilePicture: payload.picture,
      };
    } catch (idTokenError) {
      // If ID token verification fails, try as access token
      console.log('Not an ID token, trying as access token...');
      
      // Verify access token and get user info
      const response = await axios.get(
        'https://www.googleapis.com/oauth2/v3/userinfo',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const userInfo = response.data;

      return {
        googleId: userInfo.sub,
        email: userInfo.email,
        emailVerified: userInfo.email_verified,
        firstName: userInfo.given_name,
        lastName: userInfo.family_name,
        profilePicture: userInfo.picture,
      };
    }
  } catch (error) {
    console.error('Error verifying Google token:', error);
    throw new Error('Invalid Google token');
  }
}

module.exports = {
  verifyGoogleToken,
};
