// Theme Toggle Logic (Working Light & Dark Mode)
const themeBtn = document.getElementById("theme-btn");
const themeIcon = document.getElementById("theme-icon");

// Check saved theme or system preference
if (localStorage.theme === 'light' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: light)').matches)) {
    document.documentElement.classList.remove('dark');
    themeIcon.className = "bx bx-moon text-xl text-blue-500";
} else {
    document.documentElement.classList.add('dark');
    themeIcon.className = "bx bx-sun text-xl text-amber-400";
}

themeBtn.addEventListener("click", () => {
    if (document.documentElement.classList.contains("dark")) {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
        themeIcon.className = "bx bx-moon text-xl text-blue-500";
        showToast("Switched to Light Mode", "info");
    } else {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
        themeIcon.className = "bx bx-sun text-xl text-amber-400";
        showToast("Switched to Dark Mode", "info");
    }
});

// State Management
let currentUser = JSON.parse(localStorage.getItem("fitpulse_user")) || null;
let workouts = JSON.parse(localStorage.getItem("fitpulse_workouts")) || [
    { id: 1, name: "Morning Jogging", detail: "45 Mins • 4.2 km", calories: 320 },
    { id: 2, name: "Strength Training", detail: "45 Mins • Gym Session", calories: 450 }
];
let waterIntake = parseFloat(localStorage.getItem("fitpulse_water")) || 1.5;

// DOM Elements
const landingPage = document.getElementById("landing-page");
const authPage = document.getElementById("auth-page");
const dashboardPage = document.getElementById("dashboard-page");

const guestActions = document.getElementById("guest-actions");
const userActions = document.getElementById("user-actions");
const navUserName = document.getElementById("nav-user-name");

// Toast Notification System
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    
    const bgColor = type === "success" ? "bg-emerald-600" : type === "error" ? "bg-red-600" : "bg-blue-600";
    toast.className = `${bgColor} text-white px-5 py-3 rounded-xl shadow-xl text-xs font-bold transition-all duration-300 transform translate-y-2 opacity-0`;
    toast.innerHTML = `<i class='bx bx-info-circle text-base'></i> ${message}`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove("translate-y-2", "opacity-0");
    }, 10);

    setTimeout(() => {
        toast.classList.add("opacity-0", "translate-y-2");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Router Logic
function navigateTo(pageId) {
    if (pageId === "dashboard") {
        if (!currentUser) {
            showToast("Please log in to view dashboard!", "error");
            landingPage.classList.add("hidden");
            authPage.classList.remove("hidden");
            dashboardPage.classList.add("hidden");
            return;
        }
        landingPage.classList.add("hidden");
        authPage.classList.add("hidden");
        dashboardPage.classList.remove("hidden");
        renderDashboard();
    } else if (pageId === "auth") {
        landingPage.classList.add("hidden");
        authPage.classList.remove("hidden");
        dashboardPage.classList.add("hidden");
    } else {
        landingPage.classList.remove("hidden");
        authPage.classList.add("hidden");
        dashboardPage.classList.add("hidden");
    }
}

// Header Auth State
function updateHeader() {
    if (currentUser) {
        guestActions.classList.add("hidden");
        userActions.classList.remove("hidden");
        userActions.classList.add("flex");
        navUserName.textContent = currentUser.name;
    } else {
        guestActions.classList.remove("hidden");
        userActions.classList.add("hidden");
    }
}

// Navigation Click Handlers
document.getElementById("logo-btn").addEventListener("click", () => { navigateTo("landing"); window.scrollTo({top:0, behavior:'smooth'}); });
document.getElementById("nav-home").addEventListener("click", () => navigateTo("landing"));
document.getElementById("nav-dash").addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("dashboard");
});
document.getElementById("nav-login-btn").addEventListener("click", () => navigateTo("auth"));
document.getElementById("nav-signup-btn").addEventListener("click", () => navigateTo("auth"));
document.getElementById("hero-start-btn").addEventListener("click", () => navigateTo("auth"));
document.getElementById("hero-demo-btn").addEventListener("click", () => {
    if (!currentUser) {
        currentUser = { name: "Guest Demo", email: "demo@fitpulse.app" };
        updateHeader();
    }
    navigateTo("dashboard");
    showToast("Loaded Demo Dashboard!", "info");
});

// Logout
document.getElementById("logout-btn").addEventListener("click", () => {
    currentUser = null;
    localStorage.removeItem("fitpulse_user");
    updateHeader();
    navigateTo("landing");
    showToast("Logged out successfully");
});

// BMI Calculator Tool Logic
const calcBmiBtn = document.getElementById("calc-bmi-btn");
if (calcBmiBtn) {
    calcBmiBtn.addEventListener("click", () => {
        const h = parseFloat(document.getElementById("bmi-height").value) / 100;
        const w = parseFloat(document.getElementById("bmi-weight").value);
        if (h > 0 && w > 0) {
            const bmi = (w / (h * h)).toFixed(1);
            document.getElementById("bmi-val").textContent = bmi;
            const statusEl = document.getElementById("bmi-status");
            
            if (bmi < 18.5) { statusEl.textContent = "Underweight"; statusEl.className = "text-xs font-bold text-yellow-500 mt-1 block"; }
            else if (bmi < 24.9) { statusEl.textContent = "Normal Weight (Healthy)"; statusEl.className = "text-xs font-bold text-emerald-500 mt-1 block"; }
            else { statusEl.textContent = "Overweight"; statusEl.className = "text-xs font-bold text-red-500 mt-1 block"; }
            
            document.getElementById("bmi-result").classList.remove("hidden");
        } else {
            showToast("Please enter valid height & weight!", "error");
        }
    });
}

