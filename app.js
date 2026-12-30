(() => {
  // Respaldo automático de foto en la credencial Builder ID
  function initAvatarFallback() {
    const avatarImg = document.getElementById("builder-avatar");
    const avatarFallback = document.getElementById("builder-avatar-fallback");

    if (!avatarImg || !avatarFallback) return;

    const avatarContainer = avatarImg.closest("picture") || avatarImg;
    let triedDirectSrc = false;

    const showFallback = () => {
      avatarContainer.hidden = true;
      avatarImg.hidden = true;
      avatarFallback.hidden = false;
    };

    const showImage = () => {
      avatarContainer.hidden = false;
      avatarImg.hidden = false;
      avatarFallback.hidden = true;
    };

    const handleAvatarError = () => {
      if (!triedDirectSrc && avatarContainer.tagName === "PICTURE") {
        const sources = avatarContainer.querySelectorAll("source");
        if (sources.length > 0) {
          triedDirectSrc = true;
          for (const source of sources) {
            source.remove();
          }
          avatarImg.src = avatarImg.getAttribute("src") || "";
          return;
        }
      }
      showFallback();
    };

    avatarImg.addEventListener("error", handleAvatarError);
    avatarImg.addEventListener("load", () => {
      if (avatarImg.naturalWidth > 0) {
        showImage();
      } else {
        handleAvatarError();
      }
    });

    if (avatarImg.complete && avatarImg.naturalWidth === 0) {
      handleAvatarError();
    }
  }

  // Copia de correo al portapapeles con confirmación accesible durante 2 segundos
  function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    const feedbackRegion = document.getElementById("copy-feedback");

    if (!copyBtn) return;

    const defaultLabel = "Copiar correo";
    const copiedLabel = "Correo copiado";
    let resetTimerId = null;

    const copyText = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }

      const tempInput = document.createElement("textarea");
      tempInput.value = text;
      tempInput.setAttribute("readonly", "");
      tempInput.style.position = "fixed";
      tempInput.style.opacity = "0";
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    };

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "yamilrafart@hotmail.com";

      try {
        await copyText(email);
        copyBtn.textContent = copiedLabel;
        copyBtn.classList.add("is-copied");

        if (feedbackRegion) {
          feedbackRegion.textContent = "";
          window.requestAnimationFrame(() => {
            feedbackRegion.textContent = "Correo copiado al portapapeles";
          });
        }

        if (resetTimerId) {
          window.clearTimeout(resetTimerId);
        }

        resetTimerId = window.setTimeout(() => {
          copyBtn.textContent = defaultLabel;
          copyBtn.classList.remove("is-copied");
          if (feedbackRegion) {
            feedbackRegion.textContent = "";
          }
          resetTimerId = null;
        }, 2000);
      } catch {
        if (feedbackRegion) {
          feedbackRegion.textContent = `Selecciona y copia manualmente el correo ${email}`;
        }
      }
    });
  }

  // Impresión directa de la ficha en formato A4
  function initPrintAction() {
    const printBtn = document.getElementById("print-resume-btn");
    if (!printBtn) return;

    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // Filtro interactivo de tecnologías cruzado con proyectos y sincronizado en la URL
  function initTechFilter() {
    const techButtons = Array.from(document.querySelectorAll(".tech-tag[data-tech]"));
    const projectCards = Array.from(document.querySelectorAll("[data-project]"));
    const clearButtons = Array.from(document.querySelectorAll("[data-clear-filter]"));
    const contextNote = document.getElementById("filter-context-note");
    const stackFilterBar = document.getElementById("stack-filter-bar");
    const stackFilterSummary = document.getElementById("stack-filter-summary");
    const jumpToProjectsBtn = document.getElementById("jump-to-projects-btn");
    const projectsSection = document.getElementById("seccion-proyectos");

    if (techButtons.length === 0) return;

    const canonicalTechMap = new Map();
    for (const button of techButtons) {
      const tech = button.dataset.tech;
      if (tech) {
        canonicalTechMap.set(tech.toLowerCase(), tech);
      }
    }

    // Equivalencias técnicas para cruzar categorías generales del stack con motores específicos
    const relatedTechsMap = new Map([
      ["SQL", new Set(["SQL Server", "PostgreSQL", "MySQL"])]
    ]);

    const projectTechMap = new Map(
      projectCards.map((card) => {
        const techs = (card.dataset.techs || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
        return [card, new Set(techs)];
      })
    );

    let activeTech = null;
    let lastTriggeredTechButton = null;

    const readTechFromUrl = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const rawTech = params.get("tech");
        if (!rawTech) return null;
        return canonicalTechMap.get(rawTech.trim().toLowerCase()) || null;
      } catch {
        return null;
      }
    };

    const syncUrlWithTech = (techName, { replace = false } = {}) => {
      try {
        const url = new URL(window.location.href);
        if (techName) {
          url.searchParams.set("tech", techName);
        } else {
          url.searchParams.delete("tech");
        }
        const nextHref = url.toString();
        if (nextHref === window.location.href) return;

        if (replace) {
          window.history.replaceState(null, "", nextHref);
        } else {
          window.history.pushState(null, "", nextHref);
        }
      } catch {
        // Ignorar en entornos sin soporte para History API sobre esquemas locales
      }
    };

    const projectMatchesTech = (techs, targetTech) => {
      if (!techs || !targetTech) return false;
      if (techs.has(targetTech)) return true;

      const relatedSet = relatedTechsMap.get(targetTech);
      if (!relatedSet) return false;

      for (const related of relatedSet) {
        if (techs.has(related)) return true;
      }
      return false;
    };

    const renderFilterState = () => {
      const hasFilter = Boolean(activeTech);
      const totalProjects = projectCards.length;
      const relatedSet = hasFilter ? relatedTechsMap.get(activeTech) : null;

      for (const button of techButtons) {
        const buttonTech = button.dataset.tech;
        const isSelected = hasFilter && buttonTech === activeTech;
        const isRelated = Boolean(
          hasFilter &&
          !isSelected &&
          relatedSet &&
          buttonTech &&
          relatedSet.has(buttonTech) &&
          button.closest(".project-footer")
        );

        button.setAttribute("aria-pressed", String(isSelected));
        button.classList.toggle("is-related", isRelated);
      }

      for (const clearBtn of clearButtons) {
        clearBtn.hidden = !hasFilter;
      }

      if (!hasFilter) {
        for (const card of projectCards) {
          card.classList.remove("is-highlighted", "is-dimmed");
        }
        if (contextNote) {
          contextNote.hidden = true;
          contextNote.textContent = "";
        }
        if (stackFilterBar) {
          stackFilterBar.hidden = true;
        }
        if (stackFilterSummary) {
          stackFilterSummary.textContent = "";
        }
        return;
      }

      let matchCount = 0;

      for (const card of projectCards) {
        const techs = projectTechMap.get(card);
        const matches = projectMatchesTech(techs, activeTech);

        card.classList.toggle("is-highlighted", matches);
        card.classList.toggle("is-dimmed", !matches);

        if (matches) {
          matchCount += 1;
        }
      }

      if (contextNote) {
        if (matchCount === 0) {
          contextNote.textContent = `Aplico ${activeTech} en formación universitaria y práctica técnica general.`;
          contextNote.hidden = false;
        } else {
          contextNote.hidden = true;
          contextNote.textContent = "";
        }
      }

      if (stackFilterBar && stackFilterSummary) {
        if (matchCount === 0) {
          stackFilterSummary.textContent = `Filtro activo: ${activeTech} (formación universitaria y práctica técnica)`;
        } else {
          stackFilterSummary.textContent = `Filtro activo: ${activeTech} (coincide en ${matchCount} de ${totalProjects} proyectos)`;
        }
        stackFilterBar.hidden = false;
      }

      if (jumpToProjectsBtn) {
        jumpToProjectsBtn.hidden = matchCount === 0;
      }
    };

    const restoreFocusIfHidden = () => {
      const focused = document.activeElement;
      if (!focused || focused === document.body) return;

      const isHiddenControl =
        focused.hidden || Boolean(focused.closest("[hidden]"));

      if (!isHiddenControl) return;

      const fallbackTarget =
        lastTriggeredTechButton ||
        techButtons[0] ||
        null;

      if (fallbackTarget) {
        fallbackTarget.focus();
      }
    };

    const setTechFilter = (techName) => {
      if (activeTech === techName) return;
      activeTech = techName;
      syncUrlWithTech(activeTech);
      renderFilterState();
      if (!activeTech) {
        restoreFocusIfHidden();
      }
    };

    for (const button of techButtons) {
      button.addEventListener("click", () => {
        const tech = button.dataset.tech;
        if (!tech) return;
        lastTriggeredTechButton = button;
        setTechFilter(activeTech === tech ? null : tech);
      });
    }

    for (const clearBtn of clearButtons) {
      clearBtn.addEventListener("click", () => {
        setTechFilter(null);
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !event.defaultPrevented && activeTech) {
        setTechFilter(null);
      }
    });

    if (jumpToProjectsBtn && projectsSection) {
      jumpToProjectsBtn.addEventListener("click", () => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        projectsSection.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start"
        });
      });
    }

    window.addEventListener("popstate", () => {
      activeTech = readTechFromUrl();
      renderFilterState();
      if (!activeTech) {
        restoreFocusIfHidden();
      }
    });

    const initialTech = readTechFromUrl();
    if (initialTech) {
      activeTech = initialTech;
      syncUrlWithTech(initialTech, { replace: true });
      renderFilterState();
    }
  }

  // Cambio entre modo claro y modo oscuro con persistencia local y respeto por preferencia del sistema
  function initThemeSwitcher() {
    const STORAGE_KEY = "builder-id-theme";
    const themeButtons = Array.from(document.querySelectorAll("[data-theme-option]"));
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    const systemDarkQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;

    const readStoredTheme = () => {
      try {
        const value = window.localStorage.getItem(STORAGE_KEY);
        return value === "dark" || value === "light" ? value : null;
      } catch {
        return null;
      }
    };

    const saveStoredTheme = (theme) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignorar si el almacenamiento local está restringido
      }
    };

    const applyTheme = (theme, { persist = false } = {}) => {
      const nextTheme = theme === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = nextTheme;

      if (metaThemeColor) {
        metaThemeColor.setAttribute("content", nextTheme === "dark" ? "#09090B" : "#F4F4F5");
      }

      for (const button of themeButtons) {
        const isSelected = button.dataset.themeOption === nextTheme;
        button.setAttribute("aria-pressed", String(isSelected));
      }

      if (persist) {
        saveStoredTheme(nextTheme);
      }
    };

    const storedTheme = readStoredTheme();
    const initialTheme =
      storedTheme ||
      (document.documentElement.dataset.theme === "dark" ||
      document.documentElement.dataset.theme === "light"
        ? document.documentElement.dataset.theme
        : systemDarkQuery && systemDarkQuery.matches
          ? "dark"
          : "light");

    applyTheme(initialTheme);

    for (const button of themeButtons) {
      button.addEventListener("click", () => {
        const targetTheme = button.dataset.themeOption;
        if (targetTheme !== "light" && targetTheme !== "dark") return;
        applyTheme(targetTheme, { persist: true });
      });
    }

    if (systemDarkQuery && typeof systemDarkQuery.addEventListener === "function") {
      systemDarkQuery.addEventListener("change", (event) => {
        if (!readStoredTheme()) {
          applyTheme(event.matches ? "dark" : "light");
        }
      });
    }

    window.addEventListener("storage", (event) => {
      if (
        event.key === STORAGE_KEY &&
        (event.newValue === "light" || event.newValue === "dark")
      ) {
        applyTheme(event.newValue);
      }
    });
  }

  initThemeSwitcher();
  initAvatarFallback();
  initCopyEmail();
  initPrintAction();
  initTechFilter();
})();
