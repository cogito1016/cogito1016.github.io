/*!
 * 제이든의 개발 블로그 인터랙션
 * - 다크 모드, 읽기 진행 바, 코드 블록 라벨, 이미지 확대
 * - 명령 팔레트(⌘K), 키보드 단축키, 홈 터미널, 점 배경, 글쓰기 잔디 툴팁
 * 움직임 줄이기(prefers-reduced-motion) 설정이면 애니메이션을 생략합니다.
 */
(function () {
  "use strict";

  var CFG = window.BLOG || {};
  var EN = CFG.lang === "en";
  function tr(ko, en) { return EN ? en : ko; }
  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isTyping(e) {
    var t = e.target;
    return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  }
  function relayout() { window.dispatchEvent(new Event("resize")); }

  /* ------------------------------------------------------------------
     언어 전환: 이 페이지의 다른 언어판(hreflang)이 있으면 그리로, 없으면 그 언어 홈으로
     ------------------------------------------------------------------ */
  function langTarget() {
    var alt = $('link[rel="alternate"][hreflang="' + (EN ? "ko" : "en") + '"]');
    return alt ? alt.getAttribute("href") : (EN ? "/" : "/en/");
  }
  $all("[data-lang-toggle]").forEach(function (a) { a.href = langTarget(); });

  /* ------------------------------------------------------------------
     다크 모드
     ------------------------------------------------------------------ */
  function giscusTheme(theme) {
    var frame = $("iframe.giscus-frame");
    if (frame) frame.contentWindow.postMessage({ giscus: { setConfig: { theme: theme } } }, "https://giscus.app");
  }

  function applyTheme(theme) {
    window.__blogTheme = theme;
    root.setAttribute("data-theme", theme);
    var link = $('link[rel="stylesheet"][href$="/assets/css/main.css"], link[rel="stylesheet"][href$="/assets/css/main-dark.css"]');
    if (link) {
      var href = theme === "dark" ? CFG.darkCss : CFG.lightCss;
      if (link.getAttribute("href") !== href) {
        link.addEventListener("load", function () { relayout(); doc.dispatchEvent(new Event("blog:theme")); }, { once: true });
        link.href = href;
      }
    }
    var icon = $(".theme__toggle i");
    if (icon) icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
    giscusTheme(theme);
  }

  function toggleTheme() {
    var next = window.__blogTheme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (err) {}
    if (doc.startViewTransition && !reduceMotion) {
      doc.startViewTransition(function () { applyTheme(next); });
    } else {
      applyTheme(next);
    }
  }

  applyTheme(window.__blogTheme || "light");
  doc.addEventListener("click", function (e) {
    if (e.target.closest(".theme__toggle")) toggleTheme();
  });
  window.addEventListener("message", function onGiscus(e) {
    if (e.origin !== "https://giscus.app") return;
    giscusTheme(window.__blogTheme);
    window.removeEventListener("message", onGiscus);
  });

  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(relayout);

  /* ------------------------------------------------------------------
     본문: 이미지 확대, 코드 블록 언어 라벨
     ------------------------------------------------------------------ */
  $all(".page__content img").forEach(function (img) {
    if (img.closest("a")) return;
    var a = doc.createElement("a");
    a.href = img.currentSrc || img.src;
    a.className = "image-popup";
    img.parentNode.insertBefore(a, img);
    a.appendChild(img);
  });

  var LANG_NAMES = { js: "JavaScript", javascript: "JavaScript", ts: "TypeScript", typescript: "TypeScript", sql: "SQL",
    bash: "Shell", sh: "Shell", shell: "Shell", zsh: "Shell", json: "JSON", yaml: "YAML", yml: "YAML", java: "Java",
    python: "Python", py: "Python", go: "Go", swift: "Swift", html: "HTML", css: "CSS", scss: "SCSS", ruby: "Ruby",
    kotlin: "Kotlin", php: "PHP", diff: "Diff", xml: "XML", markdown: "Markdown", md: "Markdown", plaintext: "Text", text: "Text" };
  $all(".page__content div.highlighter-rouge").forEach(function (block) {
    var m = block.className.match(/language-([\w+-]+)/);
    if (!m) return;
    var lang = m[1].toLowerCase();
    block.setAttribute("data-lang", LANG_NAMES[lang] || lang);
  });

  /* ------------------------------------------------------------------
     읽기 진행 바, 남은 시간, 맨 위로
     ------------------------------------------------------------------ */
  var bar = $(".reading-progress__bar");
  var topBtn = $(".back-to-top");
  var leftPill = $(".reading-left");
  var content = $(".layout--single .page__content");
  var totalMin = 0;
  var rt = $(".layout--single .page__meta-readtime");
  if (rt) { var n = parseInt(rt.textContent.replace(/[^0-9]/g, ""), 10); totalMin = isNaN(n) ? 1 : n; }

  function onScroll() {
    var y = window.scrollY || root.scrollTop;
    if (topBtn) topBtn.classList.toggle("is-visible", y > 600);
    if (!content || !bar) return;
    var start = content.getBoundingClientRect().top + y;
    var end = start + content.offsetHeight - window.innerHeight;
    var p = end > start ? Math.min(1, Math.max(0, (y - start) / (end - start))) : 0;
    bar.style.width = (p * 100) + "%";
    if (leftPill && totalMin > 1) {
      var left = Math.ceil(totalMin * (1 - p));
      var show = p > 0.04 && p < 0.97;
      leftPill.textContent = left <= 1 ? tr("곧 끝나요", "almost done") : tr("약 " + left + "분 남음", left + " min left");
      leftPill.classList.toggle("is-visible", show);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (topBtn) topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ------------------------------------------------------------------
     글 목록 데이터 (팔레트, 터미널이 같이 씀)
     ------------------------------------------------------------------ */
  var postsPromise = null;
  function loadPosts() {
    if (!postsPromise) {
      postsPromise = fetch(CFG.searchIndex).then(function (r) { return r.json(); }).catch(function () { return []; });
    }
    return postsPromise;
  }

  /* ------------------------------------------------------------------
     명령 팔레트 (⌘K, /)
     ------------------------------------------------------------------ */
  var palette = $("[data-palette]");
  var pInput = $("[data-palette-input]");
  var pList = $("[data-palette-list]");
  var pItems = [];
  var pIndex = 0;
  var lastFocus = null;

  function copyLink() {
    var url = location.href.split("#")[0];
    if (navigator.clipboard) navigator.clipboard.writeText(url);
    toast(tr("링크를 복사했어요", "Link copied"));
  }

  var ACTIONS = [
    { title: tr("다크 모드 전환", "Toggle dark mode"), hint: "t", icon: "fa-circle-half-stroke", run: toggleTheme, keys: "theme dark light 다크 라이트 테마" },
    { title: tr("홈으로", "Go home"), hint: "g h", icon: "fa-house", url: CFG.home, keys: "home 홈" },
    { title: tr("소개 (About)", "About"), icon: "fa-user", url: CFG.about, keys: "about 소개 me" },
    { title: tr("시리즈 모아 보기", "Series"), icon: "fa-layer-group", url: CFG.series, keys: "series 시리즈" },
    { title: tr("연도별 글", "Archive"), icon: "fa-calendar", url: CFG.archive, keys: "archive year 연도 아카이브" },
    { title: tr("현재 페이지 링크 복사", "Copy link to this page"), icon: "fa-link", run: copyLink, keys: "copy link url 복사 링크 공유" },
    { title: tr("GitHub 열기", "Open GitHub"), icon: "fa-brands fa-github", url: CFG.github, external: true, keys: "github 깃허브" },
    { title: tr("RSS 구독", "Subscribe via RSS"), icon: "fa-rss", url: CFG.rss, keys: "rss feed 구독" },
    { title: tr("Read in English", "한국어로 보기"), icon: "fa-language", url: langTarget(), keys: "english korean language 영어 한국어 언어 en ko" }
  ].filter(function (a) { return a.run || a.url; });

  function highlight(text, terms) {
    var out = esc(text);
    terms.forEach(function (t) {
      if (!t) return;
      var re = new RegExp("(" + esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      out = out.replace(re, "<mark>$1</mark>");
    });
    return out;
  }

  function snippet(body, term) {
    var i = body.toLowerCase().indexOf(term.toLowerCase());
    if (i < 0) return "";
    var s = Math.max(0, i - 30);
    return (s > 0 ? "…" : "") + body.slice(s, i + term.length + 60) + "…";
  }

  function search(posts, q) {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return posts.slice(0, 6).map(function (p) { return { post: p, sub: p.description }; });
    var res = [];
    posts.forEach(function (p) {
      var title = p.title.toLowerCase(), tags = (p.tags || []).join(" ").toLowerCase();
      var desc = (p.description || "").toLowerCase(), body = (p.body || "").toLowerCase();
      var score = 0, ok = terms.every(function (t) {
        var s = 0;
        if (title.indexOf(t) >= 0) s += 10;
        if (tags.indexOf(t) >= 0 || (p.category || "").toLowerCase().indexOf(t) >= 0) s += 5;
        if (desc.indexOf(t) >= 0) s += 3;
        if (body.indexOf(t) >= 0) s += 1;
        score += s;
        return s > 0;
      });
      if (!ok) return;
      var sub = p.description;
      if (title.indexOf(terms[0]) < 0 && desc.indexOf(terms[0]) < 0) sub = snippet(p.body || "", terms[0]) || sub;
      res.push({ post: p, sub: sub, score: score });
    });
    res.sort(function (a, b) { return b.score - a.score; });
    return res.slice(0, 12);
  }

  function renderPalette() {
    var q = pInput.value.trim();
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    loadPosts().then(function (posts) {
      var actions = ACTIONS.filter(function (a) {
        if (!terms.length) return true;
        var hay = (a.title + " " + a.keys).toLowerCase();
        return terms.every(function (t) { return hay.indexOf(t) >= 0; });
      });
      var found = search(posts, q);
      pItems = [];
      var html = "";
      if (found.length) {
        html += '<li class="palette__group">' + (q ? tr("글 " + found.length + "개", found.length + " posts") : tr("최근 글", "Recent posts")) + "</li>";
        found.forEach(function (r) {
          pItems.push({ url: r.post.url });
          html += '<li class="palette__item" role="option" data-i="' + (pItems.length - 1) + '">' +
            '<span class="palette__icon"><i class="far fa-file-lines" aria-hidden="true"></i></span>' +
            '<span class="palette__text"><span class="palette__title">' + highlight(r.post.title, terms) + "</span>" +
            (r.sub ? '<span class="palette__sub">' + highlight(r.sub, terms) + "</span>" : "") + "</span>" +
            '<span class="palette__meta">' + esc(r.post.date) + "</span></li>";
        });
      }
      if (actions.length) {
        html += '<li class="palette__group">' + tr("명령", "Commands") + "</li>";
        actions.forEach(function (a) {
          pItems.push(a);
          html += '<li class="palette__item" role="option" data-i="' + (pItems.length - 1) + '">' +
            '<span class="palette__icon"><i class="' + (a.icon.indexOf("fa-brands") === 0 ? a.icon : "fas " + a.icon) + '" aria-hidden="true"></i></span>' +
            '<span class="palette__text"><span class="palette__title">' + highlight(a.title, terms) + "</span></span>" +
            (a.hint ? '<span class="palette__meta"><kbd>' + esc(a.hint) + "</kbd></span>" : "") + "</li>";
        });
      }
      if (!pItems.length) html = '<li class="palette__empty">"' + esc(q) + tr('"에 맞는 글이 없어요.', '" matched no posts.') + "</li>";
      pList.innerHTML = html;
      pIndex = 0;
      markActive();
    });
  }

  function markActive() {
    $all(".palette__item", pList).forEach(function (el) {
      var on = +el.getAttribute("data-i") === pIndex;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-selected", on ? "true" : "false");
      if (on) el.scrollIntoView({ block: "nearest" });
    });
  }

  function runItem(item) {
    if (!item) return;
    closePalette();
    if (item.run) return item.run();
    if (item.external) return window.open(item.url, "_blank", "noopener");
    location.href = item.url;
  }

  function openPalette(q) {
    if (!palette) return;
    lastFocus = doc.activeElement;
    palette.hidden = false;
    root.classList.add("has-overlay");
    pInput.value = q || "";
    renderPalette();
    requestAnimationFrame(function () { pInput.focus(); });
  }

  function closePalette() {
    if (!palette || palette.hidden) return;
    palette.hidden = true;
    root.classList.remove("has-overlay");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (palette) {
    pInput.addEventListener("input", renderPalette);
    pInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); pIndex = Math.min(pItems.length - 1, pIndex + 1); markActive(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); pIndex = Math.max(0, pIndex - 1); markActive(); }
      else if (e.key === "Enter") { e.preventDefault(); runItem(pItems[pIndex]); }
      else if (e.key === "Escape") { e.preventDefault(); closePalette(); }
    });
    pList.addEventListener("mousemove", function (e) {
      var li = e.target.closest(".palette__item");
      if (li && +li.getAttribute("data-i") !== pIndex) { pIndex = +li.getAttribute("data-i"); markActive(); }
    });
    pList.addEventListener("click", function (e) {
      var li = e.target.closest(".palette__item");
      if (li) runItem(pItems[+li.getAttribute("data-i")]);
    });
    $all("[data-palette-close]").forEach(function (el) { el.addEventListener("click", closePalette); });
    doc.addEventListener("click", function (e) { if (e.target.closest(".palette__toggle")) openPalette(); });
    var kbd = $(".palette__kbd");
    if (kbd && !isMac) kbd.textContent = "Ctrl K";
  }

  /* ------------------------------------------------------------------
     단축키
     ------------------------------------------------------------------ */
  var shortcuts = $("[data-shortcuts]");
  function toggleShortcuts(show) {
    if (!shortcuts) return;
    shortcuts.hidden = !show;
    root.classList.toggle("has-overlay", !!show);
  }
  $all("[data-shortcuts-close]").forEach(function (el) { el.addEventListener("click", function () { toggleShortcuts(false); }); });

  var listLinks = $all("[data-post-link]");
  var listIndex = -1;
  function focusRow(i) {
    listLinks = $all("[data-post-link]").filter(function (a) { return a.offsetParent !== null; });
    if (!listLinks.length) return;
    listIndex = Math.max(0, Math.min(listLinks.length - 1, i));
    listLinks.forEach(function (a, k) { a.classList.toggle("is-focused", k === listIndex); });
    var el = listLinks[listIndex];
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
  }

  var gPending = false;
  doc.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (palette && !palette.hidden) closePalette(); else openPalette();
      return;
    }
    if (e.key === "Escape") { closePalette(); toggleShortcuts(false); return; }
    if (isTyping(e) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (palette && !palette.hidden) return;

    if (gPending) {
      gPending = false;
      if (e.key === "h") { location.href = CFG.home; return; }
    }
    switch (e.key) {
      case "/": e.preventDefault(); openPalette(); break;
      case "?": e.preventDefault(); toggleShortcuts(shortcuts && shortcuts.hidden); break;
      case "t": toggleTheme(); break;
      case "g": gPending = true; setTimeout(function () { gPending = false; }, 800); break;
      case "j": if (listLinks.length) { e.preventDefault(); focusRow(listIndex + 1); } break;
      case "k": if (listLinks.length) { e.preventDefault(); focusRow(listIndex - 1); } break;
    }
  });

  /* ------------------------------------------------------------------
     홈: 글 목록 스포트라이트
     ------------------------------------------------------------------ */
  listLinks.forEach(function (a) {
    a.addEventListener("pointermove", function (e) {
      var r = a.getBoundingClientRect();
      a.style.setProperty("--mx", (e.clientX - r.left) + "px");
      a.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ------------------------------------------------------------------
     홈: 글쓰기 잔디 툴팁
     ------------------------------------------------------------------ */
  var tip = null;
  function showTip(el) {
    if (!tip) { tip = doc.createElement("div"); tip.className = "tip"; doc.body.appendChild(tip); }
    var lines = el.getAttribute("data-tip").split("\n");
    tip.innerHTML = "<strong>" + esc(lines[0]) + "</strong>" + lines.slice(1).map(function (l) { return "<span>" + esc(l) + "</span>"; }).join("");
    var r = el.getBoundingClientRect();
    tip.classList.add("is-visible");
    var tw = tip.offsetWidth;
    var left = Math.min(window.innerWidth - tw - 12, Math.max(12, r.left + r.width / 2 - tw / 2));
    tip.style.left = left + "px";
    tip.style.top = (r.top + window.scrollY - tip.offsetHeight - 10) + "px";
  }
  function hideTip() { if (tip) tip.classList.remove("is-visible"); }
  $all(".activity__cell").forEach(function (c) {
    c.addEventListener("mouseenter", function () { showTip(c); });
    c.addEventListener("focus", function () { showTip(c); });
    c.addEventListener("mouseleave", hideTip);
    c.addEventListener("blur", hideTip);
  });

  /* ------------------------------------------------------------------
     홈: 점 배경 (커서 주변이 살짝 밝아짐)
     ------------------------------------------------------------------ */
  var canvas = $(".dot-field");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var host = canvas.parentNode;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, GAP = 22, pointer = { x: -999, y: -999, on: false }, raf = 0, glow = 0;

    function colors() {
      var cs = getComputedStyle(root);
      return { dot: cs.getPropertyValue("--c-dot").trim() || "#c9c8c4", accent: cs.getPropertyValue("--c-accent").trim() || "#0d7a74" };
    }
    var C = colors();
    doc.addEventListener("blog:theme", function () { C = colors(); draw(); });

    function size() {
      var r = host.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var R = 150;
      for (var y = GAP / 2; y < H; y += GAP) {
        for (var x = GAP / 2; x < W; x += GAP) {
          var dx = x - pointer.x, dy = y - pointer.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          var t = d < R ? (1 - d / R) * glow : 0;
          // 아래로 갈수록 흐려지게
          var fade = Math.max(0, 1 - y / H);
          ctx.globalAlpha = (0.55 * fade) + t * 0.6;
          ctx.fillStyle = t > 0.05 ? C.accent : C.dot;
          var rad = 1 + t * 1.6;
          // 커서 쪽으로 살짝 끌려감
          var px = x - dx * t * 0.12, py = y - dy * t * 0.12;
          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop() {
      glow += ((pointer.on ? 1 : 0) - glow) * 0.12;
      draw();
      if (pointer.on || glow > 0.01) raf = requestAnimationFrame(loop); else raf = 0;
    }

    if (!reduceMotion) {
      host.addEventListener("pointermove", function (e) {
        var r = canvas.getBoundingClientRect();
        pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.on = true;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      host.addEventListener("pointerleave", function () { pointer.on = false; if (!raf) raf = requestAnimationFrame(loop); });
    }
    if (window.ResizeObserver) new ResizeObserver(size).observe(host); else window.addEventListener("resize", size);
    size();
  }

  /* ------------------------------------------------------------------
     홈: 터미널
     ------------------------------------------------------------------ */
  var term = $("[data-terminal]");
  if (term) {
    var screen = $("[data-term-screen]", term);
    var form = $("[data-term-form]", term);
    var input = $("[data-term-input]", term);
    var history = [], hIndex = 0, autoplaying = true, lastList = [];

    function line(html, cls) {
      var div = doc.createElement("div");
      div.className = "term__line" + (cls ? " " + cls : "");
      div.innerHTML = html;
      screen.appendChild(div);
      screen.scrollTop = screen.scrollHeight;
      return div;
    }
    function promptLine(cmd) {
      return line('<span class="u">jayden</span>@blog <span class="p">~ $</span> <span class="c">' + esc(cmd) + "</span>", "is-cmd");
    }
    function postLines(list) {
      lastList = list;
      list.forEach(function (p, i) {
        line('<span class="n">' + (i + 1) + '</span> <span class="d">' + esc(p.date) + '</span> <a href="' + esc(p.url) + '">' + esc(p.title) + "</a>");
      });
      if (list.length) line('<span class="m">' + tr("open &lt;번호&gt; 로 글을 열 수 있어요.", "Type open &lt;number&gt; to read one.") + "</span>");
    }

    var COMMANDS = {
      help: function () {
        [
          ["whoami", tr("나는 누구?", "who am I?")],
          [tr("ls [카테고리]", "ls [category]"), tr("글 목록 (예: ls db)", "list posts (e.g. ls db)")],
          [tr("open <번호|검색어>", "open <n|query>"), tr("글 열기", "open a post")],
          [tr("search <검색어>", "search <query>"), tr("검색 창 열기", "open search")],
          ["cat about", tr("소개 페이지", "about page")],
          ["theme", tr("다크 모드 전환", "toggle dark mode")],
          ["github · rss", tr("바로가기", "shortcuts")],
          ["clear", tr("화면 지우기", "clear screen")]
        ].forEach(function (r) { line('<span class="k">' + esc(r[0]) + '</span><span class="m">' + esc(r[1]) + "</span>", "is-help"); });
      },
      whoami: function () {
        line(tr("제이든 (김재형) · Backend Developer", "Jayden (Jaehyeong Kim) · Backend Developer"));
        line('<span class="m">' + tr("NestJS, Go, Python, AWS · 성능 개선과 설계, AI 도구, 오픈소스", "NestJS, Go, Python, AWS · performance, system design, AI tools, open source") + "</span>");
      },
      ls: function (args) {
        return loadPosts().then(function (posts) {
          var cat = (args[0] || "").replace(/^~?\/?posts\/?/, "").replace(/^--\w+/, "");
          var list = cat ? posts.filter(function (p) { return (p.category || "").toLowerCase() === cat.toLowerCase(); })
            : posts.filter(function (p) { return p.category !== "weekly"; }).slice(0, 5); // 최근 글에는 주간 브리핑 빼기 (ls weekly 로는 볼 수 있음)
          if (!list.length) {
            var cats = {};
            posts.forEach(function (p) { if (p.category) cats[p.category] = (cats[p.category] || 0) + 1; });
            line("ls: " + esc(cat) + tr(": 그런 카테고리가 없어요.", ": no such category"), "is-err");
            line('<span class="m">' + tr("카테고리: ", "categories: ") + Object.keys(cats).map(function (c) { return esc(c) + "(" + cats[c] + ")"; }).join(" ") + "</span>");
            return;
          }
          postLines(list);
        });
      },
      open: function (args) {
        var q = args.join(" ");
        if (!q) { line(tr("open: 번호나 검색어를 알려주세요. 예) open 1", "open: give a number or a query, e.g. open 1"), "is-err"); return; }
        var n = parseInt(q, 10);
        if (!isNaN(n) && lastList[n - 1]) { line('<span class="m">' + tr("열고 있어요…", "opening…") + "</span>"); location.href = lastList[n - 1].url; return; }
        return loadPosts().then(function (posts) {
          var hit = search(posts, q)[0];
          if (!hit) { line("open: '" + esc(q) + tr("'에 맞는 글이 없어요.", "' matched no posts."), "is-err"); return; }
          line('<span class="m">' + tr("열고 있어요… ", "opening… ") + esc(hit.post.title) + "</span>");
          location.href = hit.post.url;
        });
      },
      search: function (args) { openPalette(args.join(" ")); },
      cat: function (args) {
        if ((args[0] || "").replace(/\.md$/, "") === "about") { location.href = CFG.about; return; }
        line("cat: " + esc(args[0] || "") + tr(": 파일이 없어요. cat about 을 해 보세요.", ": no such file. Try cat about."), "is-err");
      },
      cd: function (args) {
        var to = (args[0] || "~").replace(/\/$/, "");
        var map = { "~": CFG.home, about: CFG.about, contact: CFG.contact };
        if (CFG.series) map.series = CFG.series;
        if (CFG.archive) map.archive = CFG.archive;
        if (map[to]) { location.href = map[to]; return; }
        line("cd: " + esc(to) + tr(": 그런 디렉터리가 없어요.", ": no such directory"), "is-err");
      },
      theme: function (args) {
        var want = args[0];
        if (want === "dark" || want === "light") { if (window.__blogTheme !== want) toggleTheme(); }
        else toggleTheme();
        line('<span class="m">' + tr("테마: ", "theme: ") + (window.__blogTheme === "dark" ? "dark" : "light") + "</span>");
      },
      github: function () { window.open(CFG.github, "_blank", "noopener"); },
      rss: function () { location.href = CFG.rss; },
      date: function () { line(new Date().toLocaleString(EN ? "en-US" : "ko-KR")); },
      echo: function (args) { line(esc(args.join(" "))); },
      pwd: function () { line("/home/jayden/blog"); },
      clear: function () { screen.innerHTML = ""; },
      sudo: function () { line("jayden is not in the sudoers file. This incident will be reported.", "is-err"); },
      rm: function () { line(tr("rm: 블로그는 소중해요. 지우지 말아 주세요 🙏", "rm: please don't delete my blog 🙏"), "is-err"); },
      exit: function () { line('<span class="m">' + tr("어디 가세요? 글 하나만 더 보고 가요.", "Leaving already? Read one more post.") + "</span>"); },
      jaydash: function () { line('<span class="m">' + tr("화면 옆 사이드 패널 앱 →", "a side panel app for macOS →") + '</span> <a href="https://github.com/cogito1016/Jaydash" target="_blank" rel="noopener">github.com/cogito1016/Jaydash</a>'); }
    };
    COMMANDS.posts = COMMANDS.ls;
    COMMANDS.man = COMMANDS.help;

    function exec(raw) {
      var cmdline = raw.trim();
      promptLine(cmdline);
      if (!cmdline) return;
      history.push(cmdline); hIndex = history.length;
      var parts = cmdline.split(/\s+/), name = parts[0].toLowerCase(), args = parts.slice(1);
      var fn = COMMANDS[name];
      if (!fn) { line(esc(name) + tr(": 명령을 찾을 수 없어요. help 를 입력해 보세요.", ": command not found. Try help."), "is-err"); return; }
      return fn(args);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      autoplaying = false;
      var v = input.value; input.value = "";
      exec(v);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp") { e.preventDefault(); if (hIndex > 0) input.value = history[--hIndex]; }
      else if (e.key === "ArrowDown") { e.preventDefault(); hIndex = Math.min(history.length, hIndex + 1); input.value = history[hIndex] || ""; }
      else if (e.key === "Tab") {
        e.preventDefault();
        var v = input.value.trim();
        var match = Object.keys(COMMANDS).filter(function (c) { return c.indexOf(v) === 0; });
        if (match.length === 1) input.value = match[0] + " ";
        else if (match.length > 1) line('<span class="m">' + match.join("  ") + "</span>");
      } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); screen.innerHTML = ""; }
    });
    input.addEventListener("focus", function () { autoplaying = false; });
    screen.addEventListener("click", function () { if (!window.getSelection().toString()) input.focus({ preventScroll: true }); });

    // 자동 입력: 사람이 치는 것처럼
    function typeInto(text, done) {
      if (reduceMotion) { done(); return; }
      var shown = promptLine("");
      var c = $(".c", shown), i = 0;
      shown.classList.add("is-typing");
      (function step() {
        if (!autoplaying) { shown.remove(); return; }
        c.textContent = text.slice(0, ++i);
        if (i < text.length) setTimeout(step, 45 + Math.random() * 60);
        else setTimeout(function () { shown.classList.remove("is-typing"); shown.remove(); done(); }, 250);
      })();
    }
    // 자동 실행 결과는 한 번에 뜨지 않고 한 줄씩 나타나게 합니다.
    function revealFrom(start, done) {
      var lines = Array.prototype.slice.call(screen.children, start);
      if (reduceMotion || !lines.length) { done(); return; }
      lines.forEach(function (l) { l.classList.add("is-pending"); });
      var i = 0;
      (function next() {
        if (i >= lines.length) { done(); return; }
        lines[i++].classList.remove("is-pending");
        screen.scrollTop = screen.scrollHeight;
        setTimeout(next, 70);
      })();
    }
    function play(cmds) {
      if (!cmds.length || !autoplaying) return;
      typeInto(cmds[0], function () {
        if (!autoplaying) return;
        var start = screen.children.length;
        Promise.resolve(exec(cmds[0])).then(function () {
          // 명령 줄(start)은 바로 보이고, 그 아래 출력만 차례로
          revealFrom(start + 1, function () { setTimeout(function () { play(cmds.slice(1)); }, 500); });
        });
      });
    }
    // 처음 열릴 때: 접속하는 느낌을 잠깐 준 뒤 시작합니다.
    function connect(done) {
      if (reduceMotion) { done(); return; }
      var l = line('<span class="m">' + tr("jayden@blog 에 연결하는 중", "Connecting to jayden@blog") + '<span class="term__dots-anim"></span></span>');
      var dots = $(".term__dots-anim", l), n = 0;
      var timer = setInterval(function () { dots.textContent = ".".repeat(++n % 4); }, 220);
      setTimeout(function () { clearInterval(timer); l.remove(); done(); }, 1100);
    }
    var started = false;
    var startPlay = function () {
      if (started) return; started = true;
      connect(function () {
        line('<span class="m">Last login: ' + esc(CFG.buildTime) + " on ttys001</span>");
        setTimeout(function () { play(["whoami", "ls posts --recent"]); }, 400);
      });
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { io.disconnect(); startPlay(); }
      });
      io.observe(term);
    } else startPlay();
  }

  /* ------------------------------------------------------------------
     작은 알림
     ------------------------------------------------------------------ */
  var toastEl = null, toastTimer = 0;
  function toast(msg) {
    if (!toastEl) { toastEl = doc.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); doc.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 1800);
  }

  /* 콘솔을 연 개발자에게 */
  if (window.console && console.log) {
    console.log("%c안녕하세요, 개발자님 👋", "font-size:14px;font-weight:700");
    console.log("이 블로그의 코드는 여기 있어요: https://github.com/cogito1016/cogito1016.github.io\n홈에서 터미널에 help 를 입력하거나, ⌘K 를 눌러 보세요.");
  }
})();

/* 홈 주제 목록: 더 보기 */
(function () {
  document.querySelectorAll("[data-topic-more]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var topic = btn.closest(".topic");
      topic.classList.add("is-open");
      btn.remove();
      var first = topic.querySelector(".post-row--extra a");
      if (first) first.focus({ preventScroll: true });
    });
  });
})();
