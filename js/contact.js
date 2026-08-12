/* ============================================================
   PORTFOLIO - CONTACT FORM VALIDATION
   Handles: frontend validation, error messages,
   animated success/error feedback
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Grab form fields
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const alertBox = document.getElementById('formAlert');

  /* ==================== VALIDATION HELPERS ==================== */
  // Validate a single field and show/hide its error message
  function validateField(input) {
    const value = input.value.trim();
    const errorEl = document.querySelector(`[data-error-for="${input.id}"]`);
    let isValid = true;

    // Clear previous error state
    input.classList.remove('invalid');
    errorEl.textContent = '';

    if (value === '') {
      isValid = false;
      errorEl.textContent = `${label(input)} is required.`;
    } else if (input.id === 'email' && !isValidEmail(value)) {
      isValid = false;
      errorEl.textContent = 'Please enter a valid email address.';
    } else if (input.id === 'message' && value.length < 10) {
      isValid = false;
      errorEl.textContent = 'Message must be at least 10 characters.';
    }

    if (!isValid) {
      input.classList.add('invalid');
    }

    return isValid;
  }

  // Get a human-friendly label for a field
  function label(input) {
    const labels = {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
    };
    return labels[input.id] || 'Field';
  }

  // Simple email regex check
  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  /* ==================== LIVE VALIDATION ==================== */
  // Validate on blur (when user leaves a field)
  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    // Clear error as the user types
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) {
        validateField(input);
      }
    });
  });

  /* ==================== SHOW ALERT MESSAGE ==================== */
  // Display animated success or error message
  function showAlert(type, message) {
    alertBox.className = 'form-alert';
    alertBox.textContent = message;

    // Add success/error class for styling
    // Use a small timeout so the class transition can apply
    requestAnimationFrame(() => {
      alertBox.classList.add(type);
    });

    // Auto-hide success message after 6 seconds
    if (type === 'success') {
      setTimeout(() => {
        alertBox.classList.remove(type);
        alertBox.textContent = '';
      }, 6000);
    }
  }

  /* ==================== SUBMIT HANDLER ==================== */
  form.addEventListener('submit', (e) => {
    // Prevent default page reload
    e.preventDefault();

    // Validate all fields
    const nameOk = validateField(nameInput);
    const emailOk = validateField(emailInput);
    const subjectOk = validateField(subjectInput);
    const messageOk = validateField(messageInput);

    // If all valid, show success (demonstration)
    if (nameOk && emailOk && subjectOk && messageOk) {
      showAlert('success', '✓ Message sent successfully! I will get back to you soon.');
      // Reset the form
      form.reset();
    } else {
      // Show error message and focus first invalid field
      showAlert('error', 'Please fix the errors highlighted above before submitting.');
      const firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
    }
  });
});
