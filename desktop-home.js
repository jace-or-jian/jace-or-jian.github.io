// Both layouts share the same content, controls and open panels across rotation.
(() => {
  const papers = document.querySelectorAll("#publications .publication");
  const phone = window.matchMedia("(max-width: 620px)");
  const mobile = window.matchMedia("(max-width: 820px)");
  const research = document.querySelector("#research");
  const interests = document.querySelector("#research-strip");
  if (research && interests) research.prepend(interests);
  document.querySelector("#about .hero").prepend(document.getElementById("profile-name"));

  // Entries without a short byline may still have a full first-author list.
  for (const paper of papers) {
    const author = paper.querySelector(".publication-author-self");
    const coauthors = author?.nextSibling;
    if (!author?.previousSibling?.textContent && coauthors?.nodeValue?.startsWith(", ")) {
      coauthors.nodeValue = " et al.";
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
    // Put the DOI beside the year when the controls wrap to a second line.
    const doi = links.querySelector('a[href^="https://doi.org/"]');
    if (doi) {
      const citation = paper.querySelector(".publication-meta");
      const placeDoi = () => (phone.matches ? citation : links).append(doi);
      placeDoi();
      phone.addEventListener("change", placeDoi);
    }

    // On small screens a long abstract would push the newly opened results off screen.
    links.addEventListener("click", event => {
      const active = event.target.closest('button[aria-expanded="true"]');
      if (!mobile.matches || !active) return;
      for (const button of links.querySelectorAll('button[aria-expanded="true"]')) {
        if (button === active) continue;
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        if (panel instanceof HTMLDetailsElement) panel.open = false;
        else panel.hidden = true;
        button.setAttribute("aria-expanded", "false");
      }
    });
    paper.classList.add("inline-controls");
  }

  // Move the original figures, preserving their image, PDF, and animation links.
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
    select(null);
    intro.append(controls);
    for (const { panel, items } of panels) {
      panel.append(...items);
      body.append(panel);
    }
    gallery.remove();
    body.classList.add("project-compact");
  }

  papers.forEach(addControls);
  document.querySelectorAll("#projects .project-body-with-method:has(.project-figures)").forEach(projectLayout);

  const notes = document.querySelector("#notes");
  if (notes) {
    const allNotes = document.createElement("a");
    allNotes.href = "blog.html";
    allNotes.className = "all-notes";
    allNotes.textContent = "All notes →";
    notes.append(allNotes);
  }
})();
