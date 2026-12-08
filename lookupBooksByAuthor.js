const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});
const mongoose = require("mongoose");
const Book = require("./models/book.js");

async function lookupBooksByAuthor(author) {
    try {
        await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
        const filter = { author: { $eq: author }};
        const books = await Book.find(filter);
        console.log(books);
        return books;
    }
    catch(err){
        console.log(err);
    }
    finally {
        mongoose.disconnect();
    }
}

module.exports = {
    lookupBooksByAuthor
};
 
