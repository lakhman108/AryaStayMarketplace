const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { User, UserRole } = require('../graphql/models');
const { addRole, ROLE_TYPES } = require('../helpers/roleHelper');

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: 'http://localhost:4000/auth/google/callback',
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const googleId = profile.id;
        const email = profile.emails[0].value;
        const firstName = profile.name.givenName;
        const lastName = profile.name.familyName;
        const profilePicture = profile.photos[0]?.value;

        // Check if user exists by Google ID
        let user = await User.findOne({
          where: { usr_google_id: googleId },
        });

        // If not found by Google ID, check by email
        if (!user) {
          user = await User.findOne({
            where: { usr_email: email },
          });

          if (user) {
            // Link Google account to existing user
            user.usr_google_id = googleId;
            user.usr_oauth_provider = 'google';
            user.usr_email_verified = true;
            user.usr_profile_picture = profilePicture;
            await user.save();
          }
        }

        // Create new user if doesn't exist
        if (!user) {
          user = await User.create({
            usr_email: email,
            usr_google_id: googleId,
            usr_oauth_provider: 'google',
            usr_first_name: firstName,
            usr_last_name: lastName,
            usr_profile_picture: profilePicture,
            usr_email_verified: true,
            usr_password: Math.random().toString(36).slice(-12), // Random password
          });

          // Assign default user role
          await addRole(user.usr_id, ROLE_TYPES.USER);
        }

        // Update last login
        await User.update(
          { usr_last_login: new Date() },
          { where: { usr_id: user.usr_id } }
        );

        return done(null, user);
      } catch (error) {
        console.error('Error in Google OAuth:', error);
        return done(error, null);
      }
    }
  )
);

// Serialize user for session (not used with JWT, but required by Passport)
passport.serializeUser((user, done) => {
  done(null, user.usr_id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findByPk(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;
