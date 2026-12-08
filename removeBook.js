const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});
const mongoose = require("mongoose");
const Book = require("./models/book.js");

async function removeBook(bookTitle){
   try {
      await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

      const result = await Book.deleteOne({ bookTitle: bookTitle});
      return result;
   } catch (e) {
      console.error(e);
   } finally {
     mongoose.disconnect();
   }
}
module.exports = {
    removeBook
 };
