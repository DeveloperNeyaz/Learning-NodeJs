import { body } from "express-validator";

export const formValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name required")
    .bail()
    .isLength({ min: 3, max: 10 })
    .withMessage("Name must be 3–10 characters")
    .bail()
    .isAlpha()
    .withMessage("Name must contain only letters")
    .bail()
    .custom((value) => {
      if (value.toLowerCase() === "admin") {
        throw new Error('User name "admin" is not allowed');
      }
      return true;
    }),

  body("age")
    .notEmpty()
    .withMessage("Age required")
    .bail()
    .isInt({ min: 18, max: 30 })
    .withMessage("Age must be between 18 and 30"),

  body("class").notEmpty().withMessage("Class required"),

  body("parentName")
    .trim()
    .notEmpty()
    .withMessage("Parent Name is required")
    .bail()
    .isAlpha()
    .withMessage("Parent name must contain only letters"),
];
