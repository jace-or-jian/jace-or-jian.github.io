(function () {
  "use strict";
  const root = document.getElementById("blog-content");
  const posts = (window.BLOG_POSTS || []).filter(p => p.published !== false);
  const node = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const link = (text, href, cls) => {
    const a = node("a", cls, text); a.href = href; return a;
  };
  const appendInline = (element, content) => {
    if (content && Array.isArray(content.parts) && content.parts.length) {
      content.parts.forEach(part => {
        const tag = ["strong", "em", "sub", "sup"].includes(part.tag) ? part.tag : "span";
        element.append(node(tag, "", part.text));
      });
    } else element.textContent = typeof content === "string" ? content : content.text;
  };

  // The URL hash identifies the post. Jump between its sections without
  // changing the hash or triggering the post renderer again.
  let disposeOutline;
  const addOutline = (body) => {
    const headings = [...body.querySelectorAll("h2")];
    if (headings.length < 2) return;
    const nav = node("nav", "blog-outline");
    nav.setAttribute("aria-label", "On this page");
    nav.append(node("p", "", "On this page"));
    const wide = window.matchMedia("(min-width: 1024px)");
    const disclosure = node("details", "blog-contents");
    disclosure.append(node("summary", "", "On this page"));
    const buttons = headings.map(heading => {
      const button = node("button", "", heading.textContent);
      button.type = "button";
      heading.tabIndex = -1;
      button.addEventListener("click", () => {
        disclosure.open = false;
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({ block: "start" });
      });
      nav.append(button);
      return button;
    });
    // Move the same links under the title when there is no room for a sidebar.
    const placeOutline = () => {
      if (!wide.matches) {
        disclosure.append(nav);
        body.before(disclosure);
      } else {
        body.parentElement.before(nav);
        disclosure.remove();
        disclosure.open = false;
      }
    };
    placeOutline();
    wide.addEventListener("change", placeOutline);

    let active = -1;
    const update = () => {
      if (!wide.matches) {
        buttons[active]?.removeAttribute("aria-current");
        active = -1;
        return;
      }
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const next = atEnd ? headings.length - 1 : headings.findLastIndex(h => h.getBoundingClientRect().top <= 120);
      if (active === next) return;
      buttons[active]?.removeAttribute("aria-current");
      buttons[next]?.setAttribute("aria-current", "location");
      active = next;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    disposeOutline = () => {
      wide.removeEventListener("change", placeOutline);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  };

  const render = (focus = false) => {
    disposeOutline?.();
    disposeOutline = undefined;
    root.replaceChildren();
    let slug;
    try { slug = decodeURIComponent(location.hash.slice(1)); } catch { slug = "invalid"; }
    const post = posts.find(p => p.slug === slug || p.aliases?.includes(slug));
    let title = "Notes & Reflections";
    let description = "Notes & Reflections";
    if (!slug) {
      root.append(node("h1", "blog-title", title));
      const list = node("div", "blog-list");
      posts.forEach(p => {
        const item = node("article", "blog-card"); item.lang = p.lang || "en";
        const heading = node("h2");
        heading.append(link(p.title, `#${encodeURIComponent(p.slug)}`, "blog-post-link"));
        item.append(heading);
        list.append(item);
      });
      if (!posts.length) list.append(node("p", "blog-intro", "No entries yet. Check back soon."));
      root.append(list);
    } else {
      root.append(link("← All notes", "blog.html", "blog-back"));
      if (!post) {
        title = "Entry not found";
        root.append(node("h1", "blog-title", title), node("p", "blog-intro", "This entry is unavailable. Browse all entries to continue."));
      } else {
        title = post.title; description = post.summary;
        const article = node("article", "blog-article"); article.lang = post.lang || "en";
        article.append(node("h1", "blog-title", post.title));
        const body = node("div", "blog-prose");
        let firstFigure = true;
        post.blocks.forEach(block => {
          if (block.type === "figure") {
            const figure = node("figure", "note-figure");
            if (Number.isFinite(block.maxWidth) && block.maxWidth > 0) {
              figure.style.maxWidth = `${block.maxWidth}px`;
              figure.style.marginInline = "auto";
            }
            const a = link("", block.src, "note-figure-link");
            const img = node("img");
            img.alt = block.alt;
            img.loading = firstFigure ? "eager" : "lazy";
            if (firstFigure) img.fetchPriority = "high";
            img.width = block.width || 900; img.height = block.height || 560;
            if (block.webpSrcset) {
              const picture = node("picture");
              const source = node("source");
              const width = Math.min(block.maxWidth || 800, 800);
              const sizes = [
                `(max-width: 560px) min(calc(100vw - 24px), ${width}px)`,
                `(max-width: 820px) min(calc(100vw - 34px), 720px, ${width}px)`,
                `min(calc(100vw - 40px), ${width}px)`
              ];
              if (!firstFigure) sizes.unshift("auto");
              source.type = "image/webp";
              source.sizes = sizes.join(", ");
              source.srcset = block.webpSrcset;
              picture.append(source, img);
              a.append(picture);
            } else {
              a.append(img);
            }
            img.src = block.src;
            firstFigure = false;
            figure.append(a);
            if (block.caption) figure.append(node("figcaption", "", block.caption));
            body.append(figure); return;
          }
          if (block.type === "source") {
            // Keep the full attribution and license with their own figure.
            const previous = body.lastElementChild;
            let container = body;
            if (previous?.matches("figure")) {
              if (!previous.querySelector("figcaption")) previous.append(node("figcaption"));
              container = previous.querySelector("figcaption");
            }
            const source = node("span", "note-source");
            source.append(link(block.label, block.url));
            container.append(source);
            return;
          }
          if (block.type === "table") {
            const table = node("table", "note-table");
            const head = node("thead");
            const headerRow = node("tr");
            block.headers.forEach(label => {
              const header = node("th", "", label);
              header.scope = "col";
              headerRow.append(header);
            });
            head.append(headerRow);
            const rows = node("tbody");
            block.rows.forEach(cells => {
              const row = node("tr");
              cells.forEach(cell => row.append(node("td", "", cell)));
              rows.append(row);
            });
            table.append(head, rows);
            body.append(table); return;
          }
          if (block.type === "equation") {
            const equation = node("div", "note-equation");
            if (Array.isArray(block.parts) && block.parts.length) {
              block.parts.forEach(part => {
                const tag = ["sub", "sup", "strong"].includes(part.tag) ? part.tag : "span";
                equation.append(node(tag, "", part.text));
              });
            } else equation.textContent = block.text;
            body.append(equation); return;
          }
          if (!["p", "h2", "h3", "blockquote", "ul", "ol", "pre"].includes(block.type)) return;
          const element = node(block.type);
          if (["ul", "ol"].includes(block.type)) block.items.forEach(item => {
            const li = node("li"); appendInline(li, item); element.append(li);
          });
          else appendInline(element, block);
          body.append(element);
        });
        article.append(body, link("← Back to all notes", "blog.html", "blog-back"));
        root.append(article);
        addOutline(body);
      }
    }
    document.title = `${title} · ${window.SITE_DATA.profile.name}`;
    document.querySelector('meta[name="description"]').content = description;
    if (focus) {
      const heading = root.querySelector(".blog-title");
      heading.tabIndex = -1; heading.focus({ preventScroll: true });
      root.scrollIntoView({ block: "start" });
    }
  };
  window.addEventListener("hashchange", () => render(true));
  render();
})();
