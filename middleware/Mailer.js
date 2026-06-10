import nodemailer from "nodemailer";

export const transPorter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "mdneyaz2005@gmail.com",
    pass: "domyqkbynhypcpxx",
  },
});
