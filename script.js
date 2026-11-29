/* ============================================
   SE310 Final Project - Student JavaScript File
   Contains 4 simple, working interactions
   ============================================ */

/* --------------------------------------------
   Interaction 1: Change Travel Tip on Click (index.html)
   -------------------------------------------- */
const tipButton = document.getElementById("tip-button");
const tipText = document.getElementById("tip-text");
let tipNumber = 1;

if (tipButton && tipText) {
  tipButton.addEventListener("click", function () {
    if (tipNumber === 1) {
      tipText.textContent = "Tip 2: Walk along the Jeddah Corniche around sunset to see King Fahd's Fountain.";
      tipNumber = 2;
    } else if (tipNumber === 2) {
      tipText.textContent = "Tip 3: Book Red Sea boat trips in the morning for the clearest water views.";
      tipNumber = 3;
    } else {
      tipText.textContent = "Tip 1: Visit Historic Al-Balad in the late afternoon to enjoy cooler weather and traditional markets.";
      tipNumber = 1;
    }
  });
}

/* --------------------------------------------
   Interaction 2: Highlight Section on Hover (about.html)
   -------------------------------------------- */
const highlightSection = document.getElementById("highlight-section");

if (highlightSection) {
  highlightSection.addEventListener("mouseenter", function () {
    highlightSection.style.backgroundColor = "#fff8dc";
  });

  highlightSection.addEventListener("mouseleave", function () {
    highlightSection.style.backgroundColor = "";
  });
}

/* --------------------------------------------
   Interaction 3: Show / Hide Tour Schedule (services.html)
   -------------------------------------------- */
const scheduleButton = document.getElementById("schedule-button");
const scheduleDetails = document.getElementById("schedule-details");

if (scheduleButton && scheduleDetails) {
  scheduleButton.addEventListener("click", function () {
    if (scheduleDetails.style.display === "block") {
      scheduleDetails.style.display = "none";
      scheduleButton.textContent = "Show Schedule Details";
    } else {
      scheduleDetails.style.display = "block";
      scheduleButton.textContent = "Hide Schedule Details";
    }
  });
}

/* --------------------------------------------
   Interaction 4: Form Validation & Alert (contact.html)
   -------------------------------------------- */
const bookingForm = document.getElementById("booking-form");
const formResult = document.getElementById("form-result");

if (bookingForm && formResult) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("visitor-name").value;
    const email = document.getElementById("visitor-email").value;
    const tour = document.getElementById("tour-choice").value;

    if (name === "" || email === "" || tour === "") {
      alert("Please fill in your name, email, and tour package.");
    } else {
      alert("Thank you, " + name + "! Your request for " + tour + " has been submitted.");
      formResult.textContent = "Request received for " + name + " (" + tour + "). Confirmation email: " + email;
      bookingForm.reset();
    }
  });
}