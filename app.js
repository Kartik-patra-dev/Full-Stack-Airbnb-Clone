const express = require("express");
const app = express();
const mongoose = require("mongoose");

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});

app.get("/", (req, res) => {
  res.send("Hello, World!");
});