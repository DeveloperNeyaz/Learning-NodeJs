import Mailer from "../models/Mailer.model.js";
import { transPorter } from "../middleware/Mailer.js";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Function

export const mailPage = (req, res) => {
  res.render("mailer");
};

export const sendEmail = async (req, res) => {
  const { email, subject, message } = req.body;

  //   const template = fstat.readFile("./views/email-template.ejs");
  //   const html = ejs.render(template, { name: "John" });

  try {
    const info = await transPorter.sendMail({
      from: '"Md Neyaz" <mdneyaz2005@gmail.com>',
      to: email,
      subject: subject,
      text: message,
      //   html: html,
      attachments: [
        {
          filename: "Answer-Sheet.pdf",
          path: path.join(__dirname, "..", "Files", "Answer-Sheet.pdf"),
        },
      ],
    });
    res.json({ message: "Email Send Successfully", info });
  } catch (error) {
    res.status(500).json({ message: "Failed to send email", error });
  }
};
