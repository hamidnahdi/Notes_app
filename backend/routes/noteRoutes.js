import express from "express"
import { authenticate, authorizeAdmin } from "../middlewares/authMiddleware.js";
import { createNote, deleteNote, getAllNotes, updateNote } from "../controllers/noteController.js";

const router =express.Router()

router.route("/").post(authenticate,authorizeAdmin,createNote).get(authenticate,getAllNotes)
router.route("/update/:id").put(authenticate,updateNote)
router.route("/delete/:id").delete(authenticate,deleteNote)

export default router