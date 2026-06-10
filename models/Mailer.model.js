import mongoose from "mongoose";

//Schema
const MailerSchema = mongoose.Schema({
  email: String,
  subject: String,
  message: String,
});

export const Mailer = mongoose.model("mailer", MailerSchema);
export default Mailer;
