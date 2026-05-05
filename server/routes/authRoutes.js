import express from "express";
import passport from "passport";

import generateToken from "../utils/generateToken.js";
import protect from "../middleware/authMiddleware.js";

import { register, login, getMe } from "../controllers/authController.js";

const router = express.Router();

/* email register */
router.post("/register", register);

/* email login */
router.post("/login", login);

/* google login */
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  }),
);

/* google callback */
router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.CLIENT_URL}/auth`,
  }),
  (req, res) => {
    const token = generateToken(req.user._id);

    res.redirect(`${process.env.CLIENT_URL}/auth-success?token=${token}`);
  },
);

/* me */
router.get("/me", protect, getMe);

export default router;
