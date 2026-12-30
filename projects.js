const GALLERY_PROJECTS = [
  {
    name: "GitPulse",
    description: "Long-term traffic history, follower tracking and repository insights",
    domain: "Data Analytics",
    detail: "Repository Insights · Web App",
    technologies: ["Next.js", "FastAPI", "AWS Lambda"],
    repository: "https://github.com/wcfbrian/GitPulse",
    live: "https://example.com/gitpulse",
    endToEnd: true
  },
  {
    name: "Market Insight",
    description: "Stock market analysis with historical and real-time data",
    domain: "Agentic AI",
    detail: "Financial Analysis",
    technologies: ["LangGraph", "FastAPI", "React"],
    repository: "https://github.com/wcfbrian/MarketInsight",
    live: "https://example.com/market-insight",
    endToEnd: true
  },
  {
    name: "TravelBrain",
    description: "Multi-agent system that builds a complete, personalized trip plan",
    domain: "Agentic AI",
    detail: "Multi-Agent Planning",
    technologies: ["Groq", "Tavily", "Python"],
    repository: "https://github.com/wcfbrian/TravelBrain",
    live: "https://example.com/travelbrain",
    endToEnd: true
  },
  {
    name: "Doclify",
    description: "Command-line tool that scans a project and writes documentation",
    domain: "Generative AI",
    detail: "Developer Tools",
    technologies: ["Python", "Groq", "CLI"],
    repository: "https://github.com/wcfbrian/Doclify",
    live: "https://pypi.org",
    endToEnd: true
  },
  {
    name: "Respire",
    description: "Classifies chest disease from medical scans",
    domain: "Deep Learning",
    detail: "Medical Imaging",
    technologies: ["TensorFlow", "MLflow", "AWS"],
    repository: "https://github.com/wcfbrian/Respire",
    endToEnd: true
  },
  {
    name: "OpenHealth",
    description: "Predicts several diseases and recommends dietary guidance",
    domain: "Machine Learning",
    detail: "Disease Prediction · Classification",
    technologies: ["XGBoost", "MLflow", "Docker"],
    repository: "https://github.com/wcfbrian/OpenHealth",
    endToEnd: true
  }
];

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function matchesSearch(project, query) {
  if (!project || typeof project !== "object") {
    return false;
  }

  const haystack = [
    project.name,
    project.description,
    project.domain,
    project.detail,
    ...(project.technologies || [])
  ].join(" ").toLowerCase();

  return haystack.includes(String(query || "").trim().toLowerCase());
}

function matchesFilters(project, domain) {
  if (!project || typeof project !== "object") {
    return false;
  }

  return domain === "All" || project.domain === domain;
}

function liveLinkMarkup(project) {
  if (!project || !project.live) {
    return "";
  }

  return `<a class="project-link live" href="${escapeHtml(project.live)}" target="_blank" rel="noreferrer">Live Demo</a>`;
}

function emptyStateMessage(count) {
  return count === 0 ? "No projects match your search." : "";
}

function domainColorClass(domain) {
  const colors = {
    "Data Analytics": "domain-green",
    "Deep Learning": "domain-pink",
    "Generative AI": "domain-violet",
    "Agentic AI": "domain-violet",
    "Machine Learning": "domain-blue"
  };
  return colors[domain] || "";
}

function renderProjects(projects, domain, query) {
  const tableBody = document.querySelector("#project-table-body");
  const count = document.querySelector("#project-count");
  const emptyState = document.querySelector("#empty-state");
  const filtered = projects.filter(Boolean).filter(
    (project) =>
      matchesFilters(project, domain) &&
      matchesSearch(project, query)
  );

  tableBody.innerHTML = filtered.map((project, index) => {
    const repository = escapeHtml(project.repository);
    const technologies = (project.technologies || [])
      .map((technology) => `<span class="tech-tag">${escapeHtml(technology)}</span>`)
      .join("");

    return `
      <tr>
        <td>${String(index + 1).padStart(2, "0")}</td>
        <td>
          <span class="project-name ${domainColorClass(project.domain)}">${escapeHtml(project.name)}</span>
          <span class="project-description">${escapeHtml(project.description)}</span>
          <span class="tech-list">${technologies}</span>
        </td>
        <td>
          <span class="domain-name">${escapeHtml(project.domain)}</span>
          <span class="domain-detail">${escapeHtml(project.detail)}</span>
        </td>
        <td><a class="project-link" href="${repository}" target="_blank" rel="noreferrer">Repository</a></td>
        <td>${liveLinkMarkup(project)}</td>
        <td class="e2e">${project.endToEnd ? "✓" : ""}</td>
      </tr>
    `;
  }).join("");

  count.textContent = `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`;
  emptyState.textContent = emptyStateMessage(filtered.length);
  emptyState.hidden = filtered.length !== 0;
}

function initializeGallery() {
  const search = document.querySelector("#project-search");
  const filterContainer = document.querySelector("#domain-filters");
  const domains = ["All", ...new Set(GALLERY_PROJECTS.filter(Boolean).map((project) => project.domain))];
  let activeDomain = "All";

  filterContainer.innerHTML = domains.map((domain) => `
    <button
      class="domain-filter${domain === "All" ? " active" : ""}"
      type="button"
      data-domain="${escapeHtml(domain)}"
      aria-pressed="${domain === "All"}"
    >${escapeHtml(domain)}</button>
  `).join("");

  const rerender = () => renderProjects(GALLERY_PROJECTS, activeDomain, search.value);

  filterContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-domain]");
    if (!button) {
      return;
    }

    activeDomain = button.dataset.domain;
    filterContainer.querySelectorAll(".domain-filter").forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    rerender();
  });

  search.addEventListener("input", rerender);
  rerender();
}

const GalleryUtils = {
  matchesSearch,
  matchesFilters,
  liveLinkMarkup,
  emptyStateMessage,
  renderProjects
};

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.GALLERY_PROJECTS = GALLERY_PROJECTS;
  window.GalleryUtils = GalleryUtils;
  document.addEventListener("DOMContentLoaded", initializeGallery);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = GalleryUtils;
}
