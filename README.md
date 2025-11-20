LOGIN & SIGNUP FORM WITH FORGOT PASSWORD FEATURE
OVERVIEW

This project is a simple web-based authentication UI built with HTML, CSS, and JavaScript. It allows users to:

Sign in with a username and password

Sign up with a username, password, and email

Open a forgot password modal to reset their password/email

This project is primarily for learning purposes and practicing form handling and DOM manipulation in JavaScript.

FEATURES

SIGN IN

Users can enter a username and password.

Displays a message if fields are empty.

Checks if the user is a member (dummy logic for practice).

SIGN UP

Users can register by entering a username, password, and email.

Validates that all fields are filled.

Displays a success message if registration is complete.

FORGOT PASSWORD MODAL

Clicking the "Forgot Password" button opens a modal.

Users can enter their email to reset the password.

Alerts the user if the email field is empty.

Form Toggle

Users can switch between sign-in and sign-up forms.

TECHNOLOGIES USED

HTML5 – Structure of the forms and modal

CSS3 – Styling and basic layout

JavaScript (Vanilla) – DOM manipulation, form validation, event handling

FOLDER STRUCTURE
project/
│
├─ index.html        # Main HTML file
├─ css/
│   └─ style.css     # Styles for forms and modal
├─ js/
│   └─ index.js      # JavaScript for form handling
└─ README.md         # Project documentation

HOW TO RUN

Clone or download the repository.

Open index.html in your browser.

Click Sign In or Sign Up to interact with the forms.

Click Forgot Password to open the reset modal.

USAGE NOTES

The authentication logic is dummy and does not connect to a backend.

The forgot password feature currently only alerts the user — it does not send emails.

All validation is handled on the client-side with JavaScript.

FUTURE IMPROVEMENTS

Connect the forms to a backend server for real authentication.

Store user data using localStorage or a database.

Add proper password validation (length, special characters).

Implement modal animations for a smoother user experience.

AUTHOR

Farhat Choudhary – Practice project for learning form handling and modals in JavaScript.