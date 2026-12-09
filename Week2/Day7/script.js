let students = [
    { name: "John", marks: 85 },
    { name: "Brishna", marks: 92 },
    { name: "Jack", marks: 65 },
    { name: "Sam", marks: 38 },
    { name: "Krishmon", marks: 76 }
];

function calculateGrade(marks) {
    if (marks >= 80) {
        return "A";
    } else if (marks >= 60) {
        return "B";
    } else if (marks >= 40) {
        return "C";
    } else {
        return "Fail";
    }
}

let studentList = document.getElementById("studentList");

students.forEach(function(student) {
    let grade = calculateGrade(student.marks);

    let studentCard = document.createElement("div");

    studentCard.className = "student-card";

    studentCard.innerHTML = `
        <h3>${student.name}</h3>
        <p>Marks: ${student.marks}</p>
        <p>Grade: ${grade}</p>
    `;

    studentList.appendChild(studentCard);
});

// Calculate total students
let total = students.length;

// Calculate total marks
let totalMarks = 0;

students.forEach(function(student) {
    totalMarks += student.marks;
});

// Calculate average
let average = totalMarks / total;

// Count passed and failed students
let passed = 0;
let failed = 0;

students.forEach(function(student) {
    if (student.marks >= 40) {
        passed++;
    } else {
        failed++;
    }
});

// Display summary
document.getElementById("totalStudents").textContent = total;
document.getElementById("averageMarks").textContent = average.toFixed(2);
document.getElementById("passedStudents").textContent = passed;
document.getElementById("failedStudents").textContent = failed;