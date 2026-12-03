
    const contactForm = document.getElementById("contact-form");
    const statusText = document.getElementById("form-status");

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const topic = document.getElementById("topic").value;
      const message = document.getElementById("message").value.trim();

      statusText.className = "form-status";

      if (!name || !email || !message) {
        statusText.textContent = "Please fill in your name, email address, and message.";
        statusText.classList.add("error");
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        statusText.textContent = "Please enter a valid email address.";
        statusText.classList.add("error");
        return;
      }

      statusText.textContent = `Thanks, ${name}! Your "${topic}" message has been sent.`;
      statusText.classList.add("success");
      contactForm.reset();
    });

    contactForm.addEventListener("reset", () => {
      statusText.textContent = "";
      statusText.className = "form-status";
    });
  