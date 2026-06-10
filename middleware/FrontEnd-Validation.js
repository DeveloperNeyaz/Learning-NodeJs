import { body } from "express-validator";

export const FrontEndValidation = [
  body("profilePic").notEmpty().withMessage("Profile pic required"),

  body("FirstName")
    .trim()
    .notEmpty()
    .withMessage("Fist Name Is Required")
    .bail()
    .isLength({ min: 3, max: 7 })
    .withMessage("First Name Lenth Should be 3-7 Only"),

  body("LastName")
    .trim()
    .notEmpty()
    .withMessage("Last Name is Required")
    .bail()
    .isLength({ min: 3, max: 10 })
    .withMessage("Last Name Length Should be 3-10"),

  body("Email")
    .trim()
    .notEmpty()
    .withMessage("Email Is Required")
    .bail()
    .isEmail()
    .withMessage("Invalid Email")
    .bail()
    .toLowerCase(),

  body("Phone")
    .trim()
    .notEmpty()
    .withMessage("Phone No. Is Required")
    .bail()
    .isNumeric()
    .withMessage("Only Number Allowed"),

  body("Gender")
    .notEmpty()
    .withMessage("Gender Is Required")
    .bail()
    .isIn(["male", "female", "other", "prefer-not-to-say"])
    .withMessage("Invalid Gender"),
];
