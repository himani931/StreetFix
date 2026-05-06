import express from "express";
import protect from "../middleware/authMiddleware.js";
import { myAssigned, claimTicket } from "../controllers/officerController.js";

const router = express.Router();

router.get("/assigned", protect, myAssigned);
router.put("/claim/:id", protect, claimTicket);

export default router;
