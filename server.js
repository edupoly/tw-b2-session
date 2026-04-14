var express = require("express");
var app = express();
var session = require("express-session");

app.use(
  session({
    secret: "Evariki Cheppaku",
  }),
);

app.get("/", (req, res) => {
  res.send("HELLO");
});

app.listen(3000, function () {
  console.log("Server is running on port 3000");
});
