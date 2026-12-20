(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;
  const isBlog = document.body.dataset.page === "blog";
  const mobile = window.matchMedia("(max-width: 820px)");

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const externalLink = (label, url, className = "") => {
    const link = el("a", className, label);
    link.href = url;
    if (url.startsWith("http") || /\.pdf(?:$|[?#])/i.test(url)) {
      link.target = "_blank";
      link.rel = "noreferrer";
    }
    return link;
  };

  const makeSection = (id, eyebrow, title) => {
    const icons = { research: "🔬", publications: "📝", projects: "🛰️", awards: "🏅", news: "🔥" };
    const section = el("section", "section-block");
    section.id = id;
    section.dataset.section = id;
    const heading = el("div", "section-heading");
    const text = el("div");
    const headingText = document.body.classList.contains("theme-editorial")
      ? title
      : `${icons[id] ?? ""} ${title}`.trim();
    text.append(el("p", "section-kicker", eyebrow), el("h2", "section-title", headingText));
    const sectionNumber = document.querySelectorAll("#dynamic-sections > .section-block").length + 1;
    heading.append(text, el("span", "section-index", String(sectionNumber).padStart(2, "0")));
    section.append(heading);
    return section;
  };

  const renderProfile = () => {
    const profile = data.profile;
    document.title = `${profile.name} · Academic Homepage`;
    document.querySelector('meta[name="description"]').content = `Academic homepage of ${profile.name} — research, publications, projects, and news.`;
    document.getElementById("profile-name").textContent = profile.name;

    const photo = document.getElementById("profile-photo");
    photo.src = profile.photo;
    photo.alt = profile.photoAlt;

    const meta = document.getElementById("profile-meta");
    meta.append(
      profileMetaItem("Location", profile.location, "location"),
      profileMetaItem("Email", profile.email, "email"),
    );

    const links = document.getElementById("profile-links");
    profile.links.forEach((item) => links.append(externalLink(item.label, item.url, "profile-link")));
  };

  const profileMetaItem = (label, value, type) => {
    const item = el("div", "meta-item");
    const icon = el("span", "meta-icon", type === "email" ? "↗" : "⌖");
    icon.setAttribute("aria-hidden", "true");
    const content = type === "email" ? externalLink(value, `mailto:${value}`) : el("span", "", value);
    content.setAttribute("aria-label", `${label}: ${value}`);
    item.append(icon, content);
    return item;
  };

  const renderNavigation = () => {
    const desktop = document.getElementById("desktop-navigation");
    const mobileNav = document.getElementById("mobile-navigation");
    const navigation = data.navigation.flatMap(item => {
      if (["publications", "projects", "awards"].includes(item.id)) return [];
      if (item.id === "research") return [item, { id: "experience", label: "Research Experience" }, { id: "notes", label: "Notes" }];
      return [item];
    });
    navigation.forEach((item) => {
      const sectionData = ["about", "experience", "notes"].includes(item.id) ? { show: true } : data[item.id];
      if (sectionData && sectionData.show !== false) {
        const href = item.id === "notes" ? "blog.html" : `${isBlog ? "index.html" : ""}#${item.id}`;
        [desktop, mobileNav].forEach((container) => {
          const link = externalLink(item.label, href, "nav-link");
          link.dataset.target = item.id;
          if (item.id === "notes" && isBlog) {
            link.classList.add("is-active");
            link.setAttribute("aria-current", "true");
          }
          container.append(link);
        });
      }
    });
  };

  const renderAbout = () => {
    document.getElementById("hero-heading").textContent = data.about.heading;
    const copy = document.getElementById("intro-copy");
    if (copy.children.length !== data.about.paragraphs.length ||
        data.about.paragraphs.some((paragraph, index) => copy.children[index].textContent !== paragraph)) {
      copy.replaceChildren(...data.about.paragraphs.map(paragraph => el("p", "", paragraph)));
    }

    const actions = document.getElementById("hero-actions");
    data.about.actions.forEach((action) => {
      if (action.kind === "copy-email") {
        const button = el("button", `button button-${action.style}`, `${action.label}  ⧉`);
        button.type = "button";
        button.dataset.copyEmail = data.profile.email;
        button.dataset.defaultLabel = button.textContent;
        button.setAttribute("aria-live", "polite");
        actions.append(button);
        return;
      }

      let url = action.url;
      if (action.label.toLowerCase().includes("email")) url = `mailto:${data.profile.email}`;
      if (action.label.toLowerCase().includes("cv") && data.profile.cv) url = data.profile.cv;
      actions.append(externalLink(`${action.label}  ↗`, url, `button button-${action.style}`));
    });

    const strip = document.getElementById("research-strip");
    strip.append(el("p", "strip-label", "Research interests"));
    const tags = el("div", "interest-tags");
    data.about.interests.forEach((interest) => tags.append(el("span", "interest-tag", interest)));
    strip.append(tags);
  };

  const renderResearch = (root) => {
    const section = makeSection("research", data.research.eyebrow, data.research.title);
    if (data.research.intro) section.append(el("p", "section-intro", data.research.intro));
    const grid = el("ul", "research-grid simple-list");
    data.research.items.forEach((item) => {
      const card = el("li", "research-card");
      if (document.body.classList.contains("theme-editorial") && item.number) {
        card.append(el("span", "research-number", item.number));
      }
      card.append(el("strong", "", item.title));
      if (item.description) {
        const separator = document.body.classList.contains("theme-editorial") ? "" : ": ";
        card.append(el("span", "research-description", `${separator}${item.description}`));
      }
      grid.append(card);
    });
    section.append(grid);
    root.append(section);
  };

  const renderPublications = (root) => {
    const section = makeSection("publications", data.publications.eyebrow, data.publications.title);
    const list = el("div", "publication-list");

    const authorLine = (authors) => {
      const line = el("p", "publication-authors");
      const selfName = data.profile.name;
      const selfIndex = authors.indexOf(selfName);

      if (selfIndex === -1) {
        line.textContent = authors;
        return line;
      }

      line.append(
        document.createTextNode(authors.slice(0, selfIndex)),
        el("strong", "publication-author-self", selfName),
        document.createTextNode(authors.slice(selfIndex + selfName.length)),
      );
      return line;
    };

    data.publications.items.forEach((item, index) => {
      const article = el("article", `publication${item.featured ? " publication-featured" : ""}`);
      const meta = el("div", "publication-meta");
      meta.append(el("span", "publication-year", item.year), el("span", "publication-venue", item.venue));
      const body = el("div", "publication-body");
      body.append(el("h3", "", item.title), authorLine(item.shortAuthors || item.authors));
      if (item.description) body.append(el("p", "publication-description", item.description));
      if (item.supplement) {
        const { label, description, linkLabel, url, cover, figure } = item.supplement;
        const supplement = el("aside", "publication-extension");
        supplement.append(
          el("p", "publication-extension-kicker", "Research Extension"),
          el("h4", "publication-extension-title", label),
          el("p", "publication-extension-description", description),
        );
        if (cover && figure) {
          const previews = el("div", "publication-extension-previews");
          [
            { ...cover, label: linkLabel, url },
            figure,
          ].forEach((preview) => {
            const link = externalLink("", preview.url || preview.src, "publication-extension-preview");
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            const image = el("img");
            image.src = preview.src;
            image.alt = preview.alt;
            image.width = preview.width;
            image.height = preview.height;
            image.loading = "lazy";
            image.decoding = "async";
            const caption = el("span", "publication-extension-preview-caption", preview.label);
            const arrow = el("span", "", "↗");
            arrow.setAttribute("aria-hidden", "true");
            caption.append(arrow);
            link.append(image, caption);
            previews.append(link);
          });
          supplement.append(previews);
        } else {
          supplement.append(externalLink(`${linkLabel} ↗`, url, "publication-extension-link"));
        }
        body.append(supplement);
      }
      if (item.supplementaryNote) body.append(el("p", "publication-supplementary", item.supplementaryNote));
      if (item.manuscriptNote) body.append(el("p", "publication-manuscript-note", item.manuscriptNote));
      if (item.figures?.length) {
        const gallery = el(
          "div",
          `publication-figures${item.figures.length === 1 ? " publication-figures-single" : ""}`,
        );
        item.figures.forEach((figure) => {
          const figureElement = el("figure", "publication-figure");
          const imageLink = document.createElement("a");
          imageLink.href = figure.src;
          imageLink.target = "_blank";
          imageLink.rel = "noopener noreferrer";
          imageLink.setAttribute("aria-label", `Open full-size figure: ${figure.caption || item.title}`);

          const image = document.createElement("img");
          image.src = figure.src;
          image.alt = figure.alt || "";
          image.loading = "lazy";
          image.decoding = "async";
          imageLink.append(image);
          figureElement.append(imageLink);
          if (figure.caption) figureElement.append(el("figcaption", "", figure.caption));
          gallery.append(figureElement);
        });
        body.append(gallery);
      }
      article.append(meta, body);
      if (item.abstract || item.links?.length) {
        const links = el("div", "publication-links");
        if (item.abstract) {
          const toggle = el("button", "publication-abstract-toggle", "Abstract");
          const copy = el("p", "publication-abstract-copy", item.abstract);
          copy.id = `abstract-${index + 1}`;
          copy.hidden = true;
          toggle.type = "button";
          toggle.setAttribute("aria-controls", copy.id);
          toggle.setAttribute("aria-expanded", "false");
          toggle.addEventListener("click", () => {
            copy.hidden = !copy.hidden;
            toggle.setAttribute("aria-expanded", String(!copy.hidden));
          });
          links.append(toggle);
          article.append(copy);
        }
        item.links?.forEach((link) => links.append(externalLink(`${link.label} ↗`, link.url)));
        body.append(links);
      }
      if (item.highlights) {
        const details = el("details", "publication-highlights");
        const summary = el("summary", "publication-highlights-toggle", item.highlights.label || "Method & key results");
        const panel = el("div", "publication-highlights-content");
        if (item.highlights.insight) {
          const insight = item.highlights.insight;
          const overview = el("section", "publication-insight");
          overview.append(
            el("p", "publication-insight-kicker", "Risk-aware perspective"),
            el("h4", "publication-insight-title", insight.title),
            el("p", "publication-insight-intro", insight.intro),
          );
          const charts = el("div", "publication-insight-charts");
          insight.figures.forEach((figure) => {
            const card = el("figure", "publication-insight-chart");
            const caption = el("figcaption");
            caption.append(el("h5", "", figure.title), el("p", "", figure.caption));
            const link = externalLink("", figure.src);
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.setAttribute("aria-label", `Open full-size figure: ${figure.title}`);
            const image = el("img");
            image.src = figure.src;
            image.alt = figure.alt;
            image.width = figure.width;
            image.height = figure.height;
            image.loading = "lazy";
            image.decoding = "async";
            link.append(image);
            card.append(caption, link, el("p", "publication-insight-source", figure.source));
            charts.append(card);
          });
          const takeaway = el("p", "publication-insight-takeaway");
          takeaway.append(el("strong", "", "Why this matters. "), document.createTextNode(insight.takeaway));
          overview.append(charts, takeaway, el("p", "publication-insight-note", insight.note));
          panel.append(overview);
        }
        panel.append(el("p", "publication-highlights-intro", item.highlights.intro));
        const grid = el("div", "publication-highlights-grid");
        if (item.highlights.steps?.length) {
          const flow = el("figure", "method-flow");
          flow.append(el("figcaption", "highlight-title", "From observations to resilient beamforming"));
          const steps = el("ol", "method-flow-steps");
          item.highlights.steps.forEach((step) => {
            const node = el("li");
            node.append(el("strong", "", step.title), el("span", "", step.text));
            steps.append(node);
          });
          flow.append(steps, el("p", "highlight-source", "Method overview"));
          grid.append(flow);
        }
        item.highlights.figures.forEach((figure) => {
          const card = el("figure", `publication-figure highlight-figure${figure.featured ? " highlight-featured" : ""}`);
          const link = externalLink("", figure.src);
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.setAttribute("aria-label", `Open full-size figure: ${figure.title}`);
          const image = el("img");
          image.src = figure.src;
          image.alt = figure.alt;
          image.loading = "lazy";
          image.decoding = "async";
          link.append(image);
          const caption = el("figcaption");
          caption.append(el("strong", "highlight-title", figure.title), el("p", "", figure.caption), el("span", "highlight-source", figure.source));
          card.append(link, caption);
          grid.append(card);
        });
        panel.append(grid);
        details.append(summary, panel);
        article.append(details);
      }
      const extension = body.querySelector(":scope > .publication-extension");
      const scene = body.querySelector(":scope > .publication-figures");
      if (extension && scene) {
        const media = el("div", "publication-media-pair");
        extension.before(media);
        media.append(scene, extension);
        body.classList.add("publication-body-with-extension");
      }
      list.append(article);
    });
    // Move the existing controls, preserving focus order and each paper's open state.
    const placePaperLinks = () => {
      for (const article of list.children) {
        const body = article.querySelector(".publication-body");
        const links = body.querySelector(".publication-links");
        if (!links) continue;
        const abstract = article.querySelector(".publication-abstract-copy");
        const media = body.querySelector(".publication-media-pair, .publication-figures");
        if (mobile.matches && media) {
          media.before(links);
          if (abstract) links.after(abstract);
        } else {
          body.append(links);
          if (abstract) body.after(abstract);
        }
      }
    };
    if (mobile.matches) placePaperLinks();
    mobile.addEventListener("change", placePaperLinks);
    section.append(list);
    if (data.publications.note) section.append(el("p", "section-note", data.publications.note));
    root.append(section);
  };

  const renderProjectFigure = (figure, projectTitle) => {
    const figureElement = el("figure", "project-figure");
    const imageLink = document.createElement("a");
    imageLink.href = figure.url || figure.src;
    imageLink.target = "_blank";
    imageLink.rel = "noopener noreferrer";
    imageLink.setAttribute("aria-label", `Open full-size figure: ${figure.caption || projectTitle}`);

    const image = document.createElement("img");
    image.alt = figure.alt || "";
    if (figure.width && figure.height) {
      image.width = figure.width;
      image.height = figure.height;
    }
    image.loading = figure.loading || "lazy";
    image.decoding = "async";
    image.src = figure.src;
    imageLink.append(image);
    figureElement.append(imageLink);
    if (figure.caption) figureElement.append(el("figcaption", "", figure.caption));
    return figureElement;
  };

  const renderProjects = (root) => {
    const section = makeSection("projects", data.projects.eyebrow, data.projects.title);
    const list = el("div", "project-list");
    data.projects.items.forEach((item) => {
      const article = el("article", "project");
      const meta = el("div", "project-meta");
      meta.append(el("span", "project-period", item.period), el("span", "project-status", item.status));

      const body = el("div", "project-body");
      const intro = item.scene ? el("div", "project-intro") : body;
      if (item.scene) intro.append(meta);
      intro.append(el("h3", "", item.title));
      if (item.description) intro.append(el("p", "project-description", item.description));
      if (item.scene) {
        body.classList.add("project-body-with-scene");
        if (item.method) {
          const overview = el("div", "project-overview");
          const scene = renderProjectFigure(item.scene, item.title);
          scene.classList.add("project-scene");
          const visuals = el("div", "project-visuals");
          visuals.append(scene);
          overview.append(intro, visuals);
          body.append(overview);
        } else {
          intro.append(renderProjectFigure(item.scene, item.title));
          body.append(intro);
        }
      }

      if (item.method) {
        body.classList.add("project-body-with-method");
        const method = renderProjectFigure(item.method, item.title);
        method.classList.add("project-method");
        body.append(method);
      }

      if (item.figures?.length) {
        const gallery = el("div", "project-figures");
        item.figures.forEach((figure) => {
          gallery.append(renderProjectFigure(figure, item.title));
        });
        body.append(gallery);
      }

      if (!item.scene) article.append(meta);
      article.append(body);
      list.append(article);
    });
    section.append(list);
    root.append(section);
  };

  const renderAwards = (root) => {
    const section = makeSection("awards", data.awards.eyebrow, data.awards.title);
    const list = el("div", "award-list");
    data.awards.items.forEach((item) => {
      const award = el("article", "award-item");
      award.append(el("p", "award-year", item.year));
      const body = el("div");
      body.append(el("h3", "", item.title), el("p", "", item.organization));
      award.append(body);
      list.append(award);
    });
    section.append(list);
    root.append(section);
  };

  const renderNews = (root) => {
    const section = makeSection("news", data.news.eyebrow, data.news.title);
    const list = el("div", "news-list");
    data.news.items.forEach((item, index) => {
      const row = el("article", "news-item");
      row.append(el("time", "news-date", item.date), el("p", "", item.text));
      if (index === 0) row.append(el("span", "new-badge", "Latest"));
      list.append(row);
    });
    section.append(list);
    root.append(section);
  };

  const makeDisclosure = (id, title, subtitle) => {
    const section = el("section", "section-block disclosure-section");
    section.id = id;
    section.dataset.section = id;
    const details = el("details", "section-disclosure");
    details.open = true;
    const summary = el("summary", "disclosure-toggle");
    const copy = el("div", "disclosure-copy");
    copy.append(el("h2", "", title), el("p", "", subtitle));
    const action = el("span", "disclosure-action");
    action.setAttribute("aria-hidden", "true");
    action.append(el("span", "disclosure-show", "Explore"), el("span", "disclosure-hide", "Collapse"), el("span", "disclosure-chevron", "⌄"));
    summary.append(copy, action);
    const content = el("div", "disclosure-content");
    details.append(summary, content);
    section.append(details);
    return { section, content };
  };

  const renderExperience = (root) => {
    const { section, content } = makeDisclosure("experience", "Research Experience", "Publications & projects");
    if (data.publications?.show !== false) renderPublications(content);
    if (data.projects?.show !== false) renderProjects(content);
    content.querySelectorAll("h3").forEach(heading => {
      const replacement = el("h4", heading.className, heading.textContent);
      heading.replaceWith(replacement);
    });
    content.querySelectorAll("h2").forEach(heading => {
      heading.replaceWith(el("h3", heading.className, heading.textContent));
    });
    content.querySelectorAll("[data-section]").forEach(child => child.removeAttribute("data-section"));
    root.append(section);
  };

  const notesSource = document.currentScript?.dataset.notesSrc;

  const renderNotes = (root) => {
    const { section, content } = makeDisclosure("notes", "Notes & Reflections", "Some thoughts I’ve written down.");
    const list = el("ul", "homepage-notes");
    const fallback = el("li");
    fallback.append(externalLink("Browse notes", "blog.html"));
    list.append(fallback);
    content.append(list);
    root.append(section);
    if (!notesSource) return;

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      const postsScript = document.createElement("script");
      postsScript.src = notesSource;
      postsScript.addEventListener("load", () => {
        const posts = (window.BLOG_POSTS || []).filter(post => post.published !== false);
        if (!posts.length) return;
        list.replaceChildren(...posts.map(post => {
          const item = el("li");
          const link = externalLink(post.title, `blog.html#${encodeURIComponent(post.slug)}`);
          link.lang = post.lang || "en";
          const arrow = el("span", "", "→");
          arrow.setAttribute("aria-hidden", "true");
          link.append(arrow);
          item.append(link);
          return item;
        }));
        // Loading the notes expands the list immediately above the News anchor.
        if (mobile.matches && location.hash === "#news") {
          document.getElementById("news")?.scrollIntoView({ block: "start" });
        }
      }, { once: true });
      document.head.append(postsScript);
    }, { rootMargin: "200px" });
    observer.observe(list);
  };

  const renderSections = () => {
    const root = document.getElementById("dynamic-sections");
    const renderers = { research: renderResearch, experience: renderExperience, notes: renderNotes, news: renderNews };
    Object.entries(renderers).forEach(([key, renderer]) => {
      if (data[key]?.show !== false) renderer(root);
    });
    const revealAnchor = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;
      const details = target.matches(".disclosure-section") ? target.querySelector("details") : target.closest("details");
      if (details) {
        details.open = true;
        requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
      }
    };
    window.addEventListener("hashchange", revealAnchor);
    revealAnchor();
  };

  // Mobile image links open the original in place. Keep links to papers and
  // PDFs, modified clicks, and the desktop hover/keyboard behavior intact.
  const addFigureViewer = () => {
    if (!window.HTMLDialogElement) return;
    const selector = ".publication-figure a, .publication-insight-chart a, .publication-extension-preview, .project-figure a, .note-figure-link";
    let viewer;

    const show = link => {
      const dialog = el("dialog", "figure-viewer");
      dialog.setAttribute("aria-label", "Figure preview");
      const bar = el("div", "figure-toolbar");
      const back = el("button", "", "← Back");
      const zoom = el("button", "", "Zoom in");
      const original = externalLink("Original ↗", link.href);
      original.target = "_blank";
      original.rel = "noopener noreferrer";
      const pane = el("div", "figure-pane");
      const image = el("img");
      image.alt = link.querySelector("img").alt;
      image.src = link.href;
      pane.append(image);
      bar.append(back, zoom, original);
      dialog.append(bar, pane);
      document.body.append(dialog);
      viewer = dialog;
      const toggleZoom = () => {
        if (!image.naturalWidth) return;
        const enlarged = pane.classList.toggle("is-zoomed");
        const fitWidth = Math.min(pane.clientWidth, pane.clientHeight * image.naturalWidth / image.naturalHeight);
        image.style.width = enlarged ? fitWidth * 2.5 + "px" : "";
        zoom.textContent = enlarged ? "Fit image" : "Zoom in";
        pane.scrollLeft = (pane.scrollWidth - pane.clientWidth) / 2;
        pane.scrollTop = (pane.scrollHeight - pane.clientHeight) / 2;
      };
      image.addEventListener("click", toggleZoom);
      zoom.addEventListener("click", toggleZoom);
      const dismiss = () => {
        if (history.state?.figureUrl) history.back();
        else dialog.close();
      };
      back.addEventListener("click", dismiss);
      dialog.addEventListener("cancel", event => {
        event.preventDefault();
        dismiss();
      });
      dialog.addEventListener("close", () => {
        dialog.remove();
        if (viewer === dialog) viewer = undefined;
      });
      dialog.showModal();
    };

    document.addEventListener("click", event => {
      if (!mobile.matches || event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = event.target.closest(selector);
      if (!link || !/\.(png|jpe?g|gif|webp|svg)$/i.test(link.pathname)) return;
      event.preventDefault();
      // Keep the article hash and the reading position when using browser Back.
      history.pushState({ figureUrl: link.href }, "");
      show(link);
    });
    mobile.addEventListener("change", () => {
      if (!mobile.matches && viewer?.open) viewer.close();
    });
    window.addEventListener("popstate", event => {
      if (viewer?.open) viewer.close();
      if (mobile.matches && event.state?.figureUrl) {
        const link = [...document.querySelectorAll(selector)].find(a => a.href === event.state.figureUrl);
        if (link) show(link);
      }
    });
  };

  const addInteractions = () => {
    addFigureViewer();
    const copyWithSelection = (value) => {
      const textArea = document.createElement("textarea");
      textArea.value = value;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.append(textArea);
      textArea.select();
      const copied = document.execCommand("copy");
      textArea.remove();
      return copied;
    };

    const copyText = async (value) => {
      if (copyWithSelection(value)) return;
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        return;
      }
      throw new Error("Clipboard copy was not available");
    };

    const copyEmailButton = document.querySelector("[data-copy-email]");
    let copyFeedbackTimer;
    copyEmailButton?.addEventListener("click", async () => {
      window.clearTimeout(copyFeedbackTimer);
      copyEmailButton.disabled = true;

      try {
        await copyText(copyEmailButton.dataset.copyEmail);
        copyEmailButton.textContent = "Email copied  ✓";
        copyEmailButton.classList.add("is-copied");
      } catch (error) {
        console.error("Email copy failed", error);
        copyEmailButton.textContent = copyEmailButton.dataset.copyEmail;
      }

      copyFeedbackTimer = window.setTimeout(() => {
        copyEmailButton.textContent = copyEmailButton.dataset.defaultLabel;
        copyEmailButton.classList.remove("is-copied");
        copyEmailButton.disabled = false;
      }, 2200);
    });

    const button = document.querySelector(".menu-button");
    const nav = document.querySelector(".mobile-nav");
    const setMenu = open => {
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    };
    const menuOpen = () => nav.classList.contains("is-open");
    button.addEventListener("click", () => setMenu(!menuOpen()));
    document.addEventListener("click", event => {
      if (!menuOpen() || button.contains(event.target)) return;
      if (!nav.contains(event.target) || event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (menuOpen() && event.key === "Escape") {
        setMenu(false);
        button.focus();
      }
    });
    document.addEventListener("focusin", event => {
      if (menuOpen() && !nav.contains(event.target) && event.target !== button) setMenu(false);
    });
    mobile.addEventListener("change", () => setMenu(false));

    const links = document.querySelectorAll(".nav-link");
    if (!isBlog) {
      const sections = [...document.querySelectorAll("[data-section]")];
      let navigationFrame;
      const updateActiveSection = () => {
        navigationFrame = undefined;
        const readingLine = Math.min(140, window.innerHeight * 0.25);
        let current = sections[0];
        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= readingLine) current = section;
        });
        // The short News section may reach the bottom before it reaches the reading line.
        if (mobile.matches && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
          current = sections.at(-1);
        }
        links.forEach((link) => {
          const active = link.dataset.target === current?.id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      };
      const scheduleNavigationUpdate = () => {
        if (navigationFrame === undefined) navigationFrame = requestAnimationFrame(updateActiveSection);
      };
      window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
      window.addEventListener("resize", scheduleNavigationUpdate);
      document.querySelectorAll("details").forEach((details) => {
        details.addEventListener("toggle", scheduleNavigationUpdate);
      });
      updateActiveSection();
    }

    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const preview = el("div", "image-hover-preview");
    const previewImage = document.createElement("img");
    preview.setAttribute("aria-hidden", "true");
    preview.append(previewImage);
    document.body.append(preview);

    let previewTimer;
    let pendingPreviewImage;
    let pendingPointerEvent;

    const hideImagePreview = () => {
      window.clearTimeout(previewTimer);
      previewTimer = undefined;
      pendingPreviewImage = undefined;
      pendingPointerEvent = undefined;
      preview.classList.remove("is-visible");
    };

    const showImagePreview = (image, pointerEvent) => {
      if (!hoverQuery.matches || !image.complete || !image.naturalWidth) return;

      const sourceRect = image.getBoundingClientRect();
      const viewportPadding = 16;
      const scale = 1.75;
      const maxWidth = window.innerWidth - viewportPadding * 2;
      const maxHeight = window.innerHeight - viewportPadding * 2;
      const isPortrait = image.id === "profile-photo";

      let width;
      let height;
      if (isPortrait) {
        width = Math.min(sourceRect.width * scale, maxWidth, maxHeight);
        height = width;
      } else {
        const aspectRatio = image.naturalWidth / image.naturalHeight;
        const previewStyle = window.getComputedStyle(preview);
        const horizontalInset = parseFloat(previewStyle.paddingLeft) + parseFloat(previewStyle.paddingRight)
          + parseFloat(previewStyle.borderLeftWidth) + parseFloat(previewStyle.borderRightWidth);
        const verticalInset = parseFloat(previewStyle.paddingTop) + parseFloat(previewStyle.paddingBottom)
          + parseFloat(previewStyle.borderTopWidth) + parseFloat(previewStyle.borderBottomWidth);
        // Scale the visible image inside its object-fit container, preserving its ratio.
        const displayedWidth = Math.min(sourceRect.width, sourceRect.height * aspectRatio);
        const contentWidth = Math.min(displayedWidth * scale, maxWidth - horizontalInset,
          (maxHeight - verticalInset) * aspectRatio);
        width = contentWidth + horizontalInset;
        height = contentWidth / aspectRatio + verticalInset;
      }

      const hasPointer = Number.isFinite(pointerEvent?.clientX) && Number.isFinite(pointerEvent?.clientY);
      const pointerX = hasPointer ? pointerEvent.clientX : sourceRect.left + sourceRect.width / 2;
      const pointerY = hasPointer ? pointerEvent.clientY : sourceRect.top + sourceRect.height / 2;
      const anchorX = Math.max(0, Math.min(1, (pointerX - sourceRect.left) / sourceRect.width));
      const anchorY = Math.max(0, Math.min(1, (pointerY - sourceRect.top) / sourceRect.height));

      let left = pointerX - width * anchorX;
      let top = pointerY - height * anchorY;
      left = Math.max(viewportPadding, Math.min(left, window.innerWidth - viewportPadding - width));
      top = Math.max(viewportPadding, Math.min(top, window.innerHeight - viewportPadding - height));

      previewImage.src = image.currentSrc || image.src;
      preview.classList.toggle("is-portrait", isPortrait);
      preview.style.width = `${width}px`;
      preview.style.height = `${height}px`;
      preview.style.left = `${left}px`;
      preview.style.top = `${top}px`;
      preview.style.transformOrigin = `${anchorX * 100}% ${anchorY * 100}%`;
      preview.classList.add("is-visible");
    };

    const scheduleImagePreview = (image, pointerEvent) => {
      window.clearTimeout(previewTimer);
      pendingPreviewImage = image;
      pendingPointerEvent = { clientX: pointerEvent.clientX, clientY: pointerEvent.clientY };
      previewTimer = window.setTimeout(() => {
        const imageToShow = pendingPreviewImage;
        const pointerToUse = pendingPointerEvent;
        previewTimer = undefined;
        pendingPreviewImage = undefined;
        pendingPointerEvent = undefined;
        showImagePreview(imageToShow, pointerToUse);
      }, 1000);
    };

    document
      .querySelectorAll(".portrait-frame img, .publication-figure img, .project-figure img")
      .forEach((image) => {
        const trigger = image.closest("a") || image;
        trigger.classList.add("image-preview-trigger");
        trigger.addEventListener("pointerenter", (event) => scheduleImagePreview(image, event));
        trigger.addEventListener("pointermove", (event) => {
          if (pendingPreviewImage === image) {
            pendingPointerEvent = { clientX: event.clientX, clientY: event.clientY };
          }
        });
        trigger.addEventListener("pointerleave", hideImagePreview);
        trigger.addEventListener("focus", () => showImagePreview(image));
        trigger.addEventListener("blur", hideImagePreview);
      });

    window.addEventListener("resize", hideImagePreview);
    window.addEventListener("scroll", hideImagePreview, { passive: true });
  };

  document.querySelectorAll("[data-short-name]").forEach((node) => (node.textContent = data.profile.shortName));
  document.querySelectorAll("[data-initials]").forEach((node) => (node.textContent = data.profile.initials));
  renderNavigation();
  if (!isBlog) {
    renderProfile();
    renderAbout();
    renderSections();
  }
  addInteractions();
  document.getElementById("current-year").textContent = new Date().getFullYear();
})();
