(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "knight-realm";

  function applyRealm(realm, persist) {
    var isRoyal = realm === "royal";
    root.classList.toggle("realm-royal", isRoyal);
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, isRoyal ? "royal" : "holy"); } catch (e) {}
    }
    document.querySelectorAll("[data-realm]").forEach(function (btn) {
      var active = btn.getAttribute("data-realm") === (isRoyal ? "royal" : "holy");
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    var sigil = document.querySelector(".k-hero__sigil");
    if (sigil) sigil.textContent = isRoyal ? "♛ REALM OF CROWN" : "✦ REALM OF HALO";
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!themeMeta) {
      themeMeta = document.createElement("meta");
      themeMeta.name = "theme-color";
      document.head.appendChild(themeMeta);
    }
    themeMeta.content = isRoyal ? "#0d090b" : "#09090f";
  }

  function initRealmSwitch() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    applyRealm(saved === "royal" ? "royal" : "holy", false);

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-realm]");
      if (!btn) return;
      applyRealm(btn.getAttribute("data-realm"), true);
    });

    // Add a compact realm sigil on non-home pages so the dual realm is explorable everywhere
    if (!document.querySelector(".k-hero")) {
      var floatSwitch = document.createElement("div");
      floatSwitch.className = "k-float-realm k-realm-switch";
      floatSwitch.setAttribute("role", "group");
      floatSwitch.setAttribute("aria-label", "切换领域形态");
      floatSwitch.innerHTML =
        '<button type="button" data-realm="holy" title="切换至圣辉领域">✦ 圣辉</button>' +
        '<span class="k-realm-switch__sep">|</span>' +
        '<button type="button" data-realm="royal" title="切换至王权领域">♛ 王权</button>';
      document.body.appendChild(floatSwitch);
      applyRealm(root.classList.contains("realm-royal") ? "royal" : "holy", false);
    }
  }

  function initMist() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer: fine)").matches) return;
    var mist = document.createElement("div");
    mist.className = "k-mist";
    mist.setAttribute("aria-hidden", "true");
    document.body.appendChild(mist);

    var tx = window.innerWidth / 2, ty = window.innerHeight / 3;
    var cx = tx, cy = ty, running = false;

    function tick() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      mist.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        requestAnimationFrame(tick);
      } else {
        running = false;
      }
    }

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      document.body.classList.add("k-mist-active");
      if (!running) {
        running = true;
        requestAnimationFrame(tick);
      }
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      document.body.classList.remove("k-mist-active");
    });
  }

  function initScrollProgress() {
    var bar = document.createElement("div");
    bar.className = "k-scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    var ticking = false;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.setProperty("--k-progress", pct.toFixed(2) + "%");
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  function initMastheadHeight() {
    var masthead = document.querySelector(".masthead");
    if (!masthead) return;
    function measure() {
      root.style.setProperty("--k-masthead-h", masthead.offsetHeight + "px");
    }
    measure();
    window.addEventListener("resize", measure, { passive: true });
    if ("ResizeObserver" in window) {
      new ResizeObserver(measure).observe(masthead);
    }
  }

  function initReveal() {
    var items = document.querySelectorAll(".k-reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  function initLightbox() {
    var triggers = document.querySelectorAll("[data-lightbox]");
    if (!triggers.length) return null;

    var box = document.createElement("div");
    box.className = "k-lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "图片全屏阅览");
    box.setAttribute("aria-hidden", "true");
    box.innerHTML =
      '<button type="button" class="k-lightbox__close" aria-label="关闭图片">✕</button>' +
      '<img alt="">' +
      '<div class="k-lightbox__hint">点击空白处或按 ESC 关闭</div>';
    document.body.appendChild(box);

    var img = box.querySelector("img");
    var hint = box.querySelector(".k-lightbox__hint");
    var lastFocus = null;

    function isOpen() {
      return box.classList.contains("is-open");
    }

    function open(src, trigger, options) {
      if (!src) return;
      options = options || {};
      lastFocus = trigger || document.activeElement;
      box.classList.toggle("k-lightbox--poster", !!options.poster);
      img.alt = options.alt || (trigger && trigger.getAttribute("alt")) || "全屏图片";
      hint.textContent = options.hint || (options.poster
        ? "上下滑动阅览全卷 · 点击空白处或按 ESC 关闭"
        : "图片已居中完整展示 · 点击空白处或按 ESC 关闭");
      img.src = src;
      box.scrollTop = 0;
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (smoothScroller) smoothScroller.stop();
      window.requestAnimationFrame(function () {
        box.querySelector(".k-lightbox__close").focus({ preventScroll: true });
      });
    }

    function close() {
      if (!isOpen()) return;
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      img.src = "";
      if (!document.querySelector(".k-codex.is-open")) {
        document.body.style.overflow = "";
        if (smoothScroller) smoothScroller.start();
      }
      if (lastFocus && document.contains(lastFocus)) {
        lastFocus.focus({ preventScroll: true });
      }
    }

    triggers.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        var src = el.getAttribute("data-full-src") || el.getAttribute("data-lightbox") || el.getAttribute("src") || el.getAttribute("href");
        open(src, el, {
          poster: !!el.closest(".k-poster-frame"),
          alt: el.getAttribute("alt")
        });
      });
    });

    box.addEventListener("click", function (e) {
      if (e.target === box || e.target.closest(".k-lightbox__close")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        close();
      }
    });

    return { open: open, close: close, isOpen: isOpen };
  }

  function initKnowledgeGraph(lightbox) {
    var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-codex-trigger]"));
    if (!triggers.length || !lightbox) return;

    var overlay = document.createElement("div");
    overlay.className = "k-codex";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "k-codex-title");
    overlay.innerHTML =
      '<header class="k-codex__topbar">' +
        '<button type="button" class="k-codex__back">← 返回秘典</button>' +
        '<div class="k-codex__heading"><span>KNOWLEDGE CONSTELLATION</span><h2 id="k-codex-title"></h2></div>' +
        '<div class="k-codex__count"></div>' +
        '<button type="button" class="k-codex__close" aria-label="关闭知识图谱">✕</button>' +
      '</header>' +
      '<div class="k-codex__stage">' +
        '<div class="k-codex__canvas"><svg class="k-codex__links" aria-hidden="true"></svg></div>' +
      '</div>' +
      '<footer class="k-codex__footer">节点严格按原始编纂顺序展开 · 点击节点居中阅览 · ESC 返回</footer>';
    document.body.appendChild(overlay);

    var titleEl = overlay.querySelector("#k-codex-title");
    var countEl = overlay.querySelector(".k-codex__count");
    var stage = overlay.querySelector(".k-codex__stage");
    var canvas = overlay.querySelector(".k-codex__canvas");
    var svg = overlay.querySelector(".k-codex__links");
    var closeButton = overlay.querySelector(".k-codex__close");
    var currentTrigger = null;
    var nodeButtons = [];
    var closeTimer = null;

    function isMobileTree() {
      return window.matchMedia("(max-width: 760px)").matches;
    }

    function addPath(d, className) {
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      path.setAttribute("class", className || "k-codex__link");
      svg.appendChild(path);
    }

    function place(el, x, y) {
      el.style.left = x + "px";
      el.style.top = y + "px";
    }

    function layout() {
      if (overlay.hidden || !nodeButtons.length) return;
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var width = rect.width;
      var height = rect.height;
      svg.setAttribute("viewBox", "0 0 " + width + " " + height);
      svg.innerHTML = "";
      var core = canvas.querySelector(".k-codex__core");

      if (isMobileTree()) {
        var totalHeight = Math.max(stage.clientHeight, 190 + nodeButtons.length * 82);
        canvas.style.height = totalHeight + "px";
        svg.setAttribute("viewBox", "0 0 " + width + " " + totalHeight);
        var centerX = width / 2;
        place(core, centerX, 58);
        var lastY = 142 + (nodeButtons.length - 1) * 82;
        addPath("M " + centerX + " 94 L " + centerX + " " + lastY, "k-codex__trunk");
        nodeButtons.forEach(function (button, index) {
          var y = 142 + index * 82;
          var direction = index % 2 ? 1 : -1;
          var edgeX = centerX + direction * Math.min(126, width * 0.32);
          place(button, centerX, y);
          addPath("M " + centerX + " " + y + " C " + (centerX + direction * 34) + " " + y + " " + (edgeX - direction * 26) + " " + y + " " + edgeX + " " + y);
        });
        return;
      }

      canvas.style.height = "100%";
      var count = nodeButtons.length;
      var center = { x: width / 2, y: height / 2 };
      place(core, center.x, center.y);
      var innerCount = count <= 10 ? 0 : Math.min(8, Math.ceil(count * 0.3));
      var positions = [];
      var innerPositions = [];

      nodeButtons.forEach(function (button, index) {
        var point;
        if (index < innerCount) {
          var innerAngle = -Math.PI / 2 + (Math.PI * 2 * index / innerCount);
          point = {
            x: center.x + Math.cos(innerAngle) * width * 0.205,
            y: center.y + Math.sin(innerAngle) * height * 0.22
          };
          innerPositions.push(point);
        } else {
          var outerIndex = index - innerCount;
          var outerCount = count - innerCount;
          var outerAngle = -Math.PI / 2 + (Math.PI * 2 * outerIndex / outerCount);
          point = {
            x: center.x + Math.cos(outerAngle) * width * 0.405,
            y: center.y + Math.sin(outerAngle) * height * 0.375
          };
        }
        positions.push(point);
        place(button, point.x, point.y);

        var source = center;
        if (index >= innerCount && innerPositions.length) {
          source = innerPositions[Math.min(innerPositions.length - 1, Math.floor((index - innerCount) * innerPositions.length / (count - innerCount)))];
        }
        var bend = index >= innerCount ? (source.x + point.x) / 2 : center.x;
        addPath("M " + source.x + " " + source.y + " C " + bend + " " + source.y + " " + bend + " " + point.y + " " + point.x + " " + point.y);
      });

      // Subtle ring connections give the radial tree a neural-network quality.
      if (innerPositions.length > 2) {
        for (var ringIndex = 0; ringIndex < innerPositions.length; ringIndex++) {
          var a = innerPositions[ringIndex];
          var b = innerPositions[(ringIndex + 1) % innerPositions.length];
          addPath("M " + a.x + " " + a.y + " L " + b.x + " " + b.y, "k-codex__link k-codex__link--mesh");
        }
      }
      if (count - innerCount > 2) {
        for (var meshIndex = innerCount; meshIndex < count; meshIndex++) {
          var c = positions[meshIndex];
          var d = positions[meshIndex === count - 1 ? innerCount : meshIndex + 1];
          addPath("M " + c.x + " " + c.y + " L " + d.x + " " + d.y, "k-codex__link k-codex__link--mesh");
        }
      }
    }

    function buildGraph(trigger) {
      var category = trigger.getAttribute("data-category");
      var gallery = document.getElementById(category);
      if (!gallery) return;
      var items = Array.prototype.slice.call(gallery.querySelectorAll(".map-item"));
      if (!items.length) return;

      currentTrigger = trigger;
      nodeButtons = [];
      svg.innerHTML = "";
      canvas.querySelectorAll(".k-codex__node, .k-codex__core").forEach(function (el) { el.remove(); });
      stage.scrollTop = 0;

      var title = trigger.querySelector(".bookmark-title").textContent.trim();
      titleEl.textContent = title;
      countEl.textContent = String(items.length).padStart(2, "0") + " NODES · 按原序展开";
      triggers.forEach(function (card) { card.classList.toggle("is-selected", card === trigger); });

      var core = document.createElement("div");
      core.className = "k-codex__core";
      core.innerHTML = '<span>' + trigger.querySelector(".bookmark-num").textContent + '</span><strong>' + title + '</strong><small>ORIGINAL ORDER</small>';
      canvas.appendChild(core);

      items.forEach(function (item, index) {
        var sourceImage = item.querySelector("img");
        var sourceTitle = item.querySelector(".map-item-title");
        var nodeTitle = sourceTitle ? sourceTitle.textContent.trim() : (sourceImage.getAttribute("alt") || "知识节点");
        var fullSrc = sourceImage.getAttribute("data-full-src") || sourceImage.getAttribute("data-lightbox");
        var button = document.createElement("button");
        button.type = "button";
        button.className = "k-codex__node";
        button.style.setProperty("--node-index", index);
        button.setAttribute("aria-label", "第 " + (index + 1) + " 张：" + nodeTitle);
        button.innerHTML = '<span class="k-codex__node-num">' + String(index + 1).padStart(2, "0") + '</span>';

        var thumb = document.createElement("img");
        thumb.src = sourceImage.getAttribute("src");
        thumb.alt = "";
        thumb.loading = "lazy";
        thumb.decoding = "async";
        button.appendChild(thumb);

        var label = document.createElement("span");
        label.className = "k-codex__node-title";
        label.textContent = nodeTitle;
        button.appendChild(label);

        button.addEventListener("click", function () {
          lightbox.open(fullSrc, button, {
            alt: nodeTitle,
            hint: "第 " + (index + 1) + " / " + items.length + " 节点 · 点击空白处返回图谱"
          });
        });
        canvas.appendChild(button);
        nodeButtons.push(button);
      });

      window.requestAnimationFrame(function () {
        layout();
        nodeButtons.forEach(function (button) { button.classList.add("is-visible"); });
      });
    }

    function open(trigger) {
      if (closeTimer) window.clearTimeout(closeTimer);
      buildGraph(trigger);
      if (!currentTrigger) return;
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      if (smoothScroller) smoothScroller.stop();
      window.requestAnimationFrame(function () {
        overlay.classList.add("is-open");
        closeButton.focus({ preventScroll: true });
      });
    }

    function close() {
      if (overlay.hidden) return;
      overlay.classList.remove("is-open");
      closeTimer = window.setTimeout(function () {
        overlay.hidden = true;
        canvas.style.height = "";
        svg.innerHTML = "";
      }, 220);
      triggers.forEach(function (card) { card.classList.remove("is-selected"); });
      if (!lightbox.isOpen()) {
        document.body.style.overflow = "";
        if (smoothScroller) smoothScroller.start();
      }
      if (currentTrigger) currentTrigger.focus({ preventScroll: true });
      currentTrigger = null;
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () { open(trigger); });
      trigger.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(trigger);
        }
      });
    });
    overlay.querySelector(".k-codex__back").addEventListener("click", close);
    closeButton.addEventListener("click", close);

    document.addEventListener("keydown", function (e) {
      if (!overlay.classList.contains("is-open") || lightbox.isOpen()) return;
      if (e.key === "Escape") close();
      if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && document.activeElement.classList.contains("k-codex__node")) {
        var currentIndex = nodeButtons.indexOf(document.activeElement);
        var nextIndex = e.key === "ArrowRight" ? currentIndex + 1 : currentIndex - 1;
        nextIndex = (nextIndex + nodeButtons.length) % nodeButtons.length;
        nodeButtons[nextIndex].focus();
      }
    });

    var resizeFrame = null;
    window.addEventListener("resize", function () {
      if (overlay.hidden) return;
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(layout);
    }, { passive: true });
  }

  function initExpeditionDeck() {
    var deck = document.getElementById("expedition-deck");
    if (!deck) return;

    var slides = Array.prototype.slice.call(deck.querySelectorAll(".k-deck__slide"));
    var runes = Array.prototype.slice.call(deck.querySelectorAll(".k-deck__rune"));
    var prevBtn = deck.querySelector("[data-deck-prev]");
    var nextBtn = deck.querySelector("[data-deck-next]");
    var nextTitle = deck.querySelector(".k-deck__next-title");
    var nextLabel = deck.querySelector(".k-deck__next-label");
    if (!slides.length) return;

    var shortTitles = [
      "医学科研工作台 & AI Agent 平台",
      "红参谋 Creator 版",
      "盲人按摩机构服务平台",
      "喵呜 · AI 宠物陪伴养成",
      "竞赛智能客服系统",
      "回到第一段远征"
    ];
    var current = 0;
    var lastWheel = 0;

    function render(index, animate) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        var isActive = i === current;
        if (!isActive) {
          if (slide.contains(document.activeElement)) {
            document.activeElement.blur();
          }
          slide.querySelectorAll("details[open]").forEach(function (d) {
            d.removeAttribute("open");
          });
        }
        slide.classList.toggle("is-active", isActive);
        slide.classList.toggle("is-past", i < current);
        slide.setAttribute("aria-hidden", isActive ? "false" : "true");
        if (isActive) {
          slide.removeAttribute("inert");
          var scroller = slide.querySelector(".k-deck__scroll");
          if (scroller) scroller.scrollTop = 0;
          // Restart entrance choreography
          if (animate !== false) {
            slide.style.animation = "none";
            void slide.offsetWidth;
            slide.style.animation = "";
          }
        } else {
          slide.setAttribute("inert", "");
        }
      });
      runes.forEach(function (rune, i) {
        var isActive = i === current;
        rune.classList.toggle("is-active", isActive);
        rune.setAttribute("aria-selected", isActive ? "true" : "false");
      });
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextTitle) {
        var titleText = current === slides.length - 1 ? "回到第一段远征" : shortTitles[current];
        nextTitle.innerHTML = '<span class="k-deck__next-name">' + titleText + '</span> <span class="k-deck__arrow">' + (current === slides.length - 1 ? "↺" : "→") + "</span>";
      }
      if (nextLabel) {
        nextLabel.textContent = current === slides.length - 1 ? "THE END · RETURN" : "NEXT EXPEDITION";
      }
    }

    function next() { render(current + 1); }
    function prev() { if (current > 0) render(current - 1); }

    deck.addEventListener("click", function (e) {
      var gotoBtn = e.target.closest("[data-goto]");
      if (gotoBtn) {
        render(parseInt(gotoBtn.getAttribute("data-goto"), 10));
        return;
      }
      if (e.target.closest("[data-deck-next]")) {
        next();
        return;
      }
      if (e.target.closest("[data-deck-prev]")) {
        prev();
        return;
      }
      // Clicking interactive reading elements must not flip the page
      if (e.target.closest("a, button, details, summary, .k-deck__scroll a")) return;
      if (moved) return;
      next();
    });

    // Track drag so swiping to scroll/select never triggers a click-flip
    var startX = 0, startY = 0, moved = false;
    deck.addEventListener("pointerdown", function (e) {
      startX = e.clientX;
      startY = e.clientY;
      moved = false;
    });
    deck.addEventListener("pointermove", function (e) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) moved = true;
    });
    deck.addEventListener("click", function () {
      setTimeout(function () { moved = false; }, 0);
    }, true);

    deck.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    deck.addEventListener("touchend", function (e) {
      if (e.target.closest("details[open]")) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx) * 1.4) {
        if (dy < 0) next(); else prev();
      } else if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) next(); else prev();
      }
    }, { passive: true });

    // Desktop wheel on the deck flips slides with a cooldown (unless reading open scroll)
    deck.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaY) < 24) return;
      var activeScroll = slides[current].querySelector(".k-deck__scroll");
      var detailsOpen = slides[current].querySelector("details[open]");
      if (detailsOpen && activeScroll) {
        var canScrollDown = activeScroll.scrollTop + activeScroll.clientHeight < activeScroll.scrollHeight - 4;
        var canScrollUp = activeScroll.scrollTop > 4;
        if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp)) return;
      }
      // At first/last boundary, release wheel so the page can scroll naturally
      if ((e.deltaY > 0 && current === slides.length - 1) || (e.deltaY < 0 && current === 0)) return;
      if (e.cancelable) e.preventDefault();
      var now = Date.now();
      if (now - lastWheel < 850) return;
      lastWheel = now;
      if (e.deltaY > 0) next(); else prev();
    }, { passive: false });

    document.addEventListener("keydown", function (e) {
      if (e.target.closest("input, textarea, select") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector(".k-lightbox.is-open, #imageModal[style*='flex']")) return;
      var rect = deck.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.5 || rect.bottom < window.innerHeight * 0.4) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      }
    });

    if (window.matchMedia("(pointer: fine)").matches) {
      deck.addEventListener("mousemove", function (e) {
        var rect = deck.getBoundingClientRect();
        deck.style.setProperty("--k-deck-x", ((e.clientX - rect.left) / rect.width * 100).toFixed(1) + "%");
        deck.style.setProperty("--k-deck-y", ((e.clientY - rect.top) / rect.height * 100).toFixed(1) + "%");
      }, { passive: true });
    }

    render(0, false);
  }

  /* ------------------------------------------------------------------------
     方案 B — Lenis 惯性滚动 + GSAP 电影级视差 / 数字递增 / 磁吸微交互
     ------------------------------------------------------------------------ */
  var smoothScroller = null;

  function initSmoothScrollAndMotion() {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia("(pointer: fine)").matches;

    // Prevent Lenis from hijacking wheel events inside the full-screen deck or lightbox
    var deck = document.getElementById("expedition-deck");
    if (deck) deck.setAttribute("data-lenis-prevent", "");
    var lightbox = document.querySelector(".k-lightbox");
    if (lightbox) lightbox.setAttribute("data-lenis-prevent", "");

    if (reduced) return;

    if (typeof window.Lenis === "function") {
      smoothScroller = new window.Lenis({
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95,
        prevent: function (node) {
          return !!(node && node.closest && node.closest("[data-lenis-prevent], #expedition-deck, .k-lightbox"));
        }
      });

      if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
        smoothScroller.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add(function (time) {
          smoothScroller.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        var rafLenis = function (time) {
          smoothScroller.raf(time);
          requestAnimationFrame(rafLenis);
        };
        requestAnimationFrame(rafLenis);
      }

      // Smooth anchor navigation with masthead offset
      document.addEventListener("click", function (e) {
        var link = e.target.closest('a[href^="#"]');
        if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var hash = link.getAttribute("href");
        if (!hash || hash === "#") return;
        var target = document.querySelector(hash);
        if (!target) return;
        e.preventDefault();
        var masthead = document.querySelector(".masthead");
        var offset = -((masthead ? masthead.offsetHeight : 0) + 16);
        smoothScroller.scrollTo(target, { offset: offset, duration: 1.35 });
      });
    }

    if (typeof window.gsap === "undefined") return;
    var gsap = window.gsap;
    var hasST = typeof window.ScrollTrigger !== "undefined";
    if (hasST) gsap.registerPlugin(window.ScrollTrigger);
    var ST = window.ScrollTrigger;

    // 1. Hero entrance choreography
    if (document.querySelector(".k-hero")) {
      var introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      introTl
        .from(".k-hero__content > *", {
          y: 26,
          opacity: 0,
          duration: 1.05,
          stagger: 0.085,
          delay: 0.1,
          clearProps: "all"
        })
        .from(".k-hero__portraits", {
          x: 36,
          opacity: 0,
          duration: 1.35,
          clearProps: "transform,opacity"
        }, 0.18);

      if (hasST && finePointer) {
        gsap.to(".k-hero__bg", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: ".k-hero", start: "top top", end: "bottom top", scrub: 0.8 }
        });
        gsap.to(".k-hero__portraits", {
          y: -42,
          ease: "none",
          scrollTrigger: { trigger: ".k-hero", start: "top top", end: "bottom top", scrub: 0.8 }
        });
      }
    }

    // 2. Sacred Scroll poster 3D reveal & subtle parallax
    if (hasST && document.querySelector(".k-poster-frame")) {
      gsap.set(".k-poster-layout", { perspective: 1200 });
      gsap.fromTo(".k-poster-frame",
        { rotateX: 7, y: 42, opacity: 0.55 },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".k-poster-frame",
            start: "top 94%",
            end: "top 46%",
            scrub: 0.7
          }
        }
      );
    }

    // 3. Metric count-up on viewport entry
    if (hasST) {
      document.querySelectorAll(".k-metric__value").forEach(function (el) {
        var raw = el.textContent.trim();
        var matches = raw.match(/\d+(?:\.\d+)?/g);
        if (!matches) return;
        var template = raw;
        var proxy = { progress: 0 };
        var parts = matches.map(function (m) { return { val: parseFloat(m), decimals: (m.split(".")[1] || "").length }; });

        function paint(p) {
          var idx = 0;
          el.textContent = template.replace(/\d+(?:\.\d+)?/g, function () {
            var part = parts[idx++];
            var current = part.val * p;
            return current.toFixed(part.decimals);
          });
        }

        gsap.set(el, { opacity: 0, y: 14 });
        ST.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: function () {
            gsap.to(el, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });
            gsap.to(proxy, {
              progress: 1,
              duration: 1.6,
              ease: "power3.out",
              onUpdate: function () { paint(proxy.progress); }
            });
          }
        });
      });
    }

    // 4. Magnetic micro-interactions (desktop only)
    if (finePointer) {
      document.querySelectorAll(".k-btn, .k-deck__next, .k-realm-switch button").forEach(function (btn) {
        btn.addEventListener("mousemove", function (e) {
          var rect = btn.getBoundingClientRect();
          var relX = e.clientX - (rect.left + rect.width / 2);
          var relY = e.clientY - (rect.top + rect.height / 2);
          gsap.to(btn, {
            x: relX * 0.18,
            y: relY * 0.18,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto"
          });
        });
        btn.addEventListener("mouseleave", function () {
          gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.75,
            ease: "elastic.out(1, 0.42)",
            overwrite: "auto"
          });
        });
      });

      // Cursor-tracking spotlight on cards
      document.querySelectorAll(".k-card").forEach(function (card) {
        var spot = document.createElement("span");
        spot.className = "k-card__spotlight";
        spot.setAttribute("aria-hidden", "true");
        card.appendChild(spot);
        card.addEventListener("mousemove", function (e) {
          var rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
          card.style.setProperty("--my", (e.clientY - rect.top) + "px");
        }, { passive: true });
      });
    }
  }

  /* ------------------------------------------------------------------------
     方案 C — 加冕仪式 · 哥特尖拱 SVG 全屏幕布转场
     ------------------------------------------------------------------------ */
  function initPageTransition() {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof window.gsap === "undefined") return;
    var gsap = window.gsap;

    var veil = document.createElement("div");
    veil.className = "k-veil";
    veil.setAttribute("aria-hidden", "true");
    veil.innerHTML =
      '<svg class="k-veil__svg" viewBox="0 0 100 100" preserveAspectRatio="none">' +
        '<path class="k-veil__fill" fill="#07070c"></path>' +
        '<path class="k-veil__edge" fill="none" stroke="rgba(240, 149, 162, 0.75)" stroke-width="1.2" vector-effect="non-scaling-stroke"></path>' +
      '</svg>' +
      '<div class="k-veil__sigil">' +
        '<span class="k-veil__sigil-icon">✦</span>' +
        '<span class="k-veil__sigil-text">Coronation</span>' +
      '</div>';
    document.body.appendChild(veil);

    var fillPath = veil.querySelector(".k-veil__fill");
    var edgePath = veil.querySelector(".k-veil__edge");
    var sigil = veil.querySelector(".k-veil__sigil");
    var state = { lift: 0 };
    var navigating = false;
    var failSafe = null;

    function drawPath(lift) {
      // lift 0: below viewport; lift 1: fully covering viewport; lift 2: exited above viewport
      var isCovering = lift <= 1;
      var closeY = isCovering ? 106 : -8;
      var baseY = isCovering ? 106 - lift * 114 : -8 - (lift - 1) * 106;
      var arch = Math.max(0, 1 - lift) * 15 + 1.5;
      var apexY = baseY - arch;
      var d = "M 0 " + closeY + " L 0 " + baseY.toFixed(2) +
        " C 24 " + baseY.toFixed(2) + ", 35 " + apexY.toFixed(2) + ", 50 " + apexY.toFixed(2) +
        " C 65 " + apexY.toFixed(2) + ", 76 " + baseY.toFixed(2) + ", 100 " + baseY.toFixed(2) +
        " L 100 " + closeY + " Z";
      fillPath.setAttribute("d", d);
      edgePath.setAttribute("d", "M 0 " + baseY.toFixed(2) +
        " C 24 " + baseY.toFixed(2) + ", 35 " + apexY.toFixed(2) + ", 50 " + apexY.toFixed(2) +
        " C 65 " + apexY.toFixed(2) + ", 76 " + baseY.toFixed(2) + ", 100 " + baseY.toFixed(2));
    }

    function setActive(on) {
      veil.classList.toggle("is-active", on);
      if (smoothScroller) {
        if (on) smoothScroller.stop(); else smoothScroller.start();
      }
    }

    function revealIncoming() {
      state.lift = 1;
      drawPath(1);
      setActive(true);
      gsap.set(sigil, { opacity: 1, scale: 1 });
      var tl = gsap.timeline({
        onComplete: function () { setActive(false); }
      });
      tl.to(sigil, { opacity: 0, scale: 1.08, duration: 0.3, ease: "power2.in" }, 0.08)
        .to(state, {
          lift: 2,
          duration: 0.95,
          ease: "power3.inOut",
          onUpdate: function () { drawPath(state.lift); }
        }, 0.05);
    }

    // Check if arriving from a coronation transition
    var arriving = false;
    try {
      if (sessionStorage.getItem("knight-veil") === "1") {
        sessionStorage.removeItem("knight-veil");
        arriving = true;
      }
    } catch (e) {}

    if (arriving) {
      revealIncoming();
    } else {
      drawPath(0);
    }

    // Restore from back/forward cache cleanly
    window.addEventListener("pageshow", function (e) {
      if (e.persisted && navigating) {
        navigating = false;
        if (failSafe) clearTimeout(failSafe);
        gsap.to(sigil, { opacity: 0, duration: 0.25 });
        gsap.to(state, {
          lift: 2,
          duration: 0.7,
          ease: "power3.inOut",
          onUpdate: function () { drawPath(state.lift); },
          onComplete: function () { setActive(false); state.lift = 0; }
        });
      }
    });

    document.addEventListener("click", function (e) {
      if (navigating || e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var link = e.target.closest("a[href]");
      if (!link) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download") || link.hasAttribute("data-lightbox")) return;
      if (link.closest(".k-lightbox") || link.closest(".no-transition")) return;

      var href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#" || /^(mailto|tel|javascript):/i.test(href)) return;

      var url;
      try { url = new URL(link.href, window.location.href); } catch (err) { return; }
      if (url.origin !== window.location.origin) return;
      // Same-page hash link
      if (url.pathname === window.location.pathname && url.hash) return;

      e.preventDefault();
      navigating = true;
      try { sessionStorage.setItem("knight-veil", "1"); } catch (err) {}

      setActive(true);
      var tl = gsap.timeline({
        onComplete: function () { window.location.href = url.href; }
      });
      tl.to(state, {
        lift: 1,
        duration: 0.68,
        ease: "power3.inOut",
        onUpdate: function () { drawPath(state.lift); }
      }, 0);
      tl.fromTo(sigil,
        { opacity: 0, scale: 0.82 },
        { opacity: 1, scale: 1, duration: 0.42, ease: "power2.out" },
        0.24
      );

      // Fail-safe: if navigation stalls (e.g. offline), lower the veil back down
      failSafe = setTimeout(function () {
        if (!navigating) return;
        navigating = false;
        try { sessionStorage.removeItem("knight-veil"); } catch (err) {}
        gsap.to(sigil, { opacity: 0, duration: 0.25 });
        gsap.to(state, {
          lift: 0,
          duration: 0.65,
          ease: "power3.inOut",
          onUpdate: function () { drawPath(state.lift); },
          onComplete: function () { setActive(false); }
        });
      }, 2400);
    });
  }

  // Highlight the current realm in the cached masthead (include_cached cannot read page.url reliably)
  function initActiveNav() {
    var path = window.location.pathname.replace(/index\.html$/, "");
    if (path.charAt(path.length - 1) !== "/") path += "/";
    document.querySelectorAll(".greedy-nav .visible-links a, .greedy-nav .hidden-links a").forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "/") return;
      var linkPath = href.replace(/index\.html$/, "");
      if (linkPath.charAt(linkPath.length - 1) !== "/") linkPath += "/";
      var isActive = path === linkPath;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
        if (link.parentElement) link.parentElement.classList.add("active");
      } else {
        link.removeAttribute("aria-current");
        if (link.parentElement) link.parentElement.classList.remove("active");
      }
    });
  }

  function init() {
    initRealmSwitch();
    initMist();
    initScrollProgress();
    initMastheadHeight();
    initActiveNav();
    initReveal();
    var lightbox = initLightbox();
    initKnowledgeGraph(lightbox);
    initExpeditionDeck();
    initSmoothScrollAndMotion();
    initPageTransition();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
