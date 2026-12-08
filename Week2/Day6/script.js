function calculateGrade() {
    let input = prompt("Enter your marks:");

    if (input === null || input.trim() === "") {
        alert("Please enter your marks!");
        return;
    }

    let marks = Number(input);

    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
        alert("Invalid marks!");
    } else if (marks >= 80) {
        alert("Excellent!");
    } else if (marks >= 60) {
        alert("Good!");
    } else if (marks >= 40) {
        alert("Pass!");
    } else {
        alert("Fail!");
    }
}
function checkEvenOdd() {
    let input = prompt("Enter a number:");

    if (input === null || input.trim() === "") {
        alert("Please enter a number!");
        return;
    }

    let number = Number(input);

    if (!Number.isInteger(number)) {
        alert("Please enter a valid whole number!");
    } else if (number % 2 === 0) {
        alert(number + " is an Even number.");
    } else {
        alert(number + " is an Odd number.");
    }
}
function calculateInterest() {
    let principalInput = prompt("Enter principal amount:");
    let rateInput = prompt("Enter annual interest rate:");
    let timeInput = prompt("Enter time in years:");

    if (
        principalInput === null ||
        rateInput === null ||
        timeInput === null ||
        principalInput.trim() === "" ||
        rateInput.trim() === "" ||
        timeInput.trim() === ""
    ) {
        alert("Please fill in all fields!");
        return;
    }

    let principal = Number(principalInput);
    let rate = Number(rateInput);
    let time = Number(timeInput);

    if (
        !Number.isFinite(principal) ||
        !Number.isFinite(rate) ||
        !Number.isFinite(time) ||
        principal <= 0 ||
        rate < 0 ||
        time <= 0
    ) {
        alert("Please enter valid values!");
        return;
    }

    let interest = (principal * rate * time) / 100;
    let totalAmount = principal + interest;

    alert(
        "Simple Interest: Rs. " + interest +
        "\nTotal Amount: Rs. " + totalAmount
    );
}