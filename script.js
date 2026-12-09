document.addEventListener("DOMContentLoaded", () => {
  // 1. Sky-Blue Light / Dark Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const rootEl = document.documentElement;
  const savedTheme = localStorage.getItem("ao-sky-theme") || "light";

  rootEl.setAttribute("data-theme", savedTheme);
  themeToggle.innerHTML = savedTheme === "dark" ? "&#9728;" : "&#9790;";

  themeToggle.addEventListener("click", () => {
    const nextTheme = rootEl.getAttribute("data-theme") === "light" ? "dark" : "light";
    rootEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("ao-sky-theme", nextTheme);
    themeToggle.innerHTML = nextTheme === "dark" ? "&#9728;" : "&#9790;";
  });

  // 2. Mobile Menu Drawer Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Downloadable CV Summary
  const cvButtons = [
    document.getElementById("downloadCvBtn"),
    document.getElementById("downloadCvCardBtn")
  ];
  const cvStatus = document.getElementById("cvStatus");

  const downloadCvSummary = () => {
    const summaryLines = [
      "AUSTINE OTIENO OWITI",
      "Aspiring Cybersecurity Professional | Computer Security and Forensics Student | Web Developer | Technology Enthusiast",
      "==========================================================================================================",
      "Email: austinecantwell203@gmail.com",
      "Phone: +254 746 946 008",
      "University: Jaramogi Oginga Odinga University of Science and Technology (JOOUST)",
      "Course: Bachelor of Science in Computer Security and Forensics (Year 2)",
      "GitHub: https://github.com/austinecantwell203-pixel",
      "LinkedIn: https://www.linkedin.com/in/austine-otieno-782a59383",
      "",
      "CAREER PROFILE",
      "Interested in information security, digital investigations, penetration testing, network protection, and secure application development.",
      "",
      "TECHNICAL SKILLS",
      "HTML, CSS, JavaScript, Web Application Development, Computer Networking, Network Administration,",
      "Database Management, Computer Security Fundamentals, Digital Forensics Fundamentals,",
      "Operating Systems, Linux Fundamentals, Git and GitHub, Basic Programming and Problem Solving.",
      "",
      "FEATURED PROJECT",
      "Group 6 Cafeteria Food Ordering System: https://github.com/jooust-group-6/ICB3215-GROUP-6-CAFETERIA"
    ].join("\n");

    const blob = new Blob([summaryLines], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Austine_Otieno_Owiti_CV.txt";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    if (cvStatus) {
      cvStatus.textContent = "Downloaded Austine_Otieno_Owiti_CV.txt";
    }
  };

  cvButtons.forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", downloadCvSummary);
    }
  });

  // 4. Copy Email Button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyStatus = document.getElementById("copyStatus");

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("austinecantwell203@gmail.com");
        copyStatus.textContent = "Copied austinecantwell203@gmail.com";
      } catch {
        copyStatus.textContent = "Copy austinecantwell203@gmail.com manually";
      }
    });
  }

  // 5. Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const emailAddress = document.getElementById("emailAddress").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const subjectError = document.getElementById("subjectError");
    const messageError = document.getElementById("messageError");

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";

    let isValid = true;

    if (fullName.length < 2) {
      nameError.textContent = "Enter your full name (at least 2 characters).";
      isValid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      emailError.textContent = "Enter a valid email address.";
      isValid = false;
    }

    if (subject.length < 3) {
      subjectError.textContent = "Enter a subject of at least 3 characters.";
      isValid = false;
    }

    if (message.length < 10) {
      messageError.textContent = "Enter a message of at least 10 characters.";
      isValid = false;
    }

    if (isValid) {
      formFeedback.textContent = `Validated for ${fullName}. Direct email: austinecantwell203@gmail.com`;
      formFeedback.classList.add("success");
      contactForm.reset();
    } else {
      formFeedback.textContent = "Please fix the highlighted fields above.";
      formFeedback.classList.add("error");
    }
  });
});
