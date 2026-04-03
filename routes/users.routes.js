import express from "express";
import {
  getUsers,
  postUsers,
  getUserById,
  putUserById,
  deleteUserById,
} from "../controllers/users.controller.js";

const router = express.Router();

router.get("/", getUsers);
router.post("/", postUsers);

router.get("/:userId", getUserById);
router.put("/:userId", putUserById);
router.delete("/:userId", deleteUserById);

export default router;
