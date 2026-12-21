// Reuse each paper's original panels, links and figures on both layouts.
(() => {
  const desktop = window.matchMedia("(min-width: 821px)");
  const papers = document.querySelectorAll("#publications .publication");
  const research = document.querySelector("#research");
  const interests = document.querySelector("#research-strip");
  const overview = document.createElement("details");
  const summary = document.createElement("summary");

  // Older entries can have only a full author list. Shorten first-author lines on desktop.
  for (const paper of papers) {
    const author = paper.querySelector(".publication-author-self");
    const coauthors = author?.nextSibling;
    if (author?.previousSibling?.textContent || !coauthors?.nodeValue?.startsWith(", ")) continue;
    const full = coauthors.nodeValue;
    const update = () => { coauthors.nodeValue = desktop.matches ? " et al." : full; };
    update();
    desktop.addEventListener("change", update);
  }

  // The four topics remain visible. A direct link to Research opens the full section.
  function revealResearch() {
    if (desktop.matches && location.hash === "#research") overview.open = true;
  }

  function setResearchLayout() {
    if (!research || !interests) return;
    if (desktop.matches) {
      summary.append(interests);
      overview.append(summary, ...research.children);
      research.append(overview);
      revealResearch();
    } else if (overview.isConnected) {
      document.querySelector("#about").append(interests);
      summary.remove();
      overview.replaceWith(...overview.children);
    }
  }

  function addControls(paper, index) {
    const links = paper.querySelector(".publication-links");
    const results = paper.querySelector(".publication-highlights");
    const extension = paper.querySelector(".publication-extension");
    if (!links) return;

    function addToggle(label, panel, key) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "paper-toggle";
      button.textContent = label;
      panel.id = key + "-" + (index + 1);
      button.setAttribute("aria-controls", panel.id);
      links.insertBefore(button, links.querySelector("a"));
      return button;
    }

    if (results) {
      const button = addToggle(results.querySelector("summary").textContent, results, "results");
      const sync = () => button.setAttribute("aria-expanded", String(results.open));
      sync();
      button.onclick = () => {
        results.open = !results.open;
        sync();
      };
      results.ontoggle = sync;
    }

    if (extension) {
      const button = addToggle(extension.querySelector(".publication-extension-kicker").textContent, extension, "extension");
      // Keep the supplement's links after the controls in keyboard order.
      paper.append(extension);
      extension.hidden = true;
      button.setAttribute("aria-expanded", "false");
      button.onclick = () => {
        extension.hidden = !extension.hidden;
        button.setAttribute("aria-expanded", String(!extension.hidden));
      };
    }
    paper.classList.add("inline-controls");
  }

  function restoreMobile(paper) {
    paper.classList.remove("inline-controls");
    paper.querySelectorAll(".paper-toggle").forEach(button => button.remove());
    const results = paper.querySelector(".publication-highlights");
    if (results) {
      results.ontoggle = null;
      results.removeAttribute("id");
    }
    const extension = paper.querySelector(".publication-extension");
    if (extension) {
      extension.removeAttribute("id");
      extension.hidden = false;
      const media = paper.querySelector(".publication-media-pair");
      if (media) media.append(extension);
      else paper.querySelector(".publication-links").before(extension);
    }
  }

  // Reuse the actual project figures and their original image, PDF and GIF links.
  // Restore the same gallery order on a narrow screen without cloning any media.
  function projectLayout(body, index) {
    const intro = body.querySelector(".project-intro");
    const framework = body.querySelector(".project-method");
    const gallery = body.querySelector(".project-figures");
    const figures = Array.from(gallery.children);
    const demos = figures.filter(figure => /\.gif$/i.test(figure.querySelector("a").pathname));
    const controls = document.createElement("div");
    controls.className = "project-controls";
    const panels = [];
    function addPanel(label, items) {
      if (!items.length) return;
      const panel = document.createElement("div");
      panel.className = "project-panel";
      panel.id = "project-" + (index + 1) + "-" + label.toLowerCase();
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.textContent = label;
      toggle.setAttribute("aria-controls", panel.id);
      toggle.addEventListener("click", () => select(panel.hidden ? panel : null));
      controls.append(toggle);
      panels.push({ panel, toggle, items });
    }
    function select(active) {
      for (const { panel, toggle } of panels) {
        panel.hidden = active !== panel;
        toggle.setAttribute("aria-expanded", String(!panel.hidden));
      }
    }
    addPanel("Framework", [framework]);
    addPanel("Results", figures.filter(figure => !demos.includes(figure)));
    addPanel("Demos", demos);
    return () => {
      if (desktop.matches) {
        select(null);
        intro.append(controls);
        for (const { panel, items } of panels) {
          panel.append(...items);
          body.append(panel);
        }
        gallery.remove();
        body.classList.add("project-compact");
      } else if (controls.isConnected) {
        body.classList.remove("project-compact");
        gallery.append(...figures);
        body.append(framework, gallery);
        controls.remove();
        panels.forEach(({ panel }) => panel.remove());
      }
    };
  }

  const projectLayouts = Array.from(
    document.querySelectorAll("#projects .project-body-with-method:has(.project-figures)"),
    projectLayout
  );
  const notes = document.querySelector("#notes");
  const allNotes = document.createElement("a");
  allNotes.href = "blog.html";
  allNotes.className = "all-notes";
  allNotes.textContent = "All notes →";

  function updateNoteCount() {
    const count = notes.querySelectorAll('.homepage-notes a[href^="blog.html#"]').length;
    if (count) allNotes.textContent = "All " + count + " notes →";
  }

  // The homepage fetches its reading list only when Notes comes into view.
  const noteObserver = new MutationObserver(updateNoteCount);
  function setCardLayout() {
    projectLayouts.forEach(update => update());
    if (!notes) return;
    if (desktop.matches) {
      notes.append(allNotes);
      updateNoteCount();
      noteObserver.observe(notes.querySelector(".homepage-notes"), { childList: true });
    } else {
      noteObserver.disconnect();
      allNotes.remove();
    }
  }

  document.querySelector('#desktop-navigation [href="#research"]')?.addEventListener("click", () => {
    overview.open = true;
  });
  window.addEventListener("hashchange", revealResearch);
  setResearchLayout();
  setCardLayout();
  if (desktop.matches) papers.forEach(addControls);
  desktop.addEventListener("change", () => {
    setResearchLayout();
    setCardLayout();
    papers.forEach(desktop.matches ? addControls : restoreMobile);
  });
})();