// Contact Form Handler
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Thank you! Your message has been sent.", "success");
        contactForm.reset();
    });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenuIcon = document.getElementById("mobile-menu-icon");
const mobileMenu = document.getElementById("mobile-menu");

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
        mobileMenuIcon.className = mobileMenu.classList.contains("hidden") ? "bx bx-menu" : "bx bx-x";
    });

    document.getElementById("mobile-nav-dash").addEventListener("click", (e) => {
        e.preventDefault();
        mobileMenu.classList.add("hidden");
        navigateTo("dashboard");
    });
    document.getElementById("mobile-login-btn").addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        navigateTo("auth");
    });
    document.getElementById("mobile-signup-btn").addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        navigateTo("auth");
    });
}

// Auth Form Logic
let isSignUpMode = false;
const authTitle = document.getElementById("auth-title");
const nameGroup = document.getElementById("name-group");
const confirmPassGroup = document.getElementById("confirm-pass-group");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const switchAuthMode = document.getElementById("switch-auth-mode");
const switchText = document.getElementById("switch-text");
const authError = document.getElementById("auth-error");

switchAuthMode.addEventListener("click", (e) => {
    e.preventDefault();
    isSignUpMode = !isSignUpMode;
    authError.textContent = "";

    if (isSignUpMode) {
        authTitle.textContent = "Create Account 🚀";
        nameGroup.classList.remove("hidden");
        confirmPassGroup.classList.remove("hidden");
        authSubmitBtn.textContent = "Register Account";
        switchText.textContent = "Already have an account?";
        switchAuthMode.textContent = "Log In";
    } else {
        authTitle.textContent = "Welcome Back 👋";
        nameGroup.classList.add("hidden");
        confirmPassGroup.classList.add("hidden");
        authSubmitBtn.textContent = "Login Now";
        switchText.textContent = "Don't have an account?";
        switchAuthMode.textContent = "Sign Up";
    }
});

document.getElementById("auth-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email-input").value;
    const pass = document.getElementById("pass-input").value;
    const fullname = document.getElementById("fullname-input").value;
    const confirmPass = document.getElementById("confirm-pass-input").value;

    if (isSignUpMode) {
        if (!fullname) {
            authError.textContent = "Please enter your full name";
            return;
        }
        if (pass !== confirmPass) {
            authError.textContent = "Passwords do not match!";
            return;
        }
        currentUser = { name: fullname, email: email };
        showToast("Account created successfully!");
    } else {
        currentUser = { name: email.split("@")[0], email: email };
        showToast("Logged in successfully!");
    }

    localStorage.setItem("fitpulse_user", JSON.stringify(currentUser));
    updateHeader();
    navigateTo("dashboard");
});

// Dashboard Render
function renderDashboard() {
    const dashUserName = document.getElementById("dash-user-display");
    dashUserName.textContent = currentUser ? currentUser.name : "Athlete";

    const waterVal = document.getElementById("water-intake-val");
    waterVal.textContent = waterIntake.toFixed(2);

    const workoutList = document.getElementById("workout-list");
    workoutList.innerHTML = "";

    let totalCal = 0;

    workouts.forEach((w) => {
        totalCal += parseInt(w.calories);
        const card = document.createElement("div");
        card.className = "p-4 bg-white dark:bg-[#0c1427] border border-slate-200 dark:border-slate-800 rounded-xl flex justify-between items-center shadow-sm hover:-translate-y-1 transition-transform";
        card.innerHTML = `
            <div>
                <h4 class="font-bold text-sm text-slate-900 dark:text-white">${w.name}</h4>
                <p class="text-xs text-slate-500 dark:text-slate-400">${w.detail}</p>
            </div>
            <div class="flex items-center gap-3">
                <span class="text-xs font-bold text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">+${w.calories} kcal</span>
                <button onclick="deleteWorkout(${w.id})" class="text-slate-400 hover:text-red-500 text-base transition-colors"><i class='bx bx-trash'></i></button>
            </div>
        `;
        workoutList.appendChild(card);
    });

    document.getElementById("total-calories").textContent = totalCal.toLocaleString();
}

// Water Intake
document.getElementById("add-water-btn").addEventListener("click", () => {
    waterIntake += 0.25;
    localStorage.setItem("fitpulse_water", waterIntake);
    renderDashboard();
    showToast("Added 250ml water glass!", "info");
});

// Add Workout
document.getElementById("workout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("workout-name").value;
    const detail = document.getElementById("workout-detail").value;
    const calories = parseInt(document.getElementById("workout-calories").value);

    const newWorkout = { id: Date.now(), name, detail, calories };
    workouts.unshift(newWorkout);
    localStorage.setItem("fitpulse_workouts", JSON.stringify(workouts));

    renderDashboard();
    showToast("Workout activity added!");
    e.target.reset();
});

// Delete Workout
window.deleteWorkout = function(id) {
    workouts = workouts.filter(w => w.id !== id);
    localStorage.setItem("fitpulse_workouts", JSON.stringify(workouts));
    renderDashboard();
    showToast("Workout removed", "info");
};

// Init
updateHeader();