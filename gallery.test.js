const test = require("node:test");
const assert = require("node:assert/strict");
const {
  matchesSearch,
  matchesFilters,
  liveLinkMarkup,
  emptyStateMessage
} = require("./projects.js");

test("searches project names, domains, and technologies", () => {
  const project = {
    name: "TravelBrain",
    domain: "Agentic AI",
    description: "Trip planning",
    technologies: ["LangGraph", "Groq"]
  };

  assert.equal(matchesSearch(project, "travel"), true);
  assert.equal(matchesSearch(project, "agentic"), true);
  assert.equal(matchesSearch(project, "groq"), true);
  assert.equal(matchesSearch(project, "missing"), false);
});

test("filters projects by domain and supports all domains", () => {
  const project = { domain: "Agentic AI" };

  assert.equal(matchesFilters(project, "Agentic AI"), true);
  assert.equal(matchesFilters(project, "All"), true);
  assert.equal(matchesFilters(project, "Deep Learning"), false);
});

test("missing live URLs render no broken link", () => {
  assert.equal(liveLinkMarkup({}), "");
  assert.match(liveLinkMarkup({ live: "https://example.com" }), /Live Demo/);
});

test("empty searches produce an explanatory message", () => {
  assert.equal(emptyStateMessage(0), "No projects match your search.");
  assert.equal(emptyStateMessage(1), "");
});

test("malformed project entries do not break filtering", () => {
  assert.equal(matchesSearch(null, "travel"), false);
  assert.equal(matchesFilters(null, "All"), false);
});
