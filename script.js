const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function applyTheme(theme) {
  const resolved = theme === "system"
    ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : theme;
  root.dataset.theme = resolved;
  themeToggle.dataset.preference = theme;
  themeToggle.setAttribute("aria-label", `${resolved === "light" ? "Switch to dark theme" : "Switch to system theme"}`);
  themeToggle.querySelector(".theme-icon").textContent = resolved === "light" ? "☾" : "☀";
  themeToggle.title = theme === "system" ? "System theme" : `${resolved[0].toUpperCase()}${resolved.slice(1)} theme`;
}

const savedTheme = localStorage.getItem("yasir-theme");
const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "system";
applyTheme(initialTheme);

themeToggle.addEventListener("click", () => {
  const current = localStorage.getItem("yasir-theme") || "system";
  const order = ["system", "light", "dark"];
  const next = order[(order.indexOf(current) + 1) % order.length];
  if (next === "system") {
    localStorage.removeItem("yasir-theme");
    const systemTheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(systemTheme);
  } else {
    localStorage.setItem("yasir-theme", next);
    applyTheme(next);
  }
});

matchMedia("(prefers-color-scheme: dark)").addEventListener("change", event => {
  if (!localStorage.getItem("yasir-theme")) applyTheme(event.matches ? "dark" : "light");
});

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.querySelectorAll("a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter;
  document.querySelectorAll(".project-card").forEach(card => {
    card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
  });
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .08 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const projectDetails = {
  recruitment: {
    title: "HR Recruitment Analytics",
    image: "assets/hr-recruitment-dashboard.png",
    overview: "A recruitment reporting project that organizes hiring pipeline information for clearer management review.",
    problem: "Recruitment information can be difficult to interpret across application, screening, interview, selection, and rejection stages.",
    dataset: "The existing dashboard project contains recruitment pipeline and hiring process information.",
    tools: "Microsoft Excel and Power BI.",
    cleaning: "Prepared and organized source information in Excel before building dashboard views.",
    analysis: "Pipeline stages, hiring activity, and management-friendly reporting views.",
    findings: "No invented metrics are presented. Key documented views are shown in the project gallery.",
    limitations: "The portfolio does not independently verify the source data or claim operational impact beyond the documented project.",
    github: "https://github.com/syedyaserali45/HR-Recruitment-Analytics"
  },
  sales: {
    title: "Sales Performance Analytics",
    image: "assets/sales-performance-dashboard.png",
    overview: "A sales reporting project using Excel and Power BI to present structured performance views.",
    problem: "Raw sales information needs a clearer structure for KPI review, trend analysis, and management interpretation.",
    dataset: "The project includes dashboard, Excel, and data-model files. No separate live dataset is claimed.",
    tools: "Microsoft Excel, Power BI, and data modeling.",
    cleaning: "Prepared structured sales information and organized fields for reporting.",
    analysis: "Sales trends, product or category views, regional views, and KPI-oriented dashboard presentation.",
    findings: "The site does not invent business results; the real project screenshots provide the documented evidence.",
    limitations: "Dashboard results depend on the source project data and are not presented as verified employer achievements.",
    github: "https://github.com/syedyaserali45/sales-performance-dashboard"
  },
  sql: {
    title: "SQL Data Cleaning & Analysis",
    image: "assets/sql-data-cleaning.png",
    overview: "A SQL practice project covering cleaning, filtering, aggregation, sorting, and structured data extraction.",
    problem: "Raw datasets can contain inconsistent values, duplicates, and missing or poorly structured information.",
    dataset: "The repository contains SQL and screenshot materials; the portfolio does not present a fictional dataset.",
    tools: "SQL.",
    cleaning: "Duplicate review, inconsistent record handling, missing-data scenarios, filtering, and basic transformation.",
    analysis: "SELECT, WHERE, GROUP BY, ORDER BY, and aggregate functions.",
    findings: "The project demonstrates analytical SQL workflows rather than claimed production outcomes.",
    limitations: "The portfolio does not claim a production database environment or unverified performance improvement.",
    github: "https://github.com/syedyaserali45/SQL"
  }
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalDetails = document.getElementById("modalDetails");
const modalGithub = document.getElementById("modalGithub");
let lastModalTrigger = null;

function openProject(key, trigger) {
  const project = projectDetails[key];
  if (!project) return;
  lastModalTrigger = trigger;
  modalTitle.textContent = project.title;
  modalImage.src = project.image;
  modalImage.alt = `${project.title} project screenshot`;
  modalGithub.href = project.github;
  modalDetails.innerHTML = [
    ["Project overview", project.overview], ["Business problem", project.problem],
    ["Dataset information", project.dataset], ["Tools and technologies", project.tools],
    ["Data cleaning process", project.cleaning], ["Analysis methodology", project.analysis],
    ["Key findings", project.findings], ["Project limitations", project.limitations]
  ].map(([title, text]) => `<article><h4>${title}</h4><p>${text}</p></article>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector(".modal-close").focus();
}
function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastModalTrigger) lastModalTrigger.focus();
}
document.querySelectorAll("[data-project-modal]").forEach(button => button.addEventListener("click", () => openProject(button.dataset.projectModal, button)));
document.querySelector(".modal-close").addEventListener("click", closeProject);
modal.addEventListener("click", event => { if (event.target === modal) closeProject(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("open")) closeProject(); });

const labData = {
  north: { revenue: [42, 55, 48, 64, 70, 78], profit: [8, 11, 9, 14, 15, 18] },
  south: { revenue: [34, 39, 45, 42, 51, 58], profit: [6, 7, 9, 8, 10, 12] },
  east: { revenue: [38, 44, 52, 49, 60, 66], profit: [7, 8, 10, 9, 12, 14] },
  west: { revenue: [46, 49, 57, 61, 68, 75], profit: [9, 10, 12, 13, 14, 16] }
};
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
function updateLab() {
  const region = document.getElementById("labRegion").value;
  const metric = document.getElementById("labMetric").value;
  const values = labData[region][metric];
  const max = Math.max(...values);
  document.getElementById("labChart").innerHTML = values.map((value, index) =>
    `<div data-label="${months[index]}" style="height:${Math.round(value / max * 90)}%"></div>`
  ).join("");
  const total = values.reduce((sum, value) => sum + value, 0);
  document.getElementById("labTotal").textContent = `$${total}K`;
  document.getElementById("labAverage").textContent = `$${Math.round(total / values.length)}K`;
  document.getElementById("labPeak").textContent = `$${Math.max(...values)}K`;
  document.getElementById("labRegionLabel").textContent = region[0].toUpperCase() + region.slice(1);
  document.getElementById("labQuery").textContent =
`SELECT month, region, SUM(${metric === "revenue" ? "sales" : "profit"}) AS total
FROM sample_sales
WHERE region = '${region}'
  AND month >= '2026-01'
GROUP BY month, region
ORDER BY month;`;
}
document.getElementById("labRegion").addEventListener("change", updateLab);
document.getElementById("labMetric").addEventListener("change", updateLab);
updateLab();
