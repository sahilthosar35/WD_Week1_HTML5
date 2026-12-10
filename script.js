// Interactive UI/UX Enhancements for Week 1 HTML5 Assignment
document.addEventListener("DOMContentLoaded", () => {
  // 1. Highlight Active Navigation Link
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const nav = document.querySelector('nav[aria-label="Primary Navigation"]');
  if (nav) {
    nav.querySelectorAll("a").forEach((link) => {
      if (link.getAttribute("href") === currentFile) {
        link.classList.add("active");
      }
    });

    // 2. Dark / Light Mode Toggle
    const themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "theme-toggle-btn";
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeBtn.textContent = savedTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      themeBtn.textContent = next === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
    });
    nav.appendChild(themeBtn);
  }

  // 3. Interactive Table Search & Column Sorting
  document.querySelectorAll("table").forEach((table) => {
    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.className = "table-search-input";
    searchInput.placeholder = "🔍 Filter table rows...";
    table.parentNode.insertBefore(searchInput, table);

    searchInput.addEventListener("input", () => {
      const query = searchInput.value.toLowerCase();
      table.querySelectorAll("tbody tr").forEach((row) => {
        row.style.display = row.textContent.toLowerCase().includes(query) ? "" : "none";
      });
    });

    table.querySelectorAll("thead th").forEach((th, colIndex) => {
      th.title = "Click to sort";
      let asc = true;
      th.addEventListener("click", () => {
        const tbody = table.querySelector("tbody");
        if (!tbody) return;
        const rows = Array.from(tbody.querySelectorAll("tr"));
        rows.sort((a, b) => {
          const aText = a.children[colIndex]?.textContent.trim() || "";
          const bText = b.children[colIndex]?.textContent.trim() || "";
          return asc
            ? aText.localeCompare(bText, undefined, { numeric: true })
            : bText.localeCompare(aText, undefined, { numeric: true });
        });
        asc = !asc;
        rows.forEach((r) => tbody.appendChild(r));
      });
    });
  });

  // 4. Interactive Form Submission Toast
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast-banner";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[name="full_name"]');
      const name = nameInput && nameInput.value ? nameInput.value : "Student";
      showToast(`✅ Form submitted successfully for ${name}!`);
      form.reset();
    });
  });

  // 5. Live Word Count Badge on Task 7 Reflection
  if (currentFile === "task7_reflection.html") {
    const article = document.querySelector("main article");
    if (article) {
      const words = Array.from(article.querySelectorAll("p"))
        .map((p) => p.textContent.trim())
        .join(" ")
        .split(/\s+/)
        .filter(Boolean).length;
      const badge = document.createElement("div");
      badge.className = "word-count-badge";
      badge.textContent = `📝 Reflection Word Count: ${words} words (Target: 150–200)`;
      article.insertBefore(badge, article.querySelector("p"));
    }
  }

  // 6. Floating Back-to-Top Button
  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "back-to-top-fab";
  fab.textContent = "↑";
  fab.title = "Back to Top";
  document.body.appendChild(fab);

  window.addEventListener("scroll", () => {
    fab.style.display = window.scrollY > 250 ? "block" : "none";
  });
  fab.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
