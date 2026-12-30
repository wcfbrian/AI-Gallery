# Project Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished, editable GitHub Pages gallery modeled on the KalyanM45 AI Project Gallery README.

**Architecture:** A dependency-free static site with semantic HTML, custom CSS, and a small JavaScript data/render module. Project rows are data-driven and search/filter controls update the table in place.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, GitHub Pages

**Spec:** User direction: use the reference repository's README-style project table as the visual and structural basis.

## Global Constraints

- No framework or build step.
- Preserve a README-style project table, including project name, description, domain, repository, live link, and end-to-end status.
- Make project content easy to edit in one JavaScript file.
- Work on GitHub Pages and local static servers.
- Provide responsive, keyboard-friendly behavior.

## Review Focus

- Search with no matching projects must show a clear empty state.
- Filtering by category must exclude mismatched rows.
- Missing live-demo URLs must remain a blank, not broken-link, table cell.
- Narrow mobile layouts must preserve readable project names and controls.
- Malformed project data must not prevent the rest of the gallery from rendering.

---

### Task 1: Create the Static Gallery Shell

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `projects.js`
- Create: `README.md`

**Interfaces:**
- Consumes: Browser DOM and `window.GALLERY_PROJECTS`.
- Produces: A rendered header and project table.

- [ ] **Step 1: Create the document shell and table structure**

Create `index.html` with:
- A centered page shell.
- Header artwork or an intentionally styled CSS-only banner.
- A repository title and short description.
- A badge row for GitHub stars/followers and portfolio links.
- A filter/search toolbar.
- An accessible `<table>` containing the existing project-table columns.

- [ ] **Step 2: Implement the reference-inspired visual system**

Create `styles.css` with:
- Light/dark-compatible palette; use the reference's clean GitHub README spirit.
- A wide banner, restrained spacing, subtle borders, and compact table density.
- Domain-specific project-name accent classes.
- Responsive horizontal table treatment and mobile card-style project rows.
- Visible focus states and reduced-motion support.

- [ ] **Step 3: Add editable project data**

Create `projects.js` exporting an array as `window.GALLERY_PROJECTS`. Pin the initial project shape:

```js
{
  name: "Project Name",
  description: "Short project summary",
  domain: "Agentic AI",
  technologies: ["LangGraph", "Python"],
  repository: "https://github.com/USER/REPO",
  live: "https://example.com",
  endToEnd: true
}
```

Include at least six realistic placeholder entries covering multiple domains. Leave live optional.

- [ ] **Step 4: Document customization and GitHub Pages deployment**

Create `README.md` explaining:
- How to replace profile and repository links.
- How to edit project entries in `projects.js`.
- How to preview locally.
- How to publish through GitHub Pages.

### Task 2: Add Search and Domain Filtering

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `projects.js`

- [ ] **Step 1: Write a small browser behavior check**

Create `gallery.test.js` using Node's built-in test runner and a pure exported helper module only if browser JavaScript is split into testable functions. The test must cover:
- Name/search matching.
- Domain filtering.
- Missing live URLs.
- Empty result text.

- [ ] **Step 2: Implement table rendering**

In `projects.js`, add `renderProjects`, `matchesSearch`, and `matchesFilters` or an equivalent minimal API. Render all projects on load, escaping project text before inserting HTML. Update the visible count and empty state.

- [ ] **Step 3: Add search and filter controls**

In `index.html`, add a search input and domain filter buttons. Wire each control to re-render the table.

- [ ] **Step 4: Verify behavior and responsive rendering**

Run a local static server and verify:
- Initial rows render.
- Search and domain filters return the expected subset.
- Empty searches show a clear state.
- The table remains readable at desktop and mobile widths.

### Task 3: Finalize Repository Presentation

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `README.md`

- [ ] **Step 1: Polish accessibility and metadata**

Add page title, description, theme color, and appropriate link attributes. Ensure all controls have labels and all icon-only buttons have accessible names.

- [ ] **Step 2: Verify a clean repository**

Run `git --no-pager diff --stat`, `git --no-pager diff --check`, and start a local HTTP server for a final smoke check.

- [ ] **Step 3: Commit the implementation**

Create the initial commit containing the gallery and documentation.
