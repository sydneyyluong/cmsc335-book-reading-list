const mongoose = require("mongoose");

const booksSchema = new mongoose.Schema({
   bookTitle: {
      type: String,
      required: true,
   },
   author: {
      type: String,
      required: true,
   },
   notes: {
      type: String,
   }
   //Potentially more fields if needed, just lmk
});

const Book = mongoose.model("Book", booksSchema);
module.exports = Book;
