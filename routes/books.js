"use strict";

const express = require("express");
const { searchBooks } = require("../openLibrary.js");

const router = express.Router();

router.get("/", (request, response) => {
  response.render("searchBooks");
});

router.get("/search", async (request, response) => {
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

module.exports = router;