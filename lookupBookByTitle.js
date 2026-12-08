const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});
const mongoose = require("mongoose");
const Book = require("./models/book.js");

async function lookupBookByTitle(bookTitle){ 
   try {
      await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

      console.log(`Looking for bookTitle ${bookTitle}`);
      let filter = { bookTitle: bookTitle };
      const result = await Book.findOne(filter);
      return result;

   } catch (e) {
      console.error(e);
   } finally {
      mongoose.disconnect();
   }
}

module.exports = {
    lookupBookByTitle
 };
 