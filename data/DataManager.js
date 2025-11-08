const fs = require("fs");
const path = require("path");
const { getRandomInt } = require("../utils");
const mockData = require("../utils/mockData");
const FileManager = require("./FileManager");

const students = FileManager.getStudents();
let lastId =
  students.length > 0 ? Math.max(...students.map((st) => st.id)) : -1;

const getTopAvgStudents = () => {
  return [...students].sort((a, b) => b.gpa_score - a.gpa_score).slice(0, 5);
};

const getTopCoinStudents = () => {
  return [...students]
    .sort((a, b) => b.coins_count - a.coins_count)
    .slice(0, 5);
};

const createRandomStudents = (amount, group) => {
  const avatars = fs.readdirSync(path.join(__dirname, "..", "public", "imgs"));
  for (let i = 0; i < amount; i++) {
    const newStudent = {
      id: ++lastId,
      full_name:
        mockData.full_names[getRandomInt(0, mockData.full_names.length - 1)],
      avatar_url: avatars[getRandomInt(0, avatars.length - 1)],
      group:
        group || mockData.groups[getRandomInt(0, mockData.groups.length - 1)],
      diamonds_count: getRandomInt(0, 1000),
      coins_count: getRandomInt(0, 1000),
      gpa_score: getRandomInt(0, 100) / 10,
      attendance_percent: getRandomInt(0, 100),
      age: getRandomInt(15, 35),
      email: mockData.emails[getRandomInt(0, mockData.emails.length - 1)],
      phone_number:
        mockData.phone_numbers[
          getRandomInt(0, mockData.phone_numbers.length - 1)
        ],
    };

    students.push(newStudent);
  }

  FileManager.updateStorage(students);
};

const createStudent = (student) => {
  student = { id: ++lastId, ...student };
  students.push(student);

  FileManager.updateStorage(students);
};

const spreadGift = (diamonds, coins, group, studentsNumber) => {
  const candidates = group
    ? students.filter((s) => s.group === group)
    : students;

  const count = studentsNumber || 1;
  const recipients = [...candidates]
    .sort(() => 0.5 - Math.random())
    .slice(0, count);

  const give = (amount, field) => {
    for (let i = 0; i < amount; i++) {
      const r = Math.floor(Math.random() * recipients.length);
      recipients[r][field]++;
    }
  };

  give(diamonds, "diamonds_count");
  give(coins, "coins_count");

  return recipients;
};

const start = () => {
  if (lastId < 13) {
    createRandomStudents(13);
  }
};

start();

module.exports = {
  students,
  getTopAvgStudents,
  getTopCoinStudents,
  createRandomStudents,
  createStudent,
  spreadGift,
};
