import { body } from "express-validator";

export const prac1Validation = [
  body("bookTitle")
    .trim()
    .notEmpty()
    .withMessage("Book Title Name Is required"),

  body("authorName").trim().notEmpty().withMessage("Author Name Is Required"),

  body("category").trim().notEmpty().withMessage("Category Is Required"),
];
