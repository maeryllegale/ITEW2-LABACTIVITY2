let students = [];

function addStudent(event) {
  event.preventDefault();

  let name = document.getElementById("studentName").value;
  let course = document.getElementById("section").value;

  let prelim = document.getElementById("prelimGrade").value;
  let midterm = document.getElementById("midtermGrade").value;
  let finals = document.getElementById("finalsGrade").value;

  // convert grades into numbers
  prelim = Number(prelim);
  midterm = Number(midterm);
  finals = Number(finals);

  // check if the details are valid
  if (
    name.trim() === "" ||
    course.trim() === "" ||
    document.getElementById("prelimGrade").value === "" ||
    document.getElementById("midtermGrade").value === "" ||
    document.getElementById("finalsGrade").value === "" ||
    isNaN(prelim) ||
    isNaN(midterm) ||
    isNaN(finals) ||
    prelim < 0 ||
    prelim > 100 ||
    midterm < 0 ||
    midterm > 100 ||
    finals < 0 ||
    finals > 100
  ) {
    alert("Invalid student details.");
    return;
  }

  // create a student object
  let student = {
    name: name.trim().toUpperCase(),
    course: course.trim(),
    prelim: prelim,
    midterm: midterm,
    finals: finals,

    // compute final grade
    computeGrade: function () {
      return this.prelim * 0.3 + this.midterm * 0.3 + this.finals * 0.4;
    },

    // get remarks
    getRemarks: function () {
      if (this.computeGrade() >= 60) {
        return "PASSED";
      } else {
        return "FAILED";
      }
    },
  };

  // add student to the array
  students.push(student);

  displayStudents();

  // Clear input fields
  document.getElementById("RecordTracker").reset();
  document.getElementById("studentName").focus();
}

// display Student Records
function displayStudents() {
  let table = document.getElementById("studentTable");
  table.innerHTML = "";

  let totalGrade = 0;

  for (let i = 0; i < students.length; i++) {
    let student = students[i];

    let grade = student.computeGrade();

    totalGrade = totalGrade + grade;

    table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.course}</td>
                <td>${student.prelim.toFixed(2)}</td>
                <td>${student.midterm.toFixed(2)}</td>
                <td>${student.finals.toFixed(2)}</td>
                <td>${grade.toFixed(2)}</td>
                <td>${student.getRemarks()}</td>
            </tr>
        `;
  }

  // compute class average
  let average = 0;

  if (students.length > 0) {
    average = totalGrade / students.length;
  }

  // update
  document.getElementById("totalStudents").textContent = students.length;
  document.getElementById("classAverage").textContent = average.toFixed(2);
}

// clear all 
function clearAll() {
let answer = confirm("Are you sure you want to clear all student records?");

    if (answer == true) {
        students = [];

  document.getElementById("RecordTracker").reset();
  document.getElementById("studentTable").innerHTML = "";

  document.getElementById("totalStudents").textContent = "0";
  document.getElementById("classAverage").textContent = "0.00";

  document.getElementById("studentName").focus();
}
}

// button Events
document.getElementById("RecordTracker").addEventListener("submit", addStudent);
document.getElementById("clearAll").addEventListener("click", clearAll);
