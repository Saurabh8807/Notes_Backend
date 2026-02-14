import express from "express"
import { verifyJWT, verifyOwnership } from "../middleware/auth.middleware.js";
import { createNote, deleteNote, getMyNotes, updateNote } from "../controllers/note.controller.js";
import rateLimitMiddleware from "../middleware/note.middleware.js";

const router = express.Router();

router.post("/", verifyJWT,rateLimitMiddleware, createNote);

router.get("/", verifyJWT, getMyNotes);

router.patch("/:id",
  verifyJWT,
  verifyOwnership,
  updateNote
);

router.delete("/:id",
  verifyJWT,
  verifyOwnership,
  deleteNote
);

export default router;
