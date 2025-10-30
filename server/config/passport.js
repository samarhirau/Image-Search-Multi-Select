import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as GitHubStrategy } from "passport-github2";
import { Strategy as FacebookStrategy } from "passport-facebook";
import User from "../models/User.js";
import dotenv from "dotenv";

dotenv.config();

passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
  const user = await User.findById(id);
  done(null, user);
});

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK
  }, async (accessToken, refreshToken, profile, done) => {
    let user = await User.findOne({ providerId: profile.id, provider: "google" });
    if (!user) user = await User.create({
      provider: "google",
      providerId: profile.id,
      name: profile.displayName,
      email: profile.emails?.[0]?.value
    });
    done(null, user);
  }));
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK
  }, async (accessToken, refreshToken, profile, done) => {
    let user = await User.findOne({ providerId: profile.id, provider: "github" });
    if (!user) user = await User.create({
      provider: "github",
      providerId: profile.id,
      name: profile.displayName || profile.username,
      email: profile.emails?.[0]?.value
    });
    done(null, user);
  }));
}

if (process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET) {
  passport.use(new FacebookStrategy({
    clientID: process.env.FACEBOOK_CLIENT_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    callbackURL: process.env.FACEBOOK_CALLBACK,
    profileFields: ["id", "displayName", "emails"]
  }, async (accessToken, refreshToken, profile, done) => {
    let user = await User.findOne({ providerId: profile.id, provider: "facebook" });
    if (!user) user = await User.create({
      provider: "facebook",
      providerId: profile.id,
      name: profile.displayName,
      email: profile.emails?.[0]?.value
    });
    done(null, user);
  }));
}
