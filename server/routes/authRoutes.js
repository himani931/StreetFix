import express from "express";
import passport from "passport";
import protect from "../middleware/authMiddleware.js";
import {
  register,
  login,
  getMe,
  onboarding,
} from "../controllers/authController.js";
import generateToken from "../utils/generateToken.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.put("/onboarding", protect, onboarding);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
  }),
  async (req, res) => {
    const token = generateToken(req.user._id);

    res.redirect(`${process.env.CLIENT_URL}/auth-success?token=${token}`);
  },
);

export default router;
