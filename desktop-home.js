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

  document.querySelector('#desktop-navigation [href="#research"]')?.addEventListener("click", () => {
    overview.open = true;
  });
  window.addEventListener("hashchange", revealResearch);
  setResearchLayout();
  if (desktop.matches) papers.forEach(addControls);
  desktop.addEventListener("change", () => {
    setResearchLayout();
    papers.forEach(desktop.matches ? addControls : restoreMobile);
  });
})();
