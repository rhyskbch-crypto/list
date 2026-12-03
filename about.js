
    const contactForm = document.getElementById("contact-form");
    const statusText = document.getElementById("form-status");

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      statusText.textContent = `Thanks, ${name}! Your message has been received.`;
      contactForm.reset();
    });