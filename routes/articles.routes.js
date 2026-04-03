import express from "express";
import {
  getArticles,
  postArticles,
  getArticleById,
  putArticleById,
  deleteArticleById,
} from "../controllers/articles.controller.js";

const router = express.Router();

router.get("/", getArticles);
router.post("/", postArticles);

router.get("/:articleId", getArticleById);
router.put("/:articleId", putArticleById);
router.delete("/:articleId", deleteArticleById);

export default router;
