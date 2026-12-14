"use strict";

const express = require("express");
const Book = require("../models/Book.js");

const router = express.Router();

router.get("/", async (request, response) => {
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

router.post("/add", async (request, response) => {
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

router.get("/edit/:id", async (request, response) => {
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

router.post("/update/:id", async (request, response) => {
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

router.post("/delete/:id", async (request, response) => {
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

module.exports = router;