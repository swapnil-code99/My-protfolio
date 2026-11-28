document.addEventListener("DOMContentLoaded", function () {

  const portfolioStyle = document.createElement("style");
  portfolioStyle.textContent = `
    .pf-section {
      max-width: 1200px;
      margin: 40px auto;
      padding: 35px;
      background: rgba(18, 18, 18, 0.92);
      color: #ffffff;
      border-radius: 12px;
      border: 1px solid rgba(255, 114, 0, 0.35);
      font-family: Arial, sans-serif;
    }
    .pf-title {
      font-size: 28px;
      color: #ff7200;
      margin-bottom: 18px;
      border-bottom: 2px solid rgba(255, 114, 0, 0.3);
      padding-bottom: 8px;
    }
    .pf-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 20px;
      margin-top: 15px;
    }
    .pf-card {
      background: #1f1f1f;
      padding: 20px;
      border-radius: 10px;
      border-left: 4px solid #ff7200;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    .pf-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 20px rgba(255, 114, 0, 0.18);
    }
    .pf-card h3 {
      margin-bottom: 8px;
      color: #ff7200;
      font-size: 19px;
    }
    .pf-badge {
      display: inline-block;
      margin-top: 10px;
      padding: 4px 10px;
      font-size: 12px;
      background: #ff7200;
      color: #000;
      font-weight: bold;
      border-radius: 4px;
    }
    .pf-skills {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 12px;
    }
    .pf-skill-item {
      background: #262626;
      border: 1px solid #ff7200;
      color: #fff;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 14px;
    }
    .pf-footer {
      max-width: 1200px;
      margin: 40px auto 20px;
      padding: 25px 35px;
      background: rgba(12, 12, 12, 0.96);
      color: #e0e0e0;
      border-radius: 12px;
      border-top: 3px solid #ff7200;
      font-family: Arial, sans-serif;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
    }
    .pf-footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
    }
    .pf-footer-links a {
      color: #ff7200;
      text-decoration: none;
      font-weight: bold;
      font-size: 14px;
    }
    .pf-footer-links a:hover {
      text-decoration: underline;
    }
    .pf-back-to-top {
      position: fixed;
      bottom: 24px;
      left: 24px;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: none;
      background: #ff7200;
      color: #000;
      font-size: 20px;
      font-weight: bold;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 9998;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }
    .pf-back-to-top:hover {
      transform: translateY(-3px);
    }
    .pf-toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #ff7200;
      color: #000;
      font-weight: bold;
      padding: 14px 20px;
      border-radius: 8px;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.4);
      z-index: 9999;
      max-width: 340px;
    }
  `;
  document.head.appendChild(portfolioStyle);

  
  function showNotice(message) {
    const oldToast = document.querySelector(".pf-toast");
    if (oldToast) oldToast.remove();

    const toast = document.createElement("div");
    toast.className = "pf-toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3500);
  }

  const portfolioData = {
    name: "Swapnil Portfolio",
    roles: ["Web Developer", "UI/UX Designer", "Frontend Creator", "Freelancer"],
    about:
      "My name is Swapnil, and I'm a student. I'm also a web developer who creates modern, fast, and user-friendly websites and interactive portfolios.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Responsive Design",
      "DOM Manipulation",
      "Git & VS Code"
    ],
    projects: [
      {
        title: "Modern Portfolio Website",
        desc: "A personal portfolio featuring custom layouts, animations, and dynamic sections.",
        tech: "HTML • CSS • JS"
      },
      {
        title: "E-Commerce Product Showcase",
        desc: "A product page featuring search, filters, and a responsive grid layout.",
        tech: "JavaScript • CSS Grid"
      },
      {
        title: "Interactive Contact & Dashboard",
        desc: "An input validation and LocalStorage data-saving system.",
        tech: "JS • LocalStorage"
      }
    ],
    socialLinks: [
      { label: "GitHub", url: "https://github.com/swapnil-code99" }
    ]
  };

  
  const formBox = document.querySelector(".form");
  if (formBox) {
    const heading = formBox.querySelector("h2");
    if (heading) heading.textContent = "Contact Me";

    const emailField = formBox.querySelector('input[type="email"]');
    if (emailField) emailField.setAttribute("placeholder", "Enter your email");

    const passField = formBox.querySelector('input[type="password"]');
    if (passField) {
      const msgInput = document.createElement("input");
      msgInput.type = "text";
      msgInput.id = "pf-message-input";
      msgInput.placeholder = "Write your message...";
      msgInput.style.cssText = passField.style.cssText;
      passField.replaceWith(msgInput);
    }

    const btnAnchor = formBox.querySelector(".btnn a");
    const submitBtnEl = formBox.querySelector(".btnn");
    if (btnAnchor) {
      btnAnchor.textContent = "Send Message";
    } else if (submitBtnEl) {
      submitBtnEl.textContent = "Send Message";
    }

    const extraTexts = formBox.querySelectorAll(".link, .liw");
    extraTexts.forEach((el) => {
      el.style.display = "none";
    });
  }

  const mainContainer = document.querySelector(".main") || document.body;
  const currentYear = new Date().getFullYear();

  const portfolioWrapper = document.createElement("div");
  portfolioWrapper.id = "portfolio-dynamic-area";
  portfolioWrapper.innerHTML = `
    <section id="pf-about" class="pf-section">
      <h2 class="pf-title">About Me</h2>
      <p style="line-height: 1.7; font-size: 16px;">${portfolioData.about}</p>
    </section>

    <section id="pf-skills" class="pf-section">
      <h2 class="pf-title">My Skills</h2>
      <div class="pf-skills">
        ${portfolioData.skills
          .map((skill) => `<span class="pf-skill-item">${skill}</span>`)
          .join("")}
      </div>
    </section>

    <section id="pf-projects" class="pf-section">
      <h2 class="pf-title">My Projects</h2>
      <div class="pf-grid" id="pf-project-list">
        ${portfolioData.projects
          .map(
            (proj) => `
          <div class="pf-card">
            <h3>${proj.title}</h3>
            <p style="font-size: 14px; color: #dcdcdc; line-height: 1.5;">${proj.desc}</p>
            <span class="pf-badge">${proj.tech}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </section>

    <footer id="pf-footer" class="pf-footer">
      <div>
        <strong style="color: #ff7200; font-size: 16px;">${portfolioData.name}</strong>
        <p style="margin-top: 4px; font-size: 13px; color: #bdbdbd;">
          © ${currentYear} All Rights Reserved. Built with HTML, CSS & JavaScript.
        </p>
      </div>
      <div class="pf-footer-links">
        ${portfolioData.socialLinks
          .map(
            (item) =>
              `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label}</a>`
          )
          .join("")}
      </div>
    </footer>
  `;

  mainContainer.appendChild(portfolioWrapper);

  
  const backToTopBtn = document.createElement("button");
  backToTopBtn.className = "pf-back-to-top";
  backToTopBtn.title = "Back to Top";
  backToTopBtn.setAttribute("aria-label", "Back to Top");
  backToTopBtn.textContent = "↑";
  document.body.appendChild(backToTopBtn);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTopBtn.style.display = "flex";
    } else {
      backToTopBtn.style.display = "none";
    }
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const typingEl = document.querySelector(".content h1 span");
  let rIdx = 0;
  let cIdx = 0;

  function typeEffect() {
    if (!typingEl) return;
    const currentWord = portfolioData.roles[rIdx];
    if (cIdx < currentWord.length) {
      typingEl.textContent += currentWord.charAt(cIdx);
      cIdx++;
      setTimeout(typeEffect, 100);
    } else {
      setTimeout(eraseEffect, 1400);
    }
  }

  function eraseEffect() {
    if (!typingEl) return;
    const currentWord = portfolioData.roles[rIdx];
    if (cIdx > 0) {
      typingEl.textContent = currentWord.substring(0, cIdx - 1);
      cIdx--;
      setTimeout(eraseEffect, 55);
    } else {
      rIdx = (rIdx + 1) % portfolioData.roles.length;
      setTimeout(typeEffect, 350);
    }
  }

  if (typingEl) {
    typingEl.textContent = "";
    typeEffect();
  }

  
  const menuItems = document.querySelectorAll(".menu ul li a");
  menuItems.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const label = this.textContent.trim().toUpperCase();

      if (label === "HOME") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (label === "ABOUT") {
        document.getElementById("pf-about")?.scrollIntoView({ behavior: "smooth" });
      } else if (label === "SERVICE" || label === "SKILLS" || label === "SKILL") {
        document.getElementById("pf-skills")?.scrollIntoView({ behavior: "smooth" });
      } else if (label === "DESIGN" || label === "PROJECTS" || label === "PROJECT") {
        document.getElementById("pf-projects")?.scrollIntoView({ behavior: "smooth" });
      } else if (label === "CONTACT") {
        const emailField = document.querySelector('input[type="email"]');
        if (emailField) {
          emailField.scrollIntoView({ behavior: "smooth", block: "center" });
          emailField.focus();
        }
      }
    });
  });

  
  const searchInput = document.querySelector(".srch");
  const searchBtn = document.querySelector(".btn");
  const projectListEl = document.getElementById("pf-project-list");

  function renderProjects(list) {
    if (!projectListEl) return;
    if (list.length === 0) {
      projectListEl.innerHTML = `<p style="color: #ffb366;"></p>`;
      return;
    }
    projectListEl.innerHTML = list
      .map(
        (proj) => `
      <div class="pf-card">
        <h3>${proj.title}</h3>
        <p style="font-size: 14px; color: #dcdcdc; line-height: 1.5;">${proj.desc}</p>
        <span class="pf-badge">${proj.tech}</span>
      </div>
    `
      )
      .join("");
  }

  function filterProjects() {
    if (!searchInput) return;
    const q = searchInput.value.trim().toLowerCase();
    const filtered = portfolioData.projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tech.toLowerCase().includes(q)
    );
    renderProjects(filtered);
    document.getElementById("pf-projects")?.scrollIntoView({ behavior: "smooth" });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const q = this.value.trim().toLowerCase();
      const filtered = portfolioData.projects.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.tech.toLowerCase().includes(q)
      );
      renderProjects(filtered);
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", function (e) {
      e.preventDefault();
      filterProjects();
    });
  }


  const joinBtn = document.querySelector(".cn");
  if (joinBtn) {
    joinBtn.addEventListener("click", function (e) {
      e.preventDefault();
      document.getElementById("pf-projects")?.scrollIntoView({ behavior: "smooth" });
      showNotice("আমার তৈরি প্রজেক্টগুলো নিচে দেখানো হলো!");
    });
  }

  
  const submitBtn = document.querySelector(".btnn");
  const emailInput = document.querySelector('input[type="email"]');

  if (submitBtn) {
    submitBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const msgInput = document.getElementById("pf-message-input");
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const msgVal = msgInput ? msgInput.value.trim() : "";

      if (!emailVal) {
        showNotice("দয়া করে আপনার ইমেইল লিখুন!");
        emailInput?.focus();
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        showNotice("সঠিক ইমেইল ঠিকানা লিখুন!");
        emailInput?.focus();
        return;
      }

      if (!msgVal) {
        showNotice("দয়া করে আপনার মেসেজ লিখুন!");
        msgInput?.focus();
        return;
      }

      const messages = JSON.parse(localStorage.getItem("myPortfolioMessages") || "[]");
      messages.push({
        email: emailVal,
        message: msgVal,
        date: new Date().toLocaleString()
      });
      localStorage.setItem("myPortfolioMessages", JSON.stringify(messages));

      showNotice("ধন্যবাদ! আপনার মেসেজটি সেভ করা হয়েছে।");
      if (emailInput) emailInput.value = "";
      if (msgInput) msgInput.value = "";
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const mainProjectSection = document.getElementById("project");

  
  const hideDuplicateProjects = () => {
    const allEls = Array.from(document.querySelectorAll("section, div, article"));
    allEls.forEach((el) => {
      if (!mainProjectSection) return;
      if (el === mainProjectSection || mainProjectSection.contains(el)) return;

      const txt = (el.textContent || "").toLowerCase();
      const isOldGeneratedBlock =
        txt.includes("modern portfolio website") ||
        txt.includes("e-commerce product showcase") ||
        txt.includes("interactive contact & dashboard");

      if (isOldGeneratedBlock) {
        const cardParent =
          el.closest("section, div") &&
          !el.closest("section, div").contains(mainProjectSection) &&
          el.closest("section, div") !== document.body
            ? el.closest("section, div")
            : el;
        if (cardParent && cardParent !== mainProjectSection) {
          cardParent.style.setProperty("display", "none", "important");
        }
      }
    });
  };

  
  const styleMainProjectSection = () => {
    if (!mainProjectSection) return;

    const referenceCard = Array.from(document.querySelectorAll("section, div")).find((el) => {
      if (el === mainProjectSection || el.contains(mainProjectSection)) return false;
      const t = (el.textContent || "").toLowerCase();
      return t.includes("about me") && el.getBoundingClientRect().width > 500;
    });

    const targetWidth = referenceCard
      ? Math.round(referenceCard.getBoundingClientRect().width) + "px"
      : "min(1140px, 90vw)";

    mainProjectSection.style.setProperty("display", "block", "important");
    mainProjectSection.style.setProperty("visibility", "visible", "important");
    mainProjectSection.style.setProperty("opacity", "1", "important");
    mainProjectSection.style.setProperty("position", "relative", "important");
    mainProjectSection.style.setProperty("top", "auto", "important");
    mainProjectSection.style.setProperty("left", "auto", "important");
    mainProjectSection.style.setProperty("right", "auto", "important");
    mainProjectSection.style.setProperty("transform", "none", "important");
    mainProjectSection.style.setProperty("width", targetWidth, "important");
    mainProjectSection.style.setProperty("max-width", "92vw", "important");
    mainProjectSection.style.setProperty("margin", "30px auto", "important");
    mainProjectSection.style.setProperty("padding", "28px 32px", "important");
    mainProjectSection.style.setProperty("background", "#1b1b1b", "important");
    mainProjectSection.style.setProperty("border-radius", "16px", "important");
    mainProjectSection.style.setProperty("border-top", "3px solid #ff7200", "important");
    mainProjectSection.style.setProperty("box-sizing", "border-box", "important");
    mainProjectSection.style.setProperty("color", "#ffffff", "important");
    mainProjectSection.style.setProperty("z-index", "5", "important");

    const heading = mainProjectSection.querySelector("h2");
    if (heading) {
      heading.style.setProperty("color", "#ff7200", "important");
      heading.style.setProperty("margin", "0 0 18px 0", "important");
      heading.style.setProperty("padding-bottom", "10px", "important");
      heading.style.setProperty("border-bottom", "1px solid rgba(255, 114, 0, 0.35)", "important");
      heading.style.setProperty("font-size", "28px", "important");
    }

    const projectItem = mainProjectSection.querySelector(".project-item");
    if (projectItem) {
      projectItem.style.setProperty("background", "#141414", "important");
      projectItem.style.setProperty("border", "1px solid rgba(255, 255, 255, 0.08)", "important");
      projectItem.style.setProperty("border-radius", "12px", "important");
      projectItem.style.setProperty("padding", "22px", "important");
      projectItem.style.setProperty("color", "#ffffff", "important");
    }

    const techBadges = mainProjectSection.querySelectorAll(".project-tech span");
    techBadges.forEach((badge) => {
      badge.style.setProperty("display", "inline-block", "important");
      badge.style.setProperty("background", "#262626", "important");
      badge.style.setProperty("color", "#ff7200", "important");
      badge.style.setProperty("padding", "5px 12px", "important");
      badge.style.setProperty("border-radius", "999px", "important");
      badge.style.setProperty("font-size", "13px", "important");
      badge.style.setProperty("margin", "10px 8px 14px 0", "important");
    });

    const links = mainProjectSection.querySelectorAll(".project-links a");
    links.forEach((link, idx) => {
      link.style.setProperty("display", "inline-block", "important");
      link.style.setProperty("text-decoration", "none", "important");
      link.style.setProperty("padding", "9px 16px", "important");
      link.style.setProperty("border-radius", "6px", "important");
      link.style.setProperty("font-weight", "600", "important");
      link.style.setProperty("font-size", "14px", "important");
      link.style.setProperty("margin-right", "10px", "important");
      if (idx === 0) {
        link.style.setProperty("background", "#ff7200", "important");
        link.style.setProperty("color", "#ffffff", "important");
        link.style.setProperty("border", "1px solid #ff7200", "important");
      } else {
        link.style.setProperty("background", "transparent", "important");
        link.style.setProperty("color", "#ff7200", "important");
        link.style.setProperty("border", "1px solid #ff7200", "important");
      }
    });
  };

  
  const placeFooterBelowProject = () => {
    if (!mainProjectSection) return;

    const candidates = Array.from(document.querySelectorAll("footer, section, div, aside"));
    const footerEl = candidates.find((el) => {
      if (el === document.body || el === document.documentElement) return false;
      if (el === mainProjectSection || el.contains(mainProjectSection) || mainProjectSection.contains(el)) {
        return false;
      }
      const text = (el.textContent || "").trim();
      const h = el.getBoundingClientRect().height;
      return text.includes("Swapnil Portfolio") && text.includes("GitHub") && h > 25 && h < 260;
    });

    if (footerEl) {
      mainProjectSection.insertAdjacentElement("afterend", footerEl);
      footerEl.style.setProperty("position", "relative", "important");
      footerEl.style.setProperty("top", "auto", "important");
      footerEl.style.setProperty("bottom", "auto", "important");
      footerEl.style.setProperty("left", "auto", "important");
      footerEl.style.setProperty("right", "auto", "important");
      footerEl.style.setProperty("transform", "none", "important");
      footerEl.style.setProperty("margin", "30px auto 30px auto", "important");
      footerEl.style.setProperty("z-index", "2", "important");
    }
  };

  const runLayoutFix = () => {
    hideDuplicateProjects();
    styleMainProjectSection();
    placeFooterBelowProject();
  };

  runLayoutFix();
  window.addEventListener("load", () => {
    runLayoutFix();
    setTimeout(runLayoutFix, 200);
    setTimeout(runLayoutFix, 800);
  });
});