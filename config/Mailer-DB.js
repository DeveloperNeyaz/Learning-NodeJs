import mongoose from "mongoose";

//Connection
export const MailerDB = () => {
  mongoose.connect(process.env.MailerDB).then(() => {
    console.log("Mailer DB Connected");
  });
};
