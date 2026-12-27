/* ==========================================================================
   lukastark : app.js
   Draws the page from catalog.js. You should not need to edit this file.
   1 Helpers  2 Links  3 Toast + copy  4 Fallback artwork
   5 Catalog grid  6 Trailer and project modal  7 StreamForge sandbox
   ========================================================================== */
(function () {
  "use strict";

  var catalog = window.SITE_CATALOG || {};
  var links = catalog.links || {};
  var projects = catalog.projects || [];
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");


  /* 1. HELPERS ------------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }

  /* el("a", { class: "btn", href: url }, "text", childNode, ...) */
  function el(tag, attrs) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (attrs[key] !== null && attrs[key] !== undefined) node.setAttribute(key, attrs[key]);
    });
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) node.append(arguments[i]);
    return node;
  }

  function icon(name) {
    var holder = document.createElement("template");
    holder.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
    return holder.content.firstChild;
  }

  /* TikTok, Instagram and Facebook open pages in a small built-in browser that
     can ignore links meant for a new tab. There, links open in place. */
  var inApp = /TikTok|musical_ly|Bytedance|BytedanceWebview|Instagram|FBAN|FBAV|Snapchat/i.test(navigator.userAgent);

  function external(node) {
    if (inApp) node.removeAttribute("target");
    else node.setAttribute("target", "_blank");
    node.setAttribute("rel", "noopener");
    return node;
  }

  function linkButton(cta, look) {
    return external(el("a", { class: "btn " + look, href: cta.url }, cta.label, icon("out")));
  }

  function slug(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }


  /* 2. LINKS --------------------------------------------------------------- */
  document.querySelectorAll("[data-link]").forEach(function (node) {
    var url = links[node.dataset.link];
    if (url) node.href = url;
    external(node);
  });

  var heroCta = $("hero-cta");
  if (catalog.heroCta) {
    heroCta.href = catalog.heroCta.url;
    heroCta.querySelector("span").textContent = catalog.heroCta.label;
  }
  external(heroCta);

  [["github", "GitHub"], ["kofi", "Ko-fi"], ["youtube", "YouTube"], ["tiktok", "TikTok"], ["email", "Email"]]
    .forEach(function (item) {
      var url = links[item[0]];
      if (!url) return;
      var isEmail = item[0] === "email";
      var node = el("a", { href: isEmail ? "mailto:" + url : url }, icon(item[0]), item[1]);
      if (!isEmail) external(node);
      $("socials").append(el("li", {}, node));
    });


  /* 3. TOAST AND COPY ------------------------------------------------------ */
  var toastTimer;
  function toast(message, ok) {
    var box = $("toast");
    box.replaceChildren();
    if (ok) box.append(icon("check"));
    box.append(message);
    box.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.remove("is-on"); }, ok ? 2600 : 8000);
  }

  /* Older method, for in-app browsers that block the clipboard API. */
  function copyOldWay(text) {
    var field = el("textarea", { readonly: "", style: "position:fixed;top:0;left:0;opacity:0;font-size:16px" });
    var from = document.activeElement;
    var done = false;
    field.value = text;
    document.body.append(field);
    field.focus({ preventScroll: true });
    field.setSelectionRange(0, text.length);
    try { done = document.execCommand("copy"); } catch (error) { done = false; }
    field.remove();
    if (from && from.focus) from.focus({ preventScroll: true });
    return done;
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return copyOldWay(text); }
      );
    }
    return Promise.resolve(copyOldWay(text));
  }

  if (links.email) {
    $("copy-email").addEventListener("click", function () {
      copy(links.email).then(function (ok) {
        toast(ok ? "Email copied to clipboard" : "Copy is blocked here. My email: " + links.email, ok);
      });
    });
  } else {
    $("copy-email").hidden = true;
  }


  /* 4. FALLBACK ARTWORK ----------------------------------------------------
     Shown until a cover image exists. Everything is drawn in currentColor,
     which is the project's accent. */
  function repeat(count, draw) {
    var out = "";
    for (var i = 0; i < count; i++) out += draw(i);
    return out;
  }

  var ART = {
    /* A countdown ring, goal bar and leaderboard, laid out like an overlay. */
    widgets: function () {
      return '<g fill="none" stroke="currentColor">' +
          '<rect x="60" y="62" width="150" height="150" rx="14" stroke-opacity=".35"/>' +
          '<circle cx="135" cy="137" r="48" stroke-width="9" stroke-opacity=".16"/>' +
          '<circle cx="135" cy="137" r="48" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="68 101" transform="rotate(-90 135 137)"/>' +
          '<rect x="60" y="232" width="520" height="68" rx="14" stroke-opacity=".35"/>' +
          '<rect x="230" y="62" width="350" height="150" rx="14" stroke-opacity=".35"/></g>' +
        '<g fill="currentColor">' +
          '<rect x="82" y="262" width="476" height="16" rx="8" opacity=".16"/><rect x="82" y="262" width="396" height="16" rx="8"/>' +
          '<rect x="82" y="246" width="96" height="6" rx="3" opacity=".45"/>' +
          repeat(5, function (i) {
            return '<rect x="252" y="' + (82 + i * 23) + '" width="12" height="12" rx="3" opacity=".5"/>' +
              '<rect x="276" y="' + (82 + i * 23) + '" width="' + (282 - i * 47) + '" height="12" rx="3" opacity="' + (0.85 - i * 0.16).toFixed(2) + '"/>';
          }) + '</g>';
    },
    /* Mountain layers under a low sun, with a line of raised spears. */
    ridge: function () {
      return '<g fill="currentColor"><circle cx="446" cy="128" r="54" opacity=".85"/>' +
          '<path opacity=".16" d="M0 214 96 128l58 48 104-104 92 96 74-52 108 88 108-66v222H0Z"/>' +
          '<path opacity=".22" d="m0 268 120-66 96 48 128-82 116 76 90-40 90 56v100H0Z"/></g>' +
        '<g stroke="currentColor" stroke-width="2.5" stroke-linecap="round">' +
          repeat(23, function (i) {
            var x = 34 + i * 26, top = 226 + ((i * 37) % 29), lean = ((i * 13) % 9) - 4;
            return '<path d="M' + x + " 360 " + (x + lean) + " " + top + '"/><path fill="currentColor" stroke="none" d="M' + (x + lean) + " " + (top - 18) + 'l5 15-5 7-5-7Z"/>';
          }) + '</g>';
    },
    /* Waves closing in on one survivor. */
    swarm: function () {
      return '<g fill="none" stroke="currentColor">' +
          repeat(5, function (i) { return '<circle cx="320" cy="180" r="' + (52 + i * 52) + '" stroke-opacity="' + (0.5 - i * 0.08).toFixed(2) + '"/>'; }) + '</g>' +
        '<g fill="currentColor"><circle cx="320" cy="180" r="11"/><circle cx="320" cy="180" r="24" opacity=".2"/>' +
          repeat(74, function (i) {
            var ring = 2 + (i % 3), angle = i * 2.39996, r = 52 + ring * 52 + ((i * 17) % 23) - 11;
            return '<circle cx="' + (320 + Math.cos(angle) * r).toFixed(1) + '" cy="' + (180 + Math.sin(angle) * r).toFixed(1) +
              '" r="' + (3 + (i % 4)) + '" opacity="' + (0.85 - ring * 0.14).toFixed(2) + '"/>';
          }) + '</g>';
    },
    /* One red capsule, five people around it, then a crowd that doubles. */
    dose: function () {
      return '<g fill="none" stroke="currentColor">' +
          repeat(4, function (i) { return '<circle cx="320" cy="180" r="' + (78 + i * 58) + '" stroke-opacity="' + (0.5 - i * 0.1).toFixed(2) + '"/>'; }) + '</g>' +
        '<g fill="currentColor">' +
          repeat(4, function (ring) {
            var count = 5 * Math.pow(2, ring), r = 78 + ring * 58;
            return repeat(count, function (i) {
              var angle = (i / count) * 6.2832 - 1.5708 + ring * 0.21;
              return '<circle cx="' + (320 + Math.cos(angle) * r).toFixed(1) + '" cy="' + (180 + Math.sin(angle) * r).toFixed(1) +
                '" r="' + (ring ? 7 - ring : 9) + '" opacity="' + (1 - ring * 0.2).toFixed(2) + '"/>';
            });
          }) + '</g>' +
        '<g transform="rotate(-35 320 180)"><rect x="276" y="160" width="88" height="40" rx="20" fill="#0E1119" stroke="currentColor" stroke-width="3"/>' +
          '<path fill="currentColor" d="M320 160h24a20 20 0 0 1 0 40h-24Z"/></g>';
    },
    /* Neutral pattern for anything else. */
    orbit: function () {
      return '<g fill="none" stroke="currentColor" stroke-width="2">' +
          repeat(6, function (i) { return '<ellipse cx="320" cy="180" rx="' + (250 - i * 18) + '" ry="' + (34 + i * 20) + '" stroke-opacity="' + (0.2 + i * 0.13).toFixed(2) + '" transform="rotate(-18 320 180)"/>'; }) + '</g>' +
        '<g fill="currentColor"><circle cx="320" cy="180" r="30"/><circle cx="552" cy="96" r="9"/><circle cx="110" cy="250" r="6"/></g>';
    }
  };

  function cover(project, eager) {
    var art = ART[project.art] || ART.orbit;
    var box = el("div", { class: "cover" });
    box.innerHTML = '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + art() + "</svg>";
    if (project.coverImage) {
      var img = el("img", { alt: project.title + " preview", decoding: "async", loading: eager ? "eager" : "lazy" });
      img.onload = function () { img.classList.add("is-loaded"); };
      img.onerror = function () { img.remove(); };
      img.src = project.coverImage;
      box.append(img);
    }
    return box;
  }


  /* 5. CATALOG GRID -------------------------------------------------------- */
  projects.forEach(function (project) {
    project.id = project.id || slug(project.title);
    project.category = project.category || "other";
    project.accent = project.accent || "#94A3B8";
    if (!project.primaryCta && links.github) {
      project.primaryCta = { label: "Follow Development on GitHub", url: links.github };
    }
  });

  /* "#E11D48" becomes "225, 29, 72", so CSS can use the accent at any opacity. */
  function accentVars(project) {
    var hex = /^#([0-9a-f]{6})$/i.exec(project.accent);
    var n = parseInt(hex ? hex[1] : "94A3B8", 16);
    return "--accent:" + project.accent + ";--accent-rgb:" + [n >> 16, (n >> 8) & 255, n & 255].join(", ");
  }

  /* Accent border and badge: asked for in the catalog, or not released yet. */
  function isAccented(project) { return Boolean(project.highlight) || /soon/i.test(project.status || ""); }

  function badge(project) {
    var status = project.status || "";
    var look = (/live/i.test(status) ? " is-live" : "") + (isAccented(project) ? " is-accented" : "");
    if (project.featured) return el("span", { class: "badge is-flagship" + look }, "FLAGSHIP • " + status);
    return el("span", { class: "badge" + look }, status);
  }

  function pills(tags) {
    var list = el("ul", { class: "pills", "aria-label": "Stack and platforms" });
    (tags || []).forEach(function (tag) { list.append(el("li", {}, tag)); });
    return list;
  }

  function meta(project) {
    return el("div", { class: "meta" },
      badge(project),
      project.platform ? el("span", { class: "platform" }, project.platform) : null,
      project.price ? el("span", { class: "price" }, project.price) : null);
  }

  function card(project) {
    var details = el("button", { class: "btn btn-line card-open", type: "button", "aria-label": "Details: " + project.title }, "Details");
    details.addEventListener("click", function () { openProject(project); });

    var actions = el("div", { class: "card-actions" });
    if ((project.featured || /live/i.test(project.status || "")) && project.primaryCta) actions.append(linkButton(project.primaryCta, "btn-coral"));
    actions.append(details);

    var thumb = cover(project);
    if (hasTrailer(project)) {
      var play = el("button", { class: "trailer-badge", type: "button", "aria-label": "Watch the " + project.title + " trailer" }, icon("play"), "Trailer");
      play.addEventListener("click", function () { openProject(project, true); });
      thumb.append(play);
    }

    return el("article", { class: "card" + (project.featured ? " is-featured" : "") + (isAccented(project) ? " is-accented" : ""), style: accentVars(project) },
      thumb,
      el("div", { class: "card-body" },
        meta(project),
        el("h3", {}, project.title),
        project.subtitle ? el("p", { class: "credit" }, project.subtitle) : null,
        el("p", {}, project.tagline || ""),
        pills(project.tags),
        actions));
  }

  function workshopTile() {
    var row = el("div");
    if (links.kofi) row.append(external(el("a", { href: links.kofi }, "Follow on Ko-fi", icon("out"))));
    if (links.github) row.append(external(el("a", { href: links.github }, "Follow on GitHub", icon("out"))));
    var sketch = document.createElement("template");
    sketch.innerHTML = '<svg class="sketch" viewBox="0 0 240 200" aria-hidden="true"><rect x="1" y="1" width="110" height="110" rx="12"/><circle cx="56" cy="56" r="34"/>' +
      '<rect x="127" y="1" width="112" height="110" rx="12"/><path d="M145 34h76M145 56h56M145 78h36"/><rect x="1" y="127" width="238" height="72" rx="12"/><rect x="19" y="155" width="202" height="18" rx="9"/></svg>';
    return el("aside", { class: "workshop" }, sketch.content.firstChild,
      el("h3", {}, "More in the Workshop"),
      el("p", {}, "More offline tools and widget packs are on the way. Follow along to hear when the next one ships."),
      row);
  }

  var cards = projects.map(function (project) { return { project: project, node: card(project) }; });
  var workshop = workshopTile();
  cards.forEach(function (item) { $("grid").append(item.node); });
  $("grid").append(workshop);

  function countIn(category) {
    return projects.filter(function (p) { return category === "all" || p.category === category; }).length;
  }

  /* Tabs from catalog.categories, plus any new category a project uses. */
  var tabs = [{ id: "all", label: "All" }].concat(catalog.categories || []);
  projects.forEach(function (p) {
    if (!tabs.some(function (tab) { return tab.id === p.category; })) {
      tabs.push({ id: p.category, label: p.category.charAt(0).toUpperCase() + p.category.slice(1) });
    }
  });

  function applyFilter(category, animate) {
    var cells = 0;
    cards.forEach(function (item) {
      var show = category === "all" || item.project.category === category;
      item.node.hidden = !show;
      if (show) cells += item.project.featured ? 2 : 1;
    });
    /* The workshop tile stretches to complete the last row. */
    workshop.style.setProperty("--fill-2", 2 - cells % 2);
    workshop.style.setProperty("--fill-3", 3 - cells % 3);

    $("filters").childNodes.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.category === category));
    });
    if (!animate) return;
    Array.prototype.forEach.call($("grid").children, function (node) {
      node.classList.remove("is-entering");
      void node.offsetWidth;                                    /* restarts the fade */
      node.classList.add("is-entering");
    });
  }
  $("grid").addEventListener("animationend", function (event) {
    event.target.classList.remove("is-entering");
  });

  tabs.forEach(function (tab) {
    var count = countIn(tab.id);
    if (!count && tab.id !== "all") return;
    var button = el("button", { type: "button", "data-category": tab.id }, tab.label, el("span", {}, String(count)));
    button.addEventListener("click", function () { applyFilter(tab.id, true); });
    $("filters").append(button);
  });
  applyFilter("all", false);


  /* 6. TRAILER AND PROJECT MODAL -------------------------------------------
     Uses the browser's own <dialog>, which traps focus, closes on Esc and
     returns focus to the card. Each project also gets a shareable address
     (#project-streamforge-local-kit), and the phone's Back button closes the
     modal instead of leaving the site. */
  var modal = $("modal");
  var HASH = "#project-";

  /* Accepts any YouTube address (watch, youtu.be, shorts, embed). */
  function youtubeId(project) {
    var found = /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/.exec(project.youtubeEmbedUrl || "");
    return found ? found[1] : "";
  }

  function hasTrailer(project) { return Boolean(youtubeId(project) || (project.trailerVideo && !project.trailerMissing)); }

  /* On the live site, check that each MP4 has really been uploaded, and hide the
     Trailer buttons if not. Local files can't be checked, so they stay visible. */
  if (/^http/.test(location.protocol)) {
    cards.forEach(function (item) {
      var project = item.project;
      if (!project.trailerVideo || youtubeId(project)) return;
      fetch(project.trailerVideo, { method: "HEAD" }).then(function (answer) {
        if (answer.status !== 404) return;
        project.trailerMissing = true;
        item.node.querySelector(".trailer-badge").remove();
      }).catch(function () { /* offline: leave the badge */ });
    });
  }

  /* The player sits on top of the cover. If the video file is missing, the
     player is removed and the cover (or its artwork) is what remains. */
  function player(project, autoplay) {
    var box = cover(project, true);
    var id = youtubeId(project);
    box.classList.add("is-player");
    if (id && /\/shorts\//.test(project.youtubeEmbedUrl)) box.classList.add("is-vertical");
    if (calm.matches) autoplay = false;                         /* they press play themselves */

    if (id) {
      box.append(el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + id + "?rel=0&playsinline=1" + (autoplay ? "&autoplay=1" : ""),
        title: project.title + " trailer",
        allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
        allowfullscreen: "",
        referrerpolicy: "strict-origin-when-cross-origin"
      }));
      return box;
    }

    var video = el("video", { controls: "", playsinline: "", preload: "metadata", poster: project.coverImage, "aria-label": project.title + " trailer" });
    video.addEventListener("playing", function () { video.classList.add("is-playing"); });
    video.addEventListener("error", function () {
      video.remove();
      box.append(el("p", { class: "trailer-note", role: "status" }, "Trailer coming soon"));
    });
    video.src = project.trailerVideo;
    box.append(video);
    if (autoplay) startVideo(video);
    return box;
  }

  function startVideo(video) {
    var started = video.play();
    if (started) started.catch(function () { /* blocked or missing: the controls or cover stay */ });
  }

  /* "Watch Trailer" inside an open modal. */
  function playTrailer(project) {
    var box = modal.querySelector(".is-player");
    var video = box.querySelector("video");
    modal.querySelector(".modal-scroll").scrollTop = 0;
    if (video) startVideo(video);
    else if (box.querySelector("iframe")) box.replaceWith(player(project, true));
  }

  /* Pausing covers the video. Removing the frame is the sure way to silence YouTube. */
  function stopTrailer() {
    modal.querySelectorAll("video").forEach(function (video) { video.pause(); });
    modal.querySelectorAll("iframe").forEach(function (frame) { frame.remove(); });
  }

  function ctaButton(project, cta, look) {
    if (cta.action !== "trailer") return linkButton(cta, look);
    if (!hasTrailer(project)) return null;
    var button = el("button", { class: "btn " + look, type: "button" }, icon("play"), cta.label);
    button.addEventListener("click", function () { playTrailer(project); });
    return button;
  }

  function fillModal(project, autoplay) {
    stopTrailer();
    var features = el("ul", { class: "features" });
    (project.highlights || []).forEach(function (text) {
      features.append(el("li", {}, icon("check"), el("span", {}, text)));
    });

    var foot = el("div", { class: "modal-foot" });
    [
      project.primaryCta && ctaButton(project, project.primaryCta, "btn-coral btn-big"),
      project.secondaryCta && ctaButton(project, project.secondaryCta, "btn-line btn-big"),
      project.itchUrl && linkButton({ label: "Also on itch.io", url: project.itchUrl }, "btn-line btn-big")
    ].forEach(function (button) { if (button) foot.append(button); });

    var close = el("button", { class: "modal-close", type: "button", "aria-label": "Close" }, icon("close"));
    close.addEventListener("click", closeModal);

    var box = $("modal-box");
    box.setAttribute("style", accentVars(project));
    box.replaceChildren(
      close,
      el("div", { class: "modal-scroll" },
        hasTrailer(project) ? player(project, autoplay) : cover(project, true),
        hasTrailer(project) && project.trailerNote ? el("p", { class: "trailer-warning" }, project.trailerNote) : null,
        el("div", { class: "modal-text" },
          meta(project),
          el("h2", { id: "modal-title" }, project.title),
          project.subtitle ? el("p", { class: "credit" }, project.subtitle) : null,
          el("p", {}, project.description || project.tagline || ""),
          features.children.length ? el("h3", {}, "What's inside") : null,
          features.children.length ? features : null,
          pills(project.tags))));
    if (foot.children.length) box.append(foot);
  }

  function showModal(project, autoplay) {
    fillModal(project, autoplay);
    document.documentElement.classList.add("is-locked");
    if (modal.open) return;
    if (modal.showModal) modal.showModal();
    else modal.setAttribute("open", "");
  }

  function closeModal() {
    stopTrailer();
    if (modal.close) modal.close();
    else { modal.removeAttribute("open"); afterClose(); }
  }

  function openProject(project, autoplay) {
    try { history.pushState({ project: project.id }, "", HASH + project.id); } catch (error) { /* modal still opens */ }
    showModal(project, autoplay);
  }

  function afterClose() {
    stopTrailer();                                              /* Esc arrives here directly */
    document.documentElement.classList.remove("is-locked");
    if (location.hash.indexOf(HASH) !== 0) return;              /* closed with Back */
    if (history.state && history.state.project) history.back();
    else history.replaceState(null, "", location.pathname + location.search);
  }
  modal.addEventListener("close", afterClose);

  /* Close on a backdrop click, but not when a drag merely ends there. */
  var pressedBackdrop = false;
  modal.addEventListener("pointerdown", function (event) { pressedBackdrop = event.target === modal; });
  modal.addEventListener("click", function (event) {
    if (event.target === modal && pressedBackdrop) closeModal();
  });

  function followAddress() {
    var id = location.hash.indexOf(HASH) === 0 ? location.hash.slice(HASH.length) : "";
    var project = projects.filter(function (p) { return p.id === id; })[0];
    if (project) showModal(project);
    else if (modal.open) closeModal();
  }
  window.addEventListener("popstate", followAddress);
  followAddress();


  /* 7. STREAMFORGE SANDBOX ------------------------------------------------- */
  (function () {
    var START = 86, TARGET = 100, RING_SECONDS = 300;
    var sandbox = $("sandbox"), goal = $("goal"), fill = $("goal-fill"), number = $("goal-now");
    var count = START, shown = START, countFrame = 0;

    /* Themes */
    var themeButtons = sandbox.querySelectorAll("[data-set-theme]");
    themeButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        sandbox.dataset.theme = button.dataset.setTheme;
        $("sandbox-url").textContent = "goalbar.html?theme=" + button.dataset.setTheme;
        themeButtons.forEach(function (other) { other.setAttribute("aria-pressed", String(other === button)); });
      });
    });

    /* Goal bar */
    function rollNumber() {
      cancelAnimationFrame(countFrame);
      var from = shown, began = performance.now(), time = calm.matches ? 1 : 450;
      (function step(now) {
        var t = Math.min(1, Math.max(0, now - began) / time);
        shown = Math.round(from + (count - from) * (1 - Math.pow(1 - t, 3)));
        number.textContent = shown;
        if (t < 1) countFrame = requestAnimationFrame(step);
      })(began);
    }

    function setCount(next) {
      next = Math.max(0, Math.min(TARGET, next));
      if (next === count) return;
      count = next;
      var complete = count === TARGET;

      rollNumber();
      fill.style.transform = "translateX(" + (count / TARGET * 100 - 100) + "%)";
      $("goal-bar").setAttribute("aria-valuenow", count);
      $("goal-status").textContent = complete ? "Goal Reached!" : count + " of " + TARGET + " followers";
      goal.classList.toggle("is-complete", complete);
      goal.classList.remove("is-celebrating");
      if (complete) {
        void goal.offsetWidth;
        goal.classList.add("is-celebrating");
        if (!calm.matches) confetti();
      }
      limits();
    }

    function limits() {
      sandbox.querySelectorAll("[data-step]").forEach(function (button) {
        var step = Number(button.dataset.step);
        var stuck = (step > 0 && count === TARGET) || (step < 0 && count === 0);
        button.setAttribute("aria-disabled", String(stuck));
      });
    }

    sandbox.querySelectorAll("[data-step]").forEach(function (button) {
      button.addEventListener("click", function () {
        setCount(button.dataset.step === "reset" ? START : count + Number(button.dataset.step));
      });
    });
    limits();

    /* Confetti: one short burst from the bar, then the canvas goes idle. */
    var canvas = $("confetti"), pen = canvas.getContext("2d"), burst = 0;
    function confetti() {
      var ratio = Math.min(2, window.devicePixelRatio || 1);
      var w = canvas.clientWidth, h = canvas.clientHeight;
      var style = getComputedStyle(sandbox);
      var colors = ["--w-a", "--w-b", "--w-text"].map(function (name) { return "rgb(" + style.getPropertyValue(name) + ")"; });
      var bits = [], last = performance.now(), age = 0;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      for (var i = 0; i < 80; i++) {
        bits.push({
          x: w * (0.1 + Math.random() * 0.8), y: h - 40,
          vx: (Math.random() - 0.5) * 260, vy: -(170 + Math.random() * 330),
          size: 4 + Math.random() * 5, turn: Math.random() * 6.28, spin: (Math.random() - 0.5) * 14,
          color: colors[i % 3]
        });
      }
      cancelAnimationFrame(burst);
      burst = requestAnimationFrame(function draw(now) {
        var dt = Math.min(0.04, Math.max(0, now - last) / 1000);
        last = now;
        age += dt;
        pen.setTransform(ratio, 0, 0, ratio, 0, 0);
        pen.clearRect(0, 0, w, h);
        if (age > 1.9) return;
        pen.globalAlpha = Math.min(1, (1.9 - age) / 0.5);
        bits.forEach(function (b) {
          b.vy += 620 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.turn += b.spin * dt;
          pen.save();
          pen.translate(b.x, b.y);
          pen.rotate(b.turn);
          pen.fillStyle = b.color;
          pen.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2);
          pen.restore();
        });
        burst = requestAnimationFrame(draw);
      });
    }

    /* Countdown ring: five minutes, joined partway through, then loops. */
    var endsAt = Date.now() + 222 * 1000;
    function tick() {
      var left = Math.ceil((endsAt - Date.now()) / 1000);
      if (left < 0) {
        endsAt = Date.now() + RING_SECONDS * 1000;
        left = RING_SECONDS;
      }
      $("ring-time").textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
      $("ring-arc").style.strokeDashoffset = 100 - left / RING_SECONDS * 100;
    }
    tick();
    setInterval(tick, 1000);
  })();
})();
