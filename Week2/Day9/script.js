const form = document.getElementById("registration");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");

const usernameError = document.getElementById("username-error");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const formSuccess = document.getElementById("form-success");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    formSuccess.textContent = "";

    let isValid = true;
    const nameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;

    if (nameValue === "") {
        usernameError.textContent = "Please enter your name.";
        isValid = false;
    } else if (nameValue.length < 3) {
        usernameError.textContent = "Name must be at least 3 characters.";
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailValue === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(emailValue)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (passwordValue === "") {
        passwordError.textContent = "Please enter a password.";
        isValid = false;
    } else if (passwordValue.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters.";
        isValid = false;
    } else if (!/[A-Z]/.test(passwordValue)) {
        passwordError.textContent = "Password must contain an uppercase letter.";
        isValid = false;
    } else if (!/[a-z]/.test(passwordValue)) {
        passwordError.textContent = "Password must contain a lowercase letter.";
        isValid = false;
    } else if (!/\d/.test(passwordValue)) {
        passwordError.textContent = "Password must contain a number.";
        isValid = false;
    } else if (!/[^A-Za-z0-9\s]/.test(passwordValue)) {
        passwordError.textContent = "Password must contain a special character.";
        isValid = false;
    }

    if (isValid) {
        formSuccess.textContent = "Account created successfully.";
        form.reset();
    }
});
