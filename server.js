var express = require("express");
var app = express();
var session = require("express-session");
var fs = require("fs");
var { v4 } = require("uuid");
var bodyParser = require("body-parser");
var count = 0;

app.use(express.static(__dirname + "/public"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use(
  session({
    secret: "Evariki Cheppaku",
    genid: () => {
      console.log("genID called");
      count++;
      return v4();
    },
  }),
);

app.post("/login", (req, res) => {
  console.log(req.body);
  var fd = JSON.parse(fs.readFileSync(__dirname + "/users.txt").toString());
  var user = fd.find((user) => {
    if (
      user.username === req.body.username &&
      user.password === req.body.password
    ) {
      return true;
    }
  });
  if (user) {
    req.session.userDetails = user;
    res.redirect("/");
  } else {
    res.send("thappu");
  }
});

app.use((req, res, next) => {
  console.log("req.session.userDetails::", req.session.userDetails);
  if (req.session.userDetails) {
    console.log("inside first if");
    if (req.url == "/") {
      console.log("inside second if");
      res.sendFile(__dirname + "/private/dashboard.html");
    } else {
      next();
    }
  } else {
    res.redirect("/login.html");
  }
});
app.post("/addTodo", (req, res) => {
  console.log("req.body", req.body);
  var fd = JSON.parse(fs.readFileSync(__dirname + "/todos.txt").toString());
  fd.push({
    ...req.body,
    username: req.session.userDetails.username,
    status: false,
  });
  console.log(fd);
  fs.writeFileSync(__dirname + "/todos.txt", JSON.stringify(fd));
  res.send({ msg: "plz wait" });
});

app.get("/getUserTodos", (req, res) => {
  var fd = JSON.parse(fs.readFileSync(__dirname + "/todos.txt").toString());
  var userTodos = fd.filter(
    (todo) => todo.username == req.session.userDetails.username,
  );
  res.send(JSON.stringify(userTodos));
});

app.get("/", (req, res) => {
  res.send({ count: req.session.count });
});
app.get("/add", (req, res) => {
  res.send(+req.query.a + +req.query.b);
});
app.listen(3000, function () {
  console.log("Server is running on port 3000");
});
