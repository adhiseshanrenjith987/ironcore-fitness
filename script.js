// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Auto-fill selected plan into the booking form
function selectPlan(planName) {
    const interestDropdown = document.getElementById('interest');
    interestDropdown.value = planName;
}

// Handle Trial Booking Form Submission
const trialForm = document.getElementById('trialForm');
const formMessage = document.getElementById('formMessage');

trialForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('fullName').value.trim();
    const interest = document.getElementById('interest').value;
    const slot = document.getElementById('slot').value;

    formMessage.textContent = `Thanks, ${name}! Your request for "${interest}" (${slot}) is confirmed. Our desk will call you shortly.`;
    trialForm.reset();
});