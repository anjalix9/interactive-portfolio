// ===== DOM Ready =====
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // 1️⃣ Dark Mode
    // =========================

    const darkToggle = document.getElementById("darkToggle");

    // Load saved preference
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
    }

    darkToggle.addEventListener("click", toggleDarkMode);

    function toggleDarkMode() {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("darkMode", "enabled");
        } else {
            localStorage.setItem("darkMode", "disabled");
        }
    }

    // =========================
    // 2️⃣ Show / Hide About
    // =========================

    window.toggleAbout = function () {
        const aboutText = document.getElementById("aboutText");
        aboutText.classList.toggle("hidden");

        if (aboutText.style.display === "none") {
            aboutText.style.display = "block";
        } else {
            aboutText.style.display = "none";
        }
    };

    // =========================
    // 3️⃣ Image Slider
    // =========================

    const slides = document.querySelectorAll(".slide");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");

    let currentIndex = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[index].classList.add("active");
    }

    nextBtn.addEventListener("click", function () {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    });

    prevBtn.addEventListener("click", function () {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(currentIndex);
    });

    // =========================
    // 4️⃣ To-Do List
    // =========================

  // =========================
// 4️⃣ To-Do List Advanced
// =========================

const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

loadTasks();

addTaskBtn.addEventListener("click", addTask);

function addTask() {
    if (taskInput.value.trim() === "") return;

    const task = {
        text: taskInput.value,
        completed: false
    };

    createTaskElement(task);
    saveTaskToStorage(task);

    taskInput.value = "";
}

function createTaskElement(task) {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
        li.classList.add("completed");
    }

    // Toggle completed
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        updateStorage();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
        updateStorage();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function saveTaskToStorage(task) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStorage() {
    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.childNodes[0].textContent,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => createTaskElement(task));
}

    // =========================
    // 5️⃣ Form Validation
    // =========================

    const form = document.getElementById("contactForm");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMessage = document.getElementById("successMessage");

    email.addEventListener("input", validateEmail);
    message.addEventListener("input", validateMessage);

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isEmailValid && isMessageValid) {
            successMessage.textContent = "Message sent successfully!";
            form.reset();
        }
    });

    function validateEmail() {
        if (!email.value.includes("@")) {
            emailError.textContent = "Enter valid email";
            return false;
        } else {
            emailError.textContent = "";
            return true;
        }
    }

    function validateMessage() {
        if (message.value.length < 10) {
            messageError.textContent = "Message must be at least 10 characters";
            return false;
        } else {
            messageError.textContent = "";
            return true;
        }
    }

});