import mongoose from "mongoose";

//Schema
const FronEndSchema = new mongoose.Schema({
  profilePic: String,
  FirstName: String,
  LastName: String,
  Email: String,
  Phone: String,
  Gender: String,
});

export const FrontEndApi = mongoose.model("api-front-end", FronEndSchema);
export default FrontEndApi;
