
// sign up => signup-username, signup-password, signup-email,


// sign in and sign up buttons should click and let the user enter their username and password
// signInButton.document.addeventlistener
// if the user is a current user sign in =>else sign up
// enter the username  password
//  if the username & password matches allow else please enter a valid username
// Sign in button 
// if both username and password are correct the user can sign in else signup if new user
// if the user forgot the password enter new password

// SIGN UP
// enter username,password and email here
// if username ,password, email not valid =>not valid else sign up

//  write all the queryselectors here
// SIGN-IN
const signInButton = document.querySelector('.sign-in__button');
const signupBtnTop = document.querySelector('.sign-up__button');

const signInForm = document.querySelector('.sign-in-form');
const signUpForm = document.querySelector('.sign-up-form');

const inputFieldUsername = document.getElementById('input__field-username');
const inputFieldPassword = document.getElementById('input__field-password');
const signInBtn = document.querySelector('.sign__in__button');

// SIGN UP
const inputSignupUsername = document.getElementById('signup-username');
const inputSignupPassword = document.getElementById('signup-password');
const inputSignupEmail = document.getElementById('signup-email');
const signupButton = document.querySelector('.sign__up__button');

// FORGOT PASSWORD
const formPassword = document.querySelector(".forgot__password");
const forgetForm = document.querySelector('.forgot__form');
const inputEmailReset = document.getElementById('forgot-email');
const resetPasswordBtn = document.querySelector('.reset__button');
const forgotBtn = document.getElementById("form_btn");



// SIGN IN
// sign in => sign-in__button, sign-up__button, 
signInButton.addEventListener("click", () => {
signInForm.style.display = "block";
signUpForm.style.display = "none";
});

signupBtnTop.addEventListener("click", () => {
    signUpForm.style.display = "block";
    signInForm.style.display = "none";
});


// input__field-username, input__field-password, 
signInBtn.addEventListener("click", (e) => {
e.preventDefault();
console.log("Click detected");
    const username = inputFieldUsername.value.trim();
    const password = inputFieldPassword.value.trim();

   if (!username || !password) {
    console.log("Please fill all fields");
    return;
} 

console.log("Logging in..")
const member = false;
if (!member) {
    alert("Please sign up")
} else {
    console.log("You are a member");
}
});



// SIGN UP
signupButton.addEventListener("click", (e) => {
e.preventDefault();
console.log('click detected');


const signUpUsername = inputSignupUsername.value.trim();
const signUpPassword = inputSignupPassword.value.trim();
const signUpEmail = inputSignupEmail.value.trim();

if (!signUpUsername || !signUpPassword || !signUpEmail) {
    alert("Please fill out the fields");
} else {
    alert("Successfully signed up");
   
}
});

// FORGOT PASSWORD MODAL

forgotBtn.addEventListener("click", () => {
    forgetForm.style.display = "block";
    signInForm.style.display = "none";
});


resetPasswordBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const email = inputEmailReset.value.trim();

    if(!email) {
        alert("Please enter your email")
    } else {
     alert(" Reset successful");    
    }
        });


formPassword.addEventListener("click", (e) => {
  e.preventDefault();
  console.log("Reset password");  
})







