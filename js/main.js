// SecureAiNext interactions: mobile navigation, reveal animation, and form feedback.
// These first lookups are shared by the menu toggle logic.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Keep the mobile menu behavior simple and accessible.
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Reveal cards and sections as they enter the viewport.
const revealItems = document.querySelectorAll(".fade-up");
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach(item => revealObserver.observe(item));

// Each password checkbox only controls the field inside its own form row.
document.querySelectorAll("[data-password-toggle]").forEach(checkbox => {
  checkbox.addEventListener("change", () => {
    const passwordField = checkbox.closest(".password-field");
    const passwordInput = passwordField ? passwordField.querySelector("input") : null;

    if (!passwordInput) {
      return;
    }

    passwordInput.type = checkbox.checked ? "text" : "password";
  });
});

// These small helpers keep the password checks readable inside the form submit handler.
const passwordHasNumber = password => /\d/.test(password);
const passwordHasSpecialCharacter = password => /[^A-Za-z0-9]/.test(password);

// Keep the password rule in one place so both forms behave consistently.
const getPasswordError = password => {
  if (!passwordHasNumber(password) || !passwordHasSpecialCharacter(password)) {
    return "Password must include at least one number and one special character.";
  }
  return "";
};

// Demo forms validate input and show friendly inline feedback without sending data anywhere.
document.querySelectorAll("[data-demo-form]").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = form.querySelector(".form-message");
    const password = form.querySelector("[data-password-role='primary']");
    const confirmPassword = form.querySelector("[data-password-role='confirm']");

    if (message) {
      message.classList.remove("error");
    }

    if (password) {
      const passwordError = getPasswordError(password.value);
      if (passwordError) {
        if (message) {
          message.textContent = passwordError;
          message.classList.add("error");
        }
        password.focus();
        return;
      }
    }

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      if (message) {
        message.textContent = "Passwords do not match. Please check the confirm password section.";
        message.classList.add("error");
      }
      confirmPassword.focus();
      return;
    }

    if (message) {
      message.textContent = "Thank you. Your SecureAiNext request has been prepared for review.";
    }
    form.reset();
  });
});

// If auth switch buttons are present later, this keeps the panel toggle reusable.
const switchButtons = document.querySelectorAll("[data-auth-switch]");
switchButtons.forEach(button => {
  button.addEventListener("click", () => {
    const target = button.dataset.authSwitch;
    document.querySelectorAll("[data-auth-panel]").forEach(panel => {
      panel.hidden = panel.dataset.authPanel !== target;
    });
    switchButtons.forEach(item => item.classList.toggle("active", item === button));
  });
});
