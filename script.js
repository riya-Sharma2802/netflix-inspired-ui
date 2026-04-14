// Select elements
const emailInput = document.querySelector(".email-box input");
const getStartedBtn = document.querySelector(".email-box button");

// Email validation function
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Handle button click
getStartedBtn.addEventListener("click", () => {
  const email = emailInput.value.trim();

  if (email === "") {
    alert("Please enter your email.");
    return;
  }

  if (!isValidEmail(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  // Simulating Netflix flow
  alert(`Welcome! Redirecting with email: ${email}`);

  // You can redirect to another page later
  // window.location.href = "signup.html";
});

// Handle Enter key press
emailInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getStartedBtn.click();
  }
});