// === TAB SWITCHING ===
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const switchToLogin = document.getElementById("switchToLogin");
const switchToSignup = document.getElementById("switchToSignup");


function showLogin() {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
}


function showSignup() {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
}


loginTab.addEventListener("click", showLogin);
signupTab.addEventListener("click", showSignup);
if (switchToLogin) switchToLogin.addEventListener("click", e => { e.preventDefault(); showLogin(); });
if (switchToSignup) switchToSignup.addEventListener("click", e => { e.preventDefault(); showSignup(); });

// === FORM ELEMENTS ===
const loginEmail = loginForm.querySelector("input[type='email']");
const loginPassword = loginForm.querySelector("input[type='password']");
const loginBtn = loginForm.querySelector("button[type='submit']");
const loginStatus = document.createElement("div");


if (!loginForm.querySelector(".auth-status")) {
    loginStatus.className = "auth-status";
    loginForm.insertBefore(loginStatus, loginForm.firstChild);
}

const signupFullName = signupForm.querySelector("input[placeholder='Full Name']");
const signupEmail = signupForm.querySelector("input[type='email']");
const signupPassword = signupForm.querySelector("input[type='password']");
const signupBtn = signupForm.querySelector("button[type='submit']");
const signupStatus = document.getElementById("signupStatus");

// === HELPER FUNCTIONS ===
function showLoginStatus(message, success = true) {
    loginStatus.textContent = message;
    loginStatus.style.backgroundColor = success ? "#e6ffed" : "#ffe6e6";
    loginStatus.style.color = success ? "#00701b" : "#cc0000";
    loginStatus.style.border = success ? "1px solid #c8e6c9" : "1px solid #f9c7c7";
    loginStatus.style.padding = "8px";
    loginStatus.style.borderRadius = "5px";
    loginStatus.style.marginBottom = "10px";
}

function showSignupStatus(message, success = true) {
    signupStatus.textContent = message;
    signupStatus.style.backgroundColor = success ? "#e6ffed" : "#ffe6e6";
    signupStatus.style.color = success ? "#00701b" : "#cc0000";
    signupStatus.style.border = success ? "1px solid #c8e6c9" : "1px solid #f9c7c7";
    signupStatus.style.padding = "8px";
    signupStatus.style.borderRadius = "5px";
    signupStatus.style.marginBottom = "10px";
}


function validateEmail(email) {
    const emailRegex = /^[a-z0-9._%+-]+@gmail\.com$/;
    return emailRegex.test(email);
}


function validatePassword(password) {
    const passRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])(?=.*[A-Z]).{12,}$/;
    return passRegex.test(password);
}

// === SIGNUP ===
signupBtn.addEventListener("click", e => {
    e.preventDefault();

    const fullName = signupFullName.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value.trim();

    if (!fullName || !email || !password) {
        showSignupStatus("❌ Please fill in all fields", false);
        return;
    }

    const nameParts = fullName.split(" ");
    if (nameParts.length < 2) {
        showSignupStatus("❌ Please enter both first name and surname", false);
        return;
    }


    if (/[A-Z]/.test(email)) {
        showSignupStatus("❌ Email should be all lowercase", false);
        return;
    }

    if (!validateEmail(email)) {
        showSignupStatus("❌ Invalid email. Must be a Gmail ending with .com", false);
        return;
    }

    if (!validatePassword(password)) {
        showSignupStatus("❌ Password must be at least 8 characters, include a number and special character", false);
        return;
    }


    const user = { firstName: nameParts[0], surname: nameParts.slice(1).join(" "), email, password };
    localStorage.setItem("tasklyUser", JSON.stringify(user));
    showSignupStatus("✅ Account created successfully!", true);
    showLogin();
});

// === LOGIN ===
loginBtn.addEventListener("click", e => {
    e.preventDefault();

    const email = loginEmail.value.trim().toLowerCase();
    const password = loginPassword.value.trim();

    if (!email || !password) {
        showLoginStatus("❌ Please enter email and password", false);
        return;
    }

    const storedUser = JSON.parse(localStorage.getItem("tasklyUser"));
    if (!storedUser) {
        showLoginStatus("❌ No account found. Please sign up first.", false);
        return;
    }

    if (storedUser.email !== email || storedUser.password !== password) {
        showLoginStatus("❌ Incorrect email or password", false);
        return;
    }

    showLoginStatus(`✅ Welcome back, ${storedUser.firstName}!`, true);
    // Redirect to main app page here
});

