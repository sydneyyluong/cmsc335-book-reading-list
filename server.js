"use strict";

const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
require("dotenv").config();

const Book = require("./models/Book.js");
const { searchBooks } = require("./openLibrary.js");

const app = express();
const portNumber = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "templates"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.resolve(__dirname, "public")));

if (process.env.MONGO_CONNECTION_STRING) {
  mongoose.connect(process.env.MONGO_CONNECTION_STRING);
}

app.get("/", (request, response) => {
  response.render("index");
});

app.get("/books", (request, response) => {
  response.render("searchBooks");
});

app.get("/books/search", async (request, response) => {
  try {
    const books = await searchBooks(
      request.query.query,
      request.query.searchType
    );

    response.render("searchResults", { books: books });
  } catch (error) {
    response.render("error", {
      title: "Search Error",
      message: error.message
    });
  }
});

app.get("/tracker", async (request, response) => {
  try {
    const savedBooks = await Book.find({});
    response.render("savedBooks", { savedBooks: savedBooks });
  } catch (error) {
    response.render("error", {
      title: "Shelf Error",
      message: error.message
    });
  }
});

app.post("/tracker/add", async (request, response) => {
  try {
    await Book.create({
      title: request.body.title,
      author: request.body.author,
      coverUrl: request.body.coverUrl,
      totalPages: request.body.totalPages
    });

    response.redirect("/tracker");
  } catch (error) {
    response.render("error", {
      title: "Save Error",
      message: error.message
    });
  }
});

app.get("/tracker/edit/:id", async (request, response) => {
  try {
    const savedBook = await Book.findById(request.params.id);
    response.render("editBook", { savedBook: savedBook });
  } catch (error) {
    response.render("error", {
      title: "Book Error",
      message: error.message
    });
  }
});

app.post("/tracker/update/:id", async (request, response) => {
  try {
    await Book.findByIdAndUpdate(request.params.id, {
      totalPages: request.body.totalPages,
      review: request.body.review
    });

    response.redirect("/tracker");
  } catch (error) {
    response.render("error", {
      title: "Update Error",
      message: error.message
    });
  }
});

app.post("/tracker/delete/:id", async (request, response) => {
  try {
    await Book.findByIdAndDelete(request.params.id);
    response.redirect("/tracker");
  } catch (error) {
    response.render("error", {
      title: "Delete Error",
      message: error.message
    });
  }
});

app.listen(portNumber);
console.log(`Web server started and running at http://localhost:${portNumber}`);

