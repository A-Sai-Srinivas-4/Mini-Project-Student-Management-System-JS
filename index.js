/**
 * ----------------------------------------------
 *  STUDENT MANAGEMENT SYSTEM (Professional Version)
 * ----------------------------------------------
 * Features:
 * - Add Student
 * - Validate Data
 * - Filter by score
 * - Calculate average
 * - Find topper
 * - Generate reports
 * - Update/Delete students
 * - ID generator using closures
 */

let studentsList = [];

/* -----------------------------------------------------
 * ID GENERATOR (CLOSURE)
 * ----------------------------------------------------- */
function createIdGenerator() {
  let id = 0;
  return function () {
    return ++id;
  };
}

const generateId = createIdGenerator();

/* -----------------------------------------------------
 * VALIDATION
 * ----------------------------------------------------- */
/**
 * Validates a student object.
 * @param {Object} data
 * @throws Error if invalid
 */
function validateStudent(data) {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid student data.");
  }

  const { name, marks } = data;

  if (!name || String(name).trim() === "") {
    throw new Error("Name is required.");
  }

  if (marks === undefined || marks === null || marks === "") {
    throw new Error("Marks are required.");
  }

  const marksNum = Number(marks);
  if (!Number.isFinite(marksNum)) {
    throw new Error("Marks must be a valid number.");
  }

  if (marksNum < 0 || marksNum > 100) {
    throw new Error("Marks must be between 0 and 100.");
  }

  return true;
}

/* -----------------------------------------------------
 * ADD STUDENT
 * ----------------------------------------------------- */
/**
 * Adds a student to the list.
 * @param {Object} student
 * @returns {Object} newStudent
 */
function addStudent(student) {
  validateStudent(student);

  const newStudent = {
    id: generateId(),
    name: String(student.name).trim(),
    marks: Number(student.marks),
  };

  studentsList.push(newStudent);
  return newStudent;
}

/* -----------------------------------------------------
 * FILTERS & METRICS
 * ----------------------------------------------------- */
function getHighScorers() {
  return studentsList.filter((s) => s.marks >= 80);
}

function getFailedStudents() {
  return studentsList.filter((s) => s.marks < 40);
}

function calculateAverage() {
  if (studentsList.length === 0) return 0;

  const total = studentsList.reduce((sum, s) => sum + s.marks, 0);
  return Number((total / studentsList.length).toFixed(2));
}

function findTopper() {
  if (studentsList.length === 0) return null;

  return studentsList.reduce((best, s) => (s.marks > best.marks ? s : best));
}

/* -----------------------------------------------------
 * UPDATE STUDENT
 * ----------------------------------------------------- */
/**
 * Updates a student by ID.
 */
function updateStudent(id, updates) {
  const index = studentsList.findIndex((s) => s.id === id);
  if (index === -1) throw new Error("Student not found.");

  const updatedStudent = {
    ...studentsList[index],
    ...updates,
  };

  validateStudent(updatedStudent);
  updatedStudent.marks = Number(updatedStudent.marks);

  studentsList[index] = updatedStudent;
  return updatedStudent;
}

/* -----------------------------------------------------
 * DELETE STUDENT
 * ----------------------------------------------------- */
function deleteStudent(id) {
  const index = studentsList.findIndex((s) => s.id === id);
  if (index === -1) throw new Error("Student not found.");

  const removed = studentsList[index];
  studentsList.splice(index, 1);
  return removed;
}

/* -----------------------------------------------------
 * REPORT GENERATOR
 * ----------------------------------------------------- */
function generateReport() {
  return {
    totalStudents: studentsList.length,
    students: [...studentsList],
    averageMarks: calculateAverage(),
    topper: findTopper(),
    highScorers: getHighScorers(),
    failedStudents: getFailedStudents(),
  };
}

/* -----------------------------------------------------
 * TEST DATA
 * ----------------------------------------------------- */
const sampleStudents = [
  { name: "John", marks: 90 },
  { name: "Jane", marks: 80 },
  { name: "Jack", marks: 70 },
  { name: "Jill", marks: 60 },
  { name: "Joe", marks: 30 },
];

// Add sample students
for (const student of sampleStudents) {
  addStudent(student);
}

// Update example:
// updateStudent(1, { marks: 100 });

// Delete example:
// deleteStudent(3);

console.log("STUDENT REPORT:", generateReport());
