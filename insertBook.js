const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});
const mongoose = require("mongoose");
const Book = require("./models/book.js");

async function insertBook(bookTitle, author, totalPages, rating, notes, coverURL) {
    try {
       await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

       await Book.create({
        bookTitle: bookTitle,
        author: author,
        totalPages: `${totalPages}`,
        rating: `${rating}`,
        notes: notes,
        coverURL: coverURL,
        });
    }
    catch(err){
        console.log(err);
    }
    finally {
        mongoose.disconnect();
    }
}

module.exports = {
   insertBook
};
