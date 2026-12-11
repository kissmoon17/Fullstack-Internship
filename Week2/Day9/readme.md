# Day 9 – Form Handling and Validation

## Topics Covered

- Handling form submissions using the `submit` event.
- Preventing default form submission using `event.preventDefault()`.
- Accessing input values using `.value`.
- Using `.trim()` to remove unnecessary whitespace.
- Validating username, email, and password fields.
- Using regular expressions (Regex) for email validation.
- Displaying error messages using JavaScript.
- Clearing previous validation messages.

## Registration Form Features

### Username Validation
- Username is required.
- Username must contain at least 3 characters.

### Email Validation
- Email is required.
- Email must follow a basic valid email format using Regex.

### Password Validation
- Password is required.
- Must contain at least 8 characters.
- Must include an uppercase letter.
- Must include a lowercase letter.
- Must include a number.
- Must include a special character.

### Additional Features
- Displays error messages when validation fails.
- Clears previous error messages on a new submission.
- Displays a success message in the console when all validations pass.

## Key Learning

JavaScript form validation helps check user input before accepting form data. Using conditions and regular expressions, we can ensure that users enter information in the expected format.

**Note:** Email Regex checks the email format but does not confirm whether the email address actually exists.

## Summary

On Day 9, I created a registration form and implemented client-side validation using JavaScript. I learned how to handle form submissions, validate different input fields, use Regex, and display error messages.