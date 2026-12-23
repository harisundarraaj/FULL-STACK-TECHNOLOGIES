// Array of student objects
const samples = [
  { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
  { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
  { id: 3, name: "Hari", subject: "Physics", mark: 79 }
];

let students = samples.map(s => ({ ...s }));

const el = id => document.getElementById(id);


// Function to calculate grade

function grade(mark) {
  if (mark >= 90) return "A+";
  if (mark >= 80) return "A";
  if (mark >= 70) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";

  return "Needs practice";
}


// Function to display messages

function message(text, error = false) {
  el("message").textContent = text;
  el("message").classList.toggle("error", error);
}


// Display student records

function display() {

  const query = el("search").value.trim().toLowerCase();

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(query) ||
    s.subject.toLowerCase().includes(query)
  );

  const table = el("studentTable");
  table.textContent = "";

  if (!filtered.length) {

    const cell = table.insertRow().insertCell();
    cell.colSpan = 5;
    cell.textContent = "No records found.";

  }

  filtered.forEach(s => {

    const row = table.insertRow();

    [s.name, s.subject, s.mark, grade(s.mark)]
      .forEach(value => {
        row.insertCell().textContent = value;
      });

    const button = document.createElement("button");

    button.textContent = "Delete";
    button.type = "button";
    button.className = "delete";

    button.addEventListener("click", () => {

      students = students.filter(item => item.id !== s.id);
      display();
      message("Student deleted.");

    });

    row.insertCell().appendChild(button);

  });

  // Calculate summary

  const total = students.length;

  const sum = students.reduce(
    (a, s) => a + s.mark, 0
  );

  const max = students.reduce(
    (a, s) => Math.max(a, s.mark), 0
  );

  el("count").textContent = total;

  el("average").textContent =
    total ? (sum / total).toFixed(2) : "0";

  el("highest").textContent = max;

}


// Add student record

el("studentForm").addEventListener("submit", event => {

  event.preventDefault();

  const name = el("name").value.trim();
  const subject = el("subject").value.trim();
  const mark = Number(el("mark").value);

  if (!name || !subject || !el("mark").value ||
      !Number.isInteger(mark) || mark < 0 || mark > 100) {

    message(
      "Enter name, subject and a whole mark from 0 to 100.",
      true
    );

    return;
  }

  let id = 1;

  while (students.some(s => s.id === id)) {
    id++;
  }

  students.push({ id, name, subject, mark });

  el("studentForm").reset();
  el("search").value = "";

  display();
  message("Student added successfully.");

});


// Search students

el("search").addEventListener("input", display);


// Export JSON file

el("exportBtn").addEventListener("click", () => {

  const blob = new Blob(
    [JSON.stringify(students, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "students.json";

  document.body.appendChild(link);

  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  message("JSON download started.");

});


// Import JSON file

el("importBtn").addEventListener("click", () => {

  el("fileInput").click();

});


el("fileInput").addEventListener("change", async () => {

  const file = el("fileInput").files[0];

  if (!file) return;

  try {

    const text = await new Promise((resolve, reject) => {

      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;

      reader.readAsText(file);

    });

    const data = JSON.parse(text.replace(/^\uFEFF/, ""));

    // Validate imported data

    if (!Array.isArray(data) || !data.every(s =>

      s &&
      Number.isSafeInteger(s.id) &&
      s.id > 0 &&
      typeof s.name === "string" &&
      s.name.trim() &&
      typeof s.subject === "string" &&
      s.subject.trim() &&
      Number.isInteger(s.mark) &&
      s.mark >= 0 &&
      s.mark <= 100

    ) || new Set(data.map(s => s.id)).size !== data.length) {

      throw new Error("Invalid records");

    }

    students = data.map(s => ({
      id: s.id,
      name: s.name.trim(),
      subject: s.subject.trim(),
      mark: s.mark
    }));

    el("search").value = "";

    display();

    message("Records imported successfully.");

  } catch {

    message(
      "Invalid JSON file. Existing records unchanged.",
      true
    );

  } finally {

    el("fileInput").value = "";

  }

});


// Reset sample records

el("resetBtn").addEventListener("click", () => {

  if (!confirm("Restore sample records?")) return;

  students = samples.map(s => ({ ...s }));

  el("search").value = "";

  el("studentForm").reset();

  display();

  message("Sample records restored.");

});


// Display records when the page opens

display();

el("startupStatus").hidden = true;