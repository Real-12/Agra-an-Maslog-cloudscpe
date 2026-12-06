/* ==========================================
   MASLOG & AGRA-AN
   INFOGRAPHIC & LAYOUT STUDIO
   JAVASCRIPT
========================================== */


/* ==========================================
   1. SCREEN NAVIGATION
========================================== */


/* ==========================================
   1. SCREEN NAVIGATION
========================================== */

let currentScreen = 0;

// GO TO A SELECTED PAGE
function goToScreen(screenNumber) {

    if (screenNumber < 0 || screenNumber > 5) return;

    currentScreen = screenNumber;

    // HIDE ALL SCREENS
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    // SHOW SELECTED SCREEN
    const selectedScreen = document.getElementById("screen-" + screenNumber);

    if (selectedScreen) {
        selectedScreen.classList.add("active");
    }

    // KEEP FOOTER VISIBLE
    const footer = document.querySelector(".site-footer");

    if (footer) {
        footer.style.display = "block";
    }

    // UPDATE NAVIGATION BUTTONS
    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            Number(button.dataset.screen) === screenNumber
        );
    });

    // UPDATE STEP DOTS
    document.querySelectorAll(".step-dot").forEach((button, index) => {
        button.classList.toggle("active", index === screenNumber);
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// NEXT PAGE ARROW
function nextScreen() {
    if (currentScreen < 5) {
        goToScreen(currentScreen + 1);
    }
}

// PREVIOUS PAGE ARROW
function prevScreen() {
    if (currentScreen > 0) {
        goToScreen(currentScreen - 1);
    }
}


/* ==========================================
   2. LOGIN AND SIGN UP
========================================== */

let currentAuthMode = "login";
let currentUser = JSON.parse(localStorage.getItem("cloudSpaceUser")) || null;
function switchAuthMode(mode) {

    currentAuthMode = mode;

    const loginTab = document.getElementById("tabLogin");
    const signupTab = document.getElementById("tabSignup");
    const nameGroup = document.getElementById("nameFieldGroup");
    const nameInput = document.getElementById("authName");
    const submitButton = document.getElementById("authSubmitBtn");

    loginTab.classList.toggle("active", mode === "login");
    signupTab.classList.toggle("active", mode === "signup");

    nameGroup.style.display =
        mode === "signup" ? "block" : "none";

    nameInput.required = mode === "signup";

    submitButton.textContent =
        mode === "signup" ? "Create Account" : "Log in";
}

function submitAuth(event) {

    event.preventDefault();

    const email = document.getElementById("authEmail").value.trim();
    const name = document.getElementById("authName").value.trim();

    if (!email) {
        showToast("Please enter your email address.");
        return;
    }

    if (currentAuthMode === "signup" && !name) {
        showToast("Please enter your full name.");
        return;
    }

    currentUser = {
        name: currentAuthMode === "signup"
            ? name
            : email.split("@")[0],
        email: email
    };

    // SAVE USER IN BROWSER
    localStorage.setItem("cloudSpaceUser", JSON.stringify(currentUser));

    updateUserInterface();

    showToast(
        currentAuthMode === "signup"
            ? "Welcome! Your demo profile is ready."
            : "Welcome back!"
    );

    goToScreen(1);

    document.getElementById("authForm").reset();
}

/* ==========================================
   3. USER INTERFACE
========================================== */


function updateUserInterface() {
    const headerUsername = document.getElementById("headerUsername");
    const authButton = document.getElementById("authActionBtn");

    const name = currentUser ? currentUser.name : "Guest Visitor";

    if (headerUsername) {
        headerUsername.textContent = name;
    }

    if (authButton) {
        authButton.textContent = currentUser ? "Log Out" : "Log In";
    }
}
/* ==========================================
   4. PORTFOLIO PROJECT DATA

   ADD YOUR OWN IMAGE FILES HERE.
========================================== */

const projects = [

    {
        title: "illustration Example 01",
        category: "A4 Infographics",
        description: "Interested in a fun and creative birthday layout? This design features playful elements, personalized photos, and a cheerful greeting to make your special occasion memorable.",
        colors: "Original Project Colors",
        layout: "A4 Portrait Layout",
        type: "A4 Infographic",
        image: "images/a4-infographic-1.jpg",
        dimensions: "210 × 297 mm"
    },

    {
        title: "illustration Example 02",
        category: "A4 Infographics",
        description: "Looking for a simple yet elegant birthday layout? This design combines beautiful photographs, clean typography, and a minimalist style for a personalized birthday greeting.",
        colors: "Original Project Colors",
        layout: "A4 Portrait Layout",
        type: "A4 Infographic",
        image: "images/a4-infographic-2.jpg",
        dimensions: "210 × 297 mm"
    },

    {
        title: "illustration Example 03",
        category: "Long Infographics",
        description: "Interested in an informative and engaging layout? This long infographic presents the impact of different industries through organized information, creative illustrations, and a continuous visual flow.",
        colors: "Original Project Colors",
        layout: "Long Vertical Layout",
        type: "Long Infographic",
        image: "images/long-infographic-1.jpg",
        dimensions: "Extended Vertical Format"
    },

    {
        title: "illustration Example 04",
        category: "Long Infographics",
        description: "Looking for a creative and thought-provoking layout? This design combines architectural imagery, bold typography, and innovative ideas to present concepts about design, teamwork, and community development.",
        colors: "Original Project Colors",
        layout: "Long Vertical Layout",
        type: "Long Infographic",
        image: "images/long-infographic-2.jpg",
        dimensions: "Extended Vertical Format"
    }

];


/* ==========================================
   5. GENERATE PORTFOLIO CARDS

   SHOW THE COMPLETE IMAGE.
   DO NOT CROP THE INFOGRAPHIC.
========================================== */

function renderPortfolio() {

    const portfolioGrid =
        document.getElementById("portfolioGrid");

    if (!portfolioGrid) return;

    portfolioGrid.innerHTML = "";

    projects.forEach((project, index) => {

        const card = document.createElement("article");

        card.className = "portfolio-card";

        card.innerHTML = `

            <div class="card-visual"
                style="
                    min-height: 360px;
                    height: auto;
                    padding: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    overflow: hidden;
                ">

                <img
                    src="${project.image}"
                    alt="${project.title}"
                    style="
                        display: block;
                        max-width: 100%;
                        max-height: 420px;
                        width: auto;
                        height: auto;
                        object-fit: contain;
                        margin: auto;
                    "
                    onerror="
                        this.style.display='none';
                        this.nextElementSibling.style.display='flex';
                    "
                >

                <div class="image-placeholder"
                    style="
                        display: none;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        text-align: center;
                        min-height: 250px;
                    ">

                    <strong>YOUR INFOGRAPHIC</strong>
                    <span>Place your image in the images folder.</span>

                </div>

                <button class="plus-btn"
                    aria-label="View ${project.title}"
                    data-project="${index}">
                    +
                </button>

            </div>

            <div class="card-body">

                <div>
                    <h3>${project.title}</h3>

                    <p>${project.description}</p>
                </div>

                <div class="card-meta">

                    <span>${project.type}</span>

                    <span>PROJECT 0${index + 1}</span>

                </div>

            </div>

        `;

        portfolioGrid.appendChild(card);
    });

    portfolioGrid.querySelectorAll(".plus-btn").forEach(button => {

        button.addEventListener("click", () => {

            openProject(Number(button.dataset.project));

        });

    });
}


/* ==========================================
   6. PROJECT DETAILS MODAL

   DISPLAY THE COMPLETE INFOGRAPHIC
   WHEN CLIENTS CLICK THE PLUS BUTTON.
========================================== */

function openProject(index) {

    const project = projects[index];

    if (!project) return;

    document.getElementById("modalCategory").textContent =
        project.category;

    document.getElementById("modalTitle").textContent =
        project.title;

    document.getElementById("modalDesc").textContent =
        project.description;

    document.getElementById("modalSpecs").innerHTML = `

        <p><strong>Project Type:</strong> ${project.type}</p>

        <p><strong>Dimensions:</strong> ${project.dimensions}</p>

        <p><strong>Color Palette:</strong> ${project.colors}</p>

        <p><strong>Layout:</strong> ${project.layout}</p>

        <div style="
            width: 100%;
            max-height: 75vh;
            overflow-y: auto;
            display: flex;
            justify-content: center;
            background: #f5f2ed;
            padding: 15px;
            margin-top: 15px;
        ">

            <img
                src="${project.image}"
                alt="${project.title}"
                style="
                    display: block;
                    width: auto;
                    height: auto;
                    max-width: 100%;
                    max-height: none;
                    object-fit: contain;
                "
            >

        </div>

        <button class="btn-primary"
            style="margin-top: 15px;"
            onclick="viewProjectImage(${index})">

            View Full Image ↗

        </button>

    `;

    document.getElementById("projectModal")
        .classList.add("open");

    document.getElementById("modalCommissionBtn").onclick =
        function () {

            document.getElementById("serviceSelect").value =
                "Custom Multi-Deliverable Package";

            document.getElementById("projectNotes").value =
                "I am interested in a project similar to: " +
                project.title;

            forceCloseModal();

            goToScreen(5);

            showToast("Project added to your commission brief!");
        };
}

function viewProjectImage(index) {

    const project = projects[index];

    if (project) {
        window.open(project.image, "_blank");
    }
}

function closeModal(event) {

    if (event.target.id === "projectModal") {
        forceCloseModal();
    }
}

function forceCloseModal() {

    const modal = document.getElementById("projectModal");

    if (modal) {
        modal.classList.remove("open");
    }
}



/* ==========================================
   7. OUR WORKS SHOWCASE
   A4 AND LONG INFOGRAPHICS
========================================== */
const works = [
    {
        title: "Long Infographic 01",
        category: "Long Infographic",
        description: "An infographic presenting the impact of artificial intelligence on different industries and everyday life.",
        number: "01",
        format: "Long Format",
        dimensions: "800 × 2000 px",
        image: "images/long-infographics1.png"
    },
    {
        title: "Long Infographic 02",
        category: "Long Infographic",
        description: "A creative long-format infographic presenting information through visual storytelling.",
        number: "02",
        format: "Long Format",
        dimensions: "800 × 2000 px",
        image: "images/long-infographics2.png"
    },
    {
        title: "A4 Infographic 01",
        category: "A4 Infographic",
        description: "A clean and informative A4 infographic layout.",
        number: "05",
        format: "A4 Format",
        dimensions: "210 × 297 mm",
        image: "images/a4-infographic1.png"
    },
    {
        title: "A4 Infographic 02",
        category: "A4 Infographic",
        description: "A creative A4 infographic with organized information and visual elements.",
        number: "06",
        format: "A4 Format",
        dimensions: "210 × 297 mm",
        image: "images/a4-infographic2.png"
    }
];

let currentWork = 0;

/* DISPLAY COMPLETE INFOGRAPHIC */

function renderWork() {

    const frame = document.getElementById("worksFrame");

    if (!frame) return;

    const work = works[currentWork];

    frame.innerHTML = `

        <div class="work-mockup infographic-preview">

            <img
                src="${work.image}"
                alt="${work.title}"
                onerror="
                    this.style.display='none';
                    this.nextElementSibling.style.display='flex';
                "
            >

            <div class="image-placeholder">
                <strong>YOUR INFOGRAPHIC</strong>
                <span>Check your image filename and folder.</span>
            </div>

        </div>

        <div class="work-description">

            <span class="eyebrow">
                ${work.category}
            </span>

            <h2>${work.title}</h2>

            <p>${work.description}</p>

            <div class="work-stat-row">

                <div class="work-stat">
                    <strong>${work.number}</strong>
                    <span>Project Number</span>
                </div>

                <div class="work-stat">
                    <strong>${work.format}</strong>
                    <span>Format</span>
                </div>

            </div>

            <div class="work-details">
                <span>DIMENSIONS</span>
                <strong>${work.dimensions}</strong>
            </div>

            <p class="work-counter">
                ${currentWork + 1} / ${works.length}
            </p>

            <button class="btn-primary"
                onclick="viewFullInfographic()">
                View Full Infographic ↗
            </button>

        </div>

    `;
}

/* NEXT AND PREVIOUS INFOGRAPHICS */

function cycleWork(direction) {

    currentWork =
        (currentWork + direction + works.length) % works.length;

    renderWork();

    showToast(
        "Project " + (currentWork + 1) +
        " of " + works.length
    );
}

/* VIEW ORIGINAL IMAGE */

function viewFullInfographic() {

    const work = works[currentWork];

    window.open(work.image, "_blank");

}


/* OPEN ORIGINAL FULL-SIZE IMAGE */

function viewFullInfographic() {

    const work = works[currentWork];

    window.open(work.image, "_blank");
}


/* ==========================================
   8. SERVICE SELECTION
========================================== */

function selectService(serviceName) {

    const serviceSelect =
        document.getElementById("serviceSelect");

    if (!serviceSelect) return;

    serviceSelect.value = serviceName;

    goToScreen(5);

    document.getElementById("projectNotes").focus();

    showToast("Service selected: " + serviceName);
}


/* ==========================================
   9. COMMISSION FORM
========================================== */

let currentCommission = null;

function submitCommission(event) {

    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const service = document.getElementById("serviceSelect").value;
    const deadline = document.getElementById("deadlineInput").value;
    const notes = document.getElementById("projectNotes").value.trim();

    // CHECK REQUIRED FIELDS
    if (!name || !email || !service || !notes) {
        alert("Please complete all required fields.");
        return;
    }

    // SAVE COMMISSION DETAILS
    currentCommission = {
        name: name,
        email: email,
        service: service,
        deadline: deadline,
        details: notes
    };

    // SHOW CONFIRMATION MESSAGE
    alert("Your commission request has been recorded!");

    // CLEAR THE FORM
    document.getElementById("commissionForm").reset();

    // STAY ON THE CONTACTS PAGE
    goToScreen(5);
}
/* ==========================================
   10. COPY CONTACT INFORMATION
========================================== */

function copyText(text) {

    navigator.clipboard.writeText(text)
        .then(() => {

            showToast("Copied to clipboard!");

        })
        .catch(() => {

            showToast("Unable to copy. Please copy manually.");

        });

}


/* ==========================================
   11. TOAST NOTIFICATIONS
========================================== */

let toastTimeout;

function showToast(message) {

    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


/* ==========================================
   12. KEYBOARD NAVIGATION
========================================== */

document.addEventListener("keydown", function(event) {

    const tag = event.target.tagName;

    if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT"
    ) {
        return;
    }

    if (event.key === "ArrowRight") {
        nextScreen();
    }

    if (event.key === "ArrowLeft") {
        prevScreen();
    }

    if (event.key === "Escape") {
        forceCloseModal();
    }

});


/* ==========================================
   13. INITIALIZE WEBSITE
========================================== */

document.addEventListener("DOMContentLoaded", function() {

    renderPortfolio();

    renderWork();

    updateUserInterface();

    goToScreen(0);

    const deadline = document.getElementById("deadlineInput");

    if (deadline) {

        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        deadline.min = localDate;

    }

    console.log("Maslog & Agra-an Studio is ready!");

});

// =====================================
// NOTIFICATION DROPDOWN
// =====================================

const notificationBtn = document.getElementById("notificationBtn");
const notificationDropdown = document.getElementById("notificationDropdown");
const notificationCount = document.getElementById("notificationCount");
const markAllRead = document.getElementById("markAllRead");
const notificationEmpty = document.getElementById("notificationEmpty");

if (notificationBtn && notificationDropdown) {

  notificationBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    notificationDropdown.classList.toggle("show");
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".notification-wrapper")) {
      notificationDropdown.classList.remove("show");
    }
  });

  markAllRead.addEventListener("click", function () {
    document.querySelectorAll(".notification-item.unread")
      .forEach(item => item.classList.remove("unread"));

    notificationCount.textContent = "0";
    notificationCount.classList.add("hidden");
    notificationEmpty.classList.add("show");
  });

}
// UPDATE USERNAME IN HEADER
function updateHeaderUsername(username) {
  const headerUsername = document.getElementById("headerUsername");

  if (headerUsername) {
    headerUsername.textContent = username || "Guest Visitor";
  }
}
function handleHeaderAuth() {
    if (currentUser) {
        logoutUser();
    } else {
        goToScreen(0);
    }
}

function logoutUser() {

    currentUser = null;

    // REMOVE SAVED LOGIN
    localStorage.removeItem("cloudSpaceUser");

    updateUserInterface();

    goToScreen(0);

    showToast("You have successfully logged out.");
}
document.addEventListener("DOMContentLoaded", function () {
    updateUserInterface();
});

document.addEventListener("DOMContentLoaded", function () {

    // RESTORE SAVED USER
    currentUser = JSON.parse(localStorage.getItem("cloudSpaceUser")) || null;

    updateUserInterface();

    // ALWAYS START AT THE WELCOME SCREEN
    goToScreen(0);

});
