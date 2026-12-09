const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});
const mongoose = require("mongoose");
const Book = require("./models/Book.js");

async function removeBook(title){
   try {
      await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

      const result = await Book.deleteOne({ title: title });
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
