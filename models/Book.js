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
   totalPages: {
       type: Number,
   },
   review: {
        type: Number,
   },
   notes: {
      type: String,
   },
   coverURL: {
        type: String,
   }
});

const Book = mongoose.model("Book", booksSchema);
module.exports = Book;
