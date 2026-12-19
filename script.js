(() => {
  const html = document.documentElement;
  const langToggle = document.getElementById("lang-toggle");
  const themeToggle = document.getElementById("theme-toggle");

  // Restore saved preferences
  const savedTheme = localStorage.getItem("site-theme");
  if (savedTheme === "dark") {
    html.setAttribute("data-theme", "dark");
  }

  const applyLang = (lang) => {
    html.setAttribute("data-lang", lang);
    html.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    document.querySelectorAll("[data-en][data-zh]").forEach((el) => {
      el.textContent = el.getAttribute(lang === "zh" ? "data-zh" : "data-en");
    });
    if (langToggle) {
      langToggle.textContent = lang === "zh" ? "EN" : "中文";
    }
    localStorage.setItem("site-lang", lang);
  };

  const savedLang = localStorage.getItem("site-lang") || "en";
  applyLang(savedLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const current = html.getAttribute("data-lang") === "zh" ? "zh" : "en";
      applyLang(current === "zh" ? "en" : "zh");
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = html.getAttribute("data-theme") === "dark";
      if (isDark) {
        html.removeAttribute("data-theme");
        localStorage.setItem("site-theme", "light");
      } else {
        html.setAttribute("data-theme", "dark");
        localStorage.setItem("site-theme", "dark");
      }
    });
  }

  // BibTeX toggles
  document.querySelectorAll(".bib-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      target.hidden = !target.hidden;
      btn.textContent = target.hidden ? "BibTeX" : "Hide BibTeX";
    });
  });

  // Copy BibTeX
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const pre = document.getElementById(btn.dataset.copy);
      const code = pre ? pre.querySelector("code") : null;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1500);
      } catch {
        btn.textContent = "Failed";
      }
    });
  });

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
