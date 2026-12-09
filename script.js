const STORAGE_KEY = "studentHubRecords";

const sampleStudents = [
  { id: "101", name: "Rahul", course: "ECE", marks: 85 },
  { id: "102", name: "Akash", course: "CSE", marks: 90 },
  { id: "103", name: "Harshith", course: "ECE", marks: 92 },
  { id: "104", name: "Kiran", course: "IT", marks: 78 }
];

let students = [];

function loadFromLocalStorage() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData === null) {
    students = [...sampleStudents];
    saveToLocalStorage();
    return;
  }
  try {
    const parsedData = JSON.parse(savedData);
    students = Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    students = [];
    saveToLocalStorage();
  }
}

function saveToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function getGrade(marks) {
  if (marks >= 90) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  if (marks >= 50) return "D";
  return "F";
}

function calculateStatistics() {
  const total = students.length;
  const average = total ? students.reduce((sum, student) => sum + Number(student.marks), 0) / total : 0;
  const highest = total ? Math.max(...students.map(student => Number(student.marks))) : 0;
  const courses = new Set(students.map(student => student.course.trim().toLowerCase()));

  document.getElementById("total-students").textContent = total;
  document.getElementById("average-marks").textContent = average.toFixed(1);
  document.getElementById("highest-marks").textContent = highest;
  document.getElementById("total-courses").textContent = courses.size;
}

function displayStudents() {
  const table = document.getElementById("student-table");
  const recentTable = document.getElementById("recent-table");
  table.innerHTML = "";
  recentTable.innerHTML = "";

  students.forEach((student, index) => {
    const initial = student.name.trim().charAt(0).toUpperCase();
    const row = `
      <tr>
        <td><span class="avatar">${escapeHTML(initial)}</span><span class="student-name">${escapeHTML(student.name)}</span></td>
        <td>${escapeHTML(student.id)}</td>
        <td>${escapeHTML(student.course)}</td>
        <td><strong>${Number(student.marks)}</strong> / 100</td>
        <td><span class="grade">${getGrade(Number(student.marks))}</span></td>
        <td><button class="delete-btn" data-delete-index="${index}" type="button">Delete</button></td>
      </tr>`;
    table.insertAdjacentHTML("beforeend", row);

    if (index < 5) {
      const recentRow = `
        <tr>
          <td><span class="avatar">${escapeHTML(initial)}</span><span class="student-name">${escapeHTML(student.name)}</span></td>
          <td>${escapeHTML(student.id)}</td>
          <td>${escapeHTML(student.course)}</td>
          <td><strong>${Number(student.marks)}</strong></td>
          <td><span class="grade">${getGrade(Number(student.marks))}</span></td>
        </tr>`;
      recentTable.insertAdjacentHTML("beforeend", recentRow);
    }
  });

  document.getElementById("records-empty").classList.toggle("hidden", students.length !== 0);
  document.getElementById("recent-empty").classList.toggle("hidden", students.length !== 0);
  document.getElementById("record-count").textContent = `Showing ${students.length} student${students.length === 1 ? "" : "s"}`;
  calculateStatistics();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function showMessage(message, type) {
  const box = document.getElementById("message");
  box.textContent = message;
  box.className = `message ${type}`;
  box.classList.remove("hidden");
  window.setTimeout(() => box.classList.add("hidden"), 3500);
}

function addStudent(event) {
  event.preventDefault();
  const id = document.getElementById("student-id").value.trim();
  const name = document.getElementById("student-name").value.trim();
  const course = document.getElementById("student-course").value.trim();
  const marksValue = document.getElementById("student-marks").value;
  const marks = Number(marksValue);

  if (!id || !name || !course || marksValue === "") {
    showMessage("Please fill in all fields.", "error");
    return;
  }
  if (students.some(student => student.id.toLowerCase() === id.toLowerCase())) {
    showMessage("This Student ID already exists. Please use a unique ID.", "error");
    return;
  }
  if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
    showMessage("Marks must be a number between 0 and 100.", "error");
    return;
  }

  students.push({ id, name, course, marks });
  saveToLocalStorage();
  displayStudents();
  document.getElementById("student-form").reset();
  showMessage("Student record added successfully!", "success");
}

function deleteStudent(index) {
  const student = students[index];
  if (!student) return;
  const confirmed = window.confirm(`Are you sure you want to delete ${student.name}'s record?`);
  if (!confirmed) return;

  students.splice(index, 1);
  saveToLocalStorage();
  displayStudents();
}

function showSection(sectionId) {
  document.querySelectorAll(".page-section").forEach(section => {
    section.classList.toggle("hidden", section.id !== sectionId);
  });
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.section === sectionId);
  });
  const titles = { dashboard: "Dashboard", "add-student": "Add Student", records: "Student Records" };
  document.getElementById("page-title").textContent = titles[sectionId] || "Dashboard";
}

document.getElementById("student-form").addEventListener("submit", addStudent);
document.getElementById("student-table").addEventListener("click", event => {
  const button = event.target.closest("[data-delete-index]");
  if (button) deleteStudent(Number(button.dataset.deleteIndex));
});
document.querySelectorAll("[data-section]").forEach(link => {
  link.addEventListener("click", () => showSection(link.dataset.section));
});
document.getElementById("add-from-records").addEventListener("click", () => {
  showSection("add-student");
  window.location.hash = "add-student";
});

loadFromLocalStorage();
displayStudents();
if (window.location.hash && document.getElementById(window.location.hash.slice(1))) {
  showSection(window.location.hash.slice(1));
}
