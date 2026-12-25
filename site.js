(() => {
  const root = document.documentElement;
  const STORAGE_KEY = "wasim-theme";
  const ASSET_VER = "5";
  const LIGHT_ICON = `/favicon.png?v=${ASSET_VER}`;
  const DARK_ICON = `/favicon-dark.png?v=${ASSET_VER}`;

  // Preload both monochrome logo variants for instant zero-lag theme switches
  [LIGHT_ICON, DARK_ICON].forEach((src) => {
    const pre = new Image();
    pre.src = src;
  });

  const getTheme = () => (root.dataset.theme === "light" ? "light" : "dark");

  const syncThemeAssets = (theme) => {
    const isLight = theme === "light";
    const favicon = document.getElementById("site-favicon");
    const appleIcon = document.getElementById("site-apple-icon");
    const themeColor = document.getElementById("site-theme-color");
    const colorScheme = document.getElementById("site-color-scheme");
    const toggle = document.getElementById("theme-toggle");
    const cursorImg = document.getElementById("cursor-logo-img");

    if (favicon) {
      favicon.setAttribute("href", isLight ? LIGHT_ICON : DARK_ICON);
    }
    if (appleIcon) {
      appleIcon.setAttribute(
        "href",
        isLight ? `/apple-touch-icon.png?v=${ASSET_VER}` : `/apple-touch-icon-dark.png?v=${ASSET_VER}`
      );
    }
    if (themeColor) {
      themeColor.setAttribute("content", isLight ? "#ffffff" : "#000000");
    }
    if (colorScheme) {
      colorScheme.setAttribute("content", isLight ? "only light" : "dark");
    }
    if (cursorImg) {
      cursorImg.setAttribute("src", isLight ? LIGHT_ICON : DARK_ICON);
    }

    document.querySelectorAll(".logo-img-dark").forEach((img) => {
      img.hidden = isLight;
      img.style.display = isLight ? "none" : "block";
    });
    document.querySelectorAll(".logo-img-light").forEach((img) => {
      img.hidden = !isLight;
      img.style.display = isLight ? "block" : "none";
    });

    if (toggle) {
      const nextLabel = isLight ? "Switch to dark mode" : "Switch to light mode";
      toggle.setAttribute("aria-label", nextLabel);
      toggle.setAttribute("title", nextLabel);
    }
  };

  const applyTheme = (theme, persist) => {
    root.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignore storage restrictions
      }
    }
    syncThemeAssets(theme);
  };

  // Loading circle controller (header logo + logo cursor)
  const loadStart = performance.now();
  let loadingTimer = null;

  const setSiteLoading = (active, autoClearMs) => {
    if (loadingTimer) {
      clearTimeout(loadingTimer);
      loadingTimer = null;
    }
    root.classList.toggle("is-loading", Boolean(active));
    if (active && typeof autoClearMs === "number" && autoClearMs > 0) {
      loadingTimer = setTimeout(() => {
        root.classList.remove("is-loading");
        loadingTimer = null;
      }, autoClearMs);
    }
  };

  window.setSiteLoading = setSiteLoading;

  const finishInitialLoad = () => {
    const elapsed = performance.now() - loadStart;
    const minDisplayMs = 450;
    const remaining = Math.max(0, minDisplayMs - elapsed);
    setTimeout(() => {
      if (!loadingTimer) root.classList.remove("is-loading");
    }, remaining);
  };

  if (document.readyState === "complete") {
    finishInitialLoad();
  } else {
    window.addEventListener("load", finishInitialLoad, { once: true });
  }

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) setSiteLoading(false);
  });

  document.addEventListener("DOMContentLoaded", () => {
    syncThemeAssets(getTheme());

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const next = getTheme() === "dark" ? "light" : "dark";
        applyTheme(next, true);
      });
    }

    // Trigger loading ring on internal page transitions, PDF downloads, and external links
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a[href]");
      if (!link) return;

      const rawHref = link.getAttribute("href") || "";
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      const opensNewTab = link.getAttribute("target") === "_blank" || link.hasAttribute("download");
      setSiteLoading(true, opensNewTab ? 1600 : 8000);
    });

    // Custom logo cursor with synced loading ring (works on hybrid touch+mouse laptops via any-pointer: fine).
    // Keep the native cursor when reduced-motion or high-contrast preferences are active.
    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prefersHighContrast = window.matchMedia && (
      window.matchMedia("(prefers-contrast: more)").matches ||
      window.matchMedia("(forced-colors: active)").matches
    );
    const hasFinePointer = !window.matchMedia || window.matchMedia("(any-pointer: fine)").matches;
    if (hasFinePointer && !prefersReducedMotion && !prefersHighContrast) {
      const initialIcon = getTheme() === "light" ? LIGHT_ICON : DARK_ICON;
      const cursor = document.createElement("div");
      cursor.id = "site-cursor";
      cursor.className = "site-cursor";
      cursor.setAttribute("aria-hidden", "true");
      cursor.innerHTML =
        '<div class="cursor-badge">' +
          `<img id="cursor-logo-img" class="cursor-img" src="${initialIcon}" width="26" height="26" alt="">` +
          '<svg class="cursor-spinner" viewBox="0 0 38 38" aria-hidden="true">' +
            '<circle class="cursor-spinner-track" cx="19" cy="19" r="17"></circle>' +
            '<circle class="cursor-spinner-arc" cx="19" cy="19" r="17"></circle>' +
          "</svg>" +
        "</div>";
      document.body.appendChild(cursor);
      root.classList.add("has-custom-cursor");

      let rafPending = false;
      let pointerX = -100;
      let pointerY = -100;
      let visible = false;

      const interactiveSelector = 'a, button, summary, [role="button"], input, select, textarea';

      const renderCursor = () => {
        rafPending = false;
        cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      };

      const handlePointer = (event) => {
        if (event.pointerType === "touch") {
          visible = false;
          cursor.classList.remove("is-visible");
          root.classList.remove("has-custom-cursor");
          return;
        }
        root.classList.add("has-custom-cursor");
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!visible) {
          visible = true;
          cursor.classList.add("is-visible");
        }
        const isInteractive = Boolean(event.target && event.target.closest && event.target.closest(interactiveSelector));
        cursor.classList.toggle("is-interactive", isInteractive);
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(renderCursor);
        }
      };

      document.addEventListener("pointermove", handlePointer, { passive: true });
      document.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "touch") cursor.classList.add("is-pressed");
      }, { passive: true });
      document.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"), { passive: true });
      document.addEventListener("mouseleave", () => {
        visible = false;
        cursor.classList.remove("is-visible");
      });
      window.addEventListener("blur", () => {
        visible = false;
        cursor.classList.remove("is-visible");
      });
    }

    // Active section highlight for in-page navigation
    const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
    const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    if (sections.length) {
      const updateScrollSpy = () => {
        let current = null;
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= 140) current = section;
        }
        navLinks.forEach((link) => {
          if (current && link.getAttribute("href") === `#${current.id}`) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      };
      document.addEventListener("scroll", updateScrollSpy, { passive: true });
      updateScrollSpy();
    }
  });
})();
