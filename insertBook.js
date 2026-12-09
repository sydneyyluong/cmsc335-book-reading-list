const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});
const mongoose = require("mongoose");
const Book = require("./models/Book.js");

async function insertBook(title, author, totalPages, review, coverUrl) {
    try {
       await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

       await Book.create({
          title: title,
          author: author,
          totalPages: totalPages,
          review: review,
          coverUrl: coverUrl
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
