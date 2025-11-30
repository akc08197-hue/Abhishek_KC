// success.js - Booking form validation + redirect to success page

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("booking-form");
  if (!form) return; // only run on booking.html

  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const date = document.getElementById("appointmentDate");
  const reason = document.getElementById("reason");
  const agree = document.getElementById("agree");
  const successMessage = document.getElementById("form-success");

  const errors = {
    fullName: document.getElementById("fullName-error"),
    email: document.getElementById("email-error"),
    phone: document.getElementById("phone-error"),
    date: document.getElementById("date-error"),
    reason: document.getElementById("reason-error"),
    agree: document.getElementById("agree-error")
  };

  function clearErrors() {
    for (let key in errors) {
      if (errors[key]) {
        errors[key].textContent = "";
      }
    }
    if (successMessage) {
      successMessage.textContent = "";
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 6;
  }

  function isFutureOrToday(selectedDate) {
    if (!selectedDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(selectedDate);
    return chosen >= today;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop normal submit
    clearErrors();

    let valid = true;

    // Full name
    if (!fullName.value.trim()) {
      errors.fullName.textContent = "Full name is required.";
      valid = false;
    }

    // Email
    if (!email.value.trim()) {
      errors.email.textContent = "Email is required.";
      valid = false;
    } else if (!isValidEmail(email.value.trim())) {
      errors.email.textContent = "Please enter a valid email address.";
      valid = false;
    }

    // Phone
    if (!phone.value.trim()) {
      errors.phone.textContent = "Phone number is required.";
      valid = false;
    } else if (!isValidPhone(phone.value.trim())) {
      errors.phone.textContent = "Please enter a valid phone number.";
      valid = false;
    }

    // Date
    if (!date.value) {
      errors.date.textContent = "Please select a preferred date.";
      valid = false;
    } else if (!isFutureOrToday(date.value)) {
      errors.date.textContent = "Date must be today or later.";
      valid = false;
    }

    // Reason
    if (!reason.value) {
      errors.reason.textContent = "Please select a reason for your visit.";
      valid = false;
    }

    // Agree
    if (!agree.checked) {
      errors.agree.textContent = "You must agree before submitting.";
      valid = false;
    }

    if (valid) {
      // optional: reset (we are leaving the page anyway)
      form.reset();

      // redirect to success page (same folder)
      window.location.href = "success_booking.html";
    }
  });
});
