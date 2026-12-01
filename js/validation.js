// Shelfie - contact form validation
const form = document.getElementById('contactForm');
const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(field, text) {
  field.nextElementSibling.textContent = text;
  if (text) field.focus();
}
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, email, message } = form.elements;
    [name, email, message].forEach(f => showError(f, ''));
    if (name.value.trim().length < 3) return showError(name, 'Enter your full name');
    if (!emailRule.test(email.value.trim())) return showError(email, 'Enter a valid email');
    if (message.value.trim().length < 10) return showError(message, 'Minimum 10 characters');
    form.reset();
    document.getElementById('formMsg').textContent = 'Thank you! We will reply soon.';
  });
}
