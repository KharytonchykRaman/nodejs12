const path = require("path");
const fs = require("fs");
const studentsController = require("./constrollers/studentsController");
const FileManager = require("./data/FileManager");

const express = require("express");
const { getRandomInt } = require("./utils");
const PORT = 5000;
const app = express();

app.use((req, res, next) => {
  const log = `${req.method} : ${
    req.url
  } time : ${new Date().toLocaleTimeString()}\n`;

  console.log(log);
  FileManager.log(log);

  next();
});

app.use("/imgs", express.static(path.join(__dirname, "public", "imgs")));

app.get("/api/random-avatar", (req, res) => {
  const avatars = fs.readdirSync(path.join(__dirname, "public", "imgs"));

  const randomFile = avatars[getRandomInt(0, avatars.length - 1)];
  res.json({ filename: randomFile });
});

app.get("/students/json-dump", (req, res) => {
  studentsController.getStudentsDump(req, res);
});

app.get("/students/json", (req, res) => {
  studentsController.getStudentsAsJson(req, res);
});

app.get("/students", (req, res) => {
  studentsController.getStudentsAsHtml(req, res);
});

app.get("/statistics/top-by-avg", (req, res) => {
  studentsController.getTopAvgStudents(req, res);
});

app.get("/statistics/top-by-coin", (req, res) => {
  studentsController.getTopCoinStudents(req, res);
});

app.post("/admin/student", (req, res) => {
  studentsController.addStudent(req, res);
});

app.post("/admin/random-group", (req, res) => {
  studentsController.addRandomGroup(req, res);
});

app.post("/admin/random-gift", (req, res) => {
  studentsController.randomGift(req, res);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => console.log(`http://localhost:${PORT}/`));
