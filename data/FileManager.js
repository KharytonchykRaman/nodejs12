const fs = require("fs");
const path = require("path");

const LOG_FILE_PATH = path.join(__dirname, "logs.txt");
const STUDENTS_FILE_PATH = path.join(__dirname, "students.json");

const log = (info) => {
  fs.appendFileSync(LOG_FILE_PATH, info);
};

const getStudents = () => {
  return JSON.parse(fs.readFileSync(STUDENTS_FILE_PATH));
};

const updateStorage = (students) => {
  fs.writeFileSync(STUDENTS_FILE_PATH, JSON.stringify(students, null, "\t"));
};

const start = () => {
  if (!fs.existsSync(STUDENTS_FILE_PATH)) {
    fs.writeFileSync(STUDENTS_FILE_PATH, "[]");
  }
};

start();

module.exports = { STUDENTS_FILE_PATH, log, getStudents, updateStorage };
