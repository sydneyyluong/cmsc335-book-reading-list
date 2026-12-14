"use strict";

const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
require("dotenv").config();

const booksRouter = require("./routes/books.js");
const trackerRouter = require("./routes/tracker.js");

const app = express();
const portNumber = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "templates"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.resolve(__dirname, "public")));

if (process.env.MONGO_CONNECTION_STRING) {
  mongoose
    .connect(process.env.MONGO_CONNECTION_STRING)
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.error("MongoDB connection error:", error));
} else {
  console.warn("Warning: MONGO_CONNECTION_STRING is not set");
}

app.get("/", (request, response) => {
  response.render("index");
});

app.use("/books", booksRouter);
app.use("/tracker", trackerRouter);

app.listen(portNumber);
console.log(`Web server started and running at http://localhost:${portNumber}`);