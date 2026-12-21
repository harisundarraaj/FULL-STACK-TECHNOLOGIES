
// 1. Arrays and Objects
const sampleStudents = [
  { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
  { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
  { id: 3, name: "Hari", subject: "Physics", mark: 79 }
];

let students = sampleStudents.map(student => ({ ...student }));

const form = document.getElementById("studentForm");
const search = document.getElementById("search");
const table = document.getElementById("studentTable");
const fileInput = document.getElementById("fileInput");
const message = document.getElementById("message");

// 2. Functions: Calculate grade
function getGrade(mark) {
  if (mark >= 90) return "A+";
  if (mark >= 80) return "A";
  if (mark >= 70) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";
  return "Needs practice";
}

// Display status messages
function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

// Calculate summary statistics
function updateStats() {
  const total = students.length;

  const sum = students.reduce(
    (acc,