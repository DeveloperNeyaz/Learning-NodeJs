import { body } from "express-validator";

export const AddMemebrValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .bail()
    .isLength({ min: 3, max: 20 })
    .withMessage("Name length should be 3-20 only")
    .matches(/^[A-Za-z\s]+$/)
    .withMessage("Only letters allowed"),

  body("fatherName")
    .trim()
    .notEmpty()
    .withMessage("Father Name is required")
    .bail()
    .isLength({ min: 3, max: 20 })
    .withMessage("Name Length between 3 to 20")
    .matches(/^[A-Za-z\s]+$/)
    .withMessage("Only letters allowed"),

  body("city").trim().notEmpty().withMessage("City Name Is Required"),

  body("class").trim().notEmpty().withMessage("Class Name Is Required"),

  body("course").trim().notEmpty().withMessage("Select the course"),

  body("photo").custom((value, { req }) => {
    if (!req.file) {
      throw new Error("Upload Photo");
    }

    return true;
  }),
];
