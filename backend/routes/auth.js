const express = require('express');
const passport = require('../config/passport');
const { generateAccessToken } = require('../utils/jwt');
const { RefreshToken } = require('../graphql/models');
const { setAccessTokenCookie, setRefreshTokenCookie } = require('../helpers/cookieHelper');
const { addRole, ROLE_TYPES } = require('../helpers/roleHelper');

const router = express.Router();

// Store registerAsHost flag temporarily (in-memory, simple approach)
const pendingRegistrations = new Map();

/**
 * @route   GET /auth/google
 * @desc    Redirect to Google OAuth
 * @access  Public
 * @query   ?asHost=true (optional) - Register as host
 */
router.get('/google', (req, res, next) => {
  // Store asHost flag with a temporary ID
  const tempId = Date.now() + Math.random();
  const asHost = req.query.asHost === 'true';
  console.log("is host",req.query)
  if (asHost) {
    pendingRegistrations.set(tempId, true);
    // Clean up after 10 minutes
    setTimeout(() => pendingRegistrations.delete(tempId), 10 * 60 * 1000);
  }
  
  // Store tempId in cookie for callback
  res.cookie('oauth_temp_id', tempId, { 
    httpOnly: true, 
    maxAge: 10 * 60 * 1000 // 10 minutes
  });
  
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false,
  })(req, res, next);
});

/**
 * @route   GET /auth/google/callback
 * @desc    Google OAuth callback
 * @access  Public
 */
router.get(
  '/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login?error=google_auth_failed`,
  }),
  async (req, res) => {
    try {
      const user = req.user;
      
      // Check if this was a host registration
      const tempId = req.cookies.oauth_temp_id;
      const registerAsHost = tempId && pendingRegistrations.get(parseFloat(tempId));
      
      // Clean up
      if (tempId) {
        res.clearCookie('oauth_temp_id');
        pendingRegistrations.delete(parseFloat(tempId));
      }

      // If registering as host, add host role
      if (registerAsHost) {
        await addRole(user.usr_id, ROLE_TYPES.HOST);
        console.log(`✅ Google user ${user.usr_id} registered as HOST`);
      }

      // Generate access token
      const accessToken = generateAccessToken({
        usr_id: user.usr_id,
        usr_email: user.usr_email,
        usr_first_name: user.usr_first_name,
        usr_last_name: user.usr_last_name,
      });

      // Create refresh token in database
      const userAgent = req.get('user-agent') || null;
      const ipAddress = req.ip || req.connection?.remoteAddress || null;

      const dbRefreshToken = await RefreshToken.createToken(
        user.usr_id,
        userAgent,
        ipAddress
      );

      // Set HTTP-only cookies
      setAccessTokenCookie(res, accessToken);
      setRefreshTokenCookie(res, dbRefreshToken.rt_token);

      // Redirect to frontend dashboard
      res.redirect(`${process.env.FRONTEND_URL}`);
    } catch (error) {
      console.error('Error in Google callback:', error);
      res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_error`);
    }
  }
);

/**
 * @route   GET /auth/logout
 * @desc    Logout user
 * @access  Public
 */
router.get('/logout', (req, res) => {
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
  res.redirect(`${process.env.FRONTEND_URL}/login`);
});

module.exports = router;
