const { formidable } = require("formidable");
const fs = require("fs");
const path = require("path");

const DataManager = require("../data/DataManager");
const FileManager = require("../data/FileManager");
const { insertObjInTemplate, flattenObject } = require("../utils");

const getStudentsDump = (req, res) => {
  res.sendFile(FileManager.STUDENTS_FILE_PATH);
};

const getStudentsAsJson = (req, res) => {
  res.json(DataManager.students);
};

const getStudentsAsHtml = (req, res) => {
  const template = fs.readFileSync(
    path.join(__dirname, "..", "public", "html", "studentCardTemplate.html")
  );

  let result = "";

  DataManager.students.forEach((st) => {
    result += insertObjInTemplate(template, st);
  });

  res.send(result);
};

const getTopAvgStudents = (req, res) => {
  res.json(DataManager.getTopAvgStudents());
};

const getTopCoinStudents = (req, res) => {
  res.json(DataManager.getTopCoinStudents());
};

const addStudent = (req, res) => {
  const form = formidable({ keepExtensions: false });

  form.parse(req, (err, fields, files) => {
    if (err) {
      return res.status(500).json({ error: "Ошибка парсинга формы" });
    }

    fields = flattenObject(fields);

    DataManager.createStudent(fields);

    res.json({ status: "success", message: "New student added" });
  });
};

const addRandomGroup = (req, res) => {
  const form = formidable();

  form.parse(req, (err, fields, files) => {
    if (err) {
      return res.status(500).json({ error: "Ошибка парсинга формы" });
    }

    fields = flattenObject(fields);

    DataManager.createRandomStudents(fields.amount, fields.group);

    res.json({ status: "success", message: "New group randomed" });
  });
};

const randomGift = (req, res) => {
  const form = formidable();

  form.parse(req, (err, fields, files) => {
    if (err) {
      return res.status(500).json({ error: "Ошибка парсинга формы" });
    }

    fields = flattenObject(fields);

    DataManager.spreadGift(
      fields.diamonds,
      fields.coins,
      fields.group,
      fields.studentsNumber
    );

    res.json({ status: "success", message: "Gifts were sent" });
  });
};

module.exports = {
  getStudentsDump,
  getStudentsAsJson,
  getStudentsAsHtml,
  getTopAvgStudents,
  getTopCoinStudents,
  addStudent,
  addRandomGroup,
  randomGift,
};
