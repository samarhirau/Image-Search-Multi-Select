import express from "express";
import passport from "passport";
const router = express.Router();

router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
router.get("/google/callback",
  passport.authenticate("google", { failureRedirect: "/auth/fail", session: true }),
  (req, res) => res.redirect(process.env.CLIENT_URL)
);

router.get("/github", passport.authenticate("github", { scope: ["user:email"] }));
router.get("/github/callback",
  passport.authenticate("github", { failureRedirect: "/auth/fail", session: true }),
  (req, res) => res.redirect(process.env.CLIENT_URL)
);

router.get("/facebook", passport.authenticate("facebook", { scope: ["email"] }));
router.get("/facebook/callback",
  passport.authenticate("facebook", { failureRedirect: "/auth/fail", session: true }),
  (req, res) => res.redirect(process.env.CLIENT_URL)
);

router.get("/fail", (req, res) => res.send("Login failed"));

export default router;
