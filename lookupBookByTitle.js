const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});
const mongoose = require("mongoose");
const Book = require("./models/Book.js");

async function lookupBookByTitle(title){
   try {
      await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

      console.log(`Looking for title ${title}`);
      let filter = { title: title };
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
