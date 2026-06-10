import mongoose from "mongoose";

//Schema
const AddBookSchema = new mongoose.Schema({
  bookTitle: String,
  authorName: String,
  category: String,
});

export const AddBook = mongoose.model("addBook", AddBookSchema);
export default AddBook;
