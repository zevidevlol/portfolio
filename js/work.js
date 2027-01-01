window.ZEVI = window.ZEVI || {};

window.ZEVI.initWork = function initWork() {
  const DATA = window.ZEVI.DATA;
  const dialog = document.getElementById("case-dialog");
  if (!dialog || !DATA) return;

  const titleEl = dialog.querySelector("[data-case-title]");
  const statusEl = dialog.querySelector("[data-case-status]");
  const typeEl = dialog.querySelector("[data-case-type]");
  const problemEl = dialog.querySelector("[data-case-problem]");
  const builtEl = dialog.querySelector("[data-case-built]");
  const notesEl = dialog.querySelector("[data-case-notes]");
  const tagsEl = dialog.querySelector("[data-case-tags]");
  const linksEl = dialog.querySelector("[data-case-links]");
  const closeBtn = dialog.querySelector("[data-case-close]");

  let lastTrigger = null;

  function openCase(slug, triggerEl = null) {
    const project = DATA.projects.find((p) => p.slug === slug);
    if (!project) return;

    lastTrigger = triggerEl;
    titleEl.textContent = project.title;
    statusEl.textContent = project.status;
    typeEl.textContent = project.type;
    problemEl.textContent = project.caseFile.problem;
    builtEl.textContent = project.caseFile.built;
    notesEl.textContent = project.caseFile.notes;

    tagsEl.innerHTML = "";
    for (const tag of project.tags) {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tagsEl.appendChild(span);
    }

    linksEl.innerHTML = "";
    if (project.caseFile.links && project.caseFile.links.length > 0) {
      for (const link of project.caseFile.links) {
        const a = document.createElement("a");
        a.className = "btn btn--ghost";
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = link.label;
        linksEl.appendChild(a);
      }
    }

    if (window.location.hash !== `#work/${slug}`) {
      try {
        history.replaceState(null, "", `#work/${slug}`);
      } catch {
        // Ignore on file://
      }
    }
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  function closeCase() {
    if (dialog.open) dialog.close();
  }

  dialog.addEventListener("close", () => {
    if (window.location.hash.startsWith("#work/")) {
      try {
        history.replaceState(null, "", "#work");
      } catch {
        // Ignore on file://
      }
    }
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeCase();
  });

  closeBtn?.addEventListener("click", closeCase);

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCase(btn.getAttribute("data-open-case"), btn);
    });
  });

  if (window.location.hash.startsWith("#work/")) {
    openCase(window.location.hash.slice("#work/".length));
  }
};
