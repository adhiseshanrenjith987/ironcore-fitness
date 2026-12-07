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

// Handle Trial Booking Form Submission with WhatsApp Redirect
const trialForm = document.getElementById('trialForm');
const formMessage = document.getElementById('formMessage');

trialForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const interest = document.getElementById('interest').value;
    const slot = document.getElementById('slot').value;

    const message = `Hi IronCore Fitness, I'm ${name} (${phone}). I'd like to book: ${interest} for the ${slot} slot.`;
    const whatsappURL = `https://wa.me/9207787543?text=${encodeURIComponent(message)}`;

    formMessage.textContent = `Thanks, ${name}! Redirecting you to WhatsApp to confirm your slot...`;
    window.open(whatsappURL, '_blank');
    trialForm.reset();
});