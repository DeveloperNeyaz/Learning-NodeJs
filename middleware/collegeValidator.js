import { body } from "express-validator";

export const collegeValidate = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3, max: 10 })
    .withMessage("Name must be 3 to 10 Charcter only")
    .bail()
    .isAlpha()
    .withMessage("Name should be in letters")
    .bail()
    .custom((value) => {
      if (value.toLowerCase() === "admin") {
        throw new Error(`User name "admin" is not allowed`);
      }
      return true;
    }),

  body("fatherName")
    .trim()
    .notEmpty()
    .withMessage("Father is required")
    .bail()
    .isLength({ min: 3, max: 10 })
    .withMessage("Father should be allowed only 3 -10 charcter")
    .bail()
    .isAlpha()
    .withMessage("Name sould be in letters only"),

  body("City")
    .trim()
    .notEmpty()
    .withMessage("City name is required")
    .bail()
    .isAlpha()
    .withMessage("Only letters allowed"),

  body("PrevClass").trim().notEmpty().withMessage("Previous class is required"),

  body("rollNumber").trim().notEmpty().withMessage("Roll Number Is Required"),

  body("Dob").trim().notEmpty().withMessage("Date Of Birth Is Required"),

  body("Course")
    .trim()
    .notEmpty()
    .withMessage("Course Is Required")
    .bail()
    .isAlpha()
    .withMessage("Only ltters allowed"),

  body("Sub")
    .trim()
    .notEmpty()
    .withMessage("Subject Is required")
    .bail()
    .isAlpha()
    .withMessage("Subject should be in English"),
];
