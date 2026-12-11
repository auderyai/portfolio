const GITHUB_USER = "auderyai";
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
const FORM_ENDPOINT = "https://formspree.io/f/mqpbpapl";

const state = {
  theme: "light",
  projects: {
    status: "idle",
    data: [],
    error: "",
    filter: "전체",
  },
  form: {
    errors: {},
    submitted: false,
  },
};

const root = document.documentElement;
const header = document.querySelector("#site-header");
const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const scrollTopButton = document.querySelector("#scroll-top");
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const revealElements = document.querySelectorAll(".reveal");
const projectGrid = document.querySelector("#project-grid");
const projectStatus = document.querySelector("#project-status");
const projectSummary = document.querySelector("#project-summary");
const filterList = document.querySelector("#filter-list");
const contactForm = document.querySelector("#contact-form");
const formResult = document.querySelector("#form-result");

const escapeHTML = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

const formatDate = (dateString) => new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "short",
  day: "numeric",
}).format(new Date(dateString));

const focusableMenuElements = () => [
  ...navMenu.querySelectorAll('a[href], button:not([disabled])'),
].filter((element) => element && element.getClientRects().length > 0);

const closeMenu = ({ restoreFocus = false } = {}) => {
  navMenu.classList.remove("active");
  menuButton.classList.remove("active");
  header.classList.remove("menu-open");
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "메뉴 열기");

  if (restoreFocus) menuButton.focus();
};

menuButton.addEventListener("click", () => {
  const isActive = menuButton.getAttribute("aria-expanded") === "true";

  if (isActive) {
    closeMenu({ restoreFocus: true });
    return;
  }

  navMenu.classList.add("active");
  menuButton.classList.add("active");
  header.classList.add("menu-open");
  document.body.classList.add("menu-open");
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "메뉴 닫기");
  navMenu.querySelector("a[href]")?.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu({ restoreFocus: true });
    return;
  }

  if (event.key !== "Tab" || menuButton.getAttribute("aria-expanded") !== "true") return;

  const focusable = focusableMenuElements();
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (!first || !last) return;

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 64rem)").matches) closeMenu();
});

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      closeMenu();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const getInitialTheme = () => {
  let savedTheme = null;

  try {
    savedTheme = localStorage.getItem("portfolio-theme");
  } catch {
    savedTheme = null;
  }

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const renderTheme = () => {
  const isDark = state.theme === "dark";
  root.dataset.theme = state.theme;
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", isDark ? "라이트 모드로 전환" : "다크 모드로 전환");
};

const setTheme = (theme) => {
  state.theme = theme;

  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // Private browsing modes may block storage; the current page still updates.
  }

  renderTheme();
};

themeButton.addEventListener("click", () => {
  setTheme(state.theme === "dark" ? "light" : "dark");
});

const handleScroll = () => {
  const scrollY = window.scrollY;
  header.classList.toggle("scrolled", scrollY >= 60);
  scrollTopButton.classList.toggle("visible", scrollY >= 300);
};

window.addEventListener("scroll", handleScroll, { passive: true });
scrollTopButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealElements.forEach((element) => revealObserver.observe(element));

const renderProjectFilters = () => {
  const languages = [...new Set(state.projects.data.map(({ language }) => language).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));
  const filters = ["전체", ...languages];

  filterList.innerHTML = filters.map((language) => `
    <button
      class="filter-button${state.projects.filter === language ? " active" : ""}"
      type="button"
      data-language="${escapeHTML(language)}"
      aria-pressed="${state.projects.filter === language}"
    >${escapeHTML(language)}</button>
  `).join("");

  filterList.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.projects.filter = button.dataset.language;
      renderProjects();
    });
  });
};

const createProjectCards = (projects) => projects.map((repo) => {
  const {
    name,
    description,
    html_url: url,
    language,
    stargazers_count: stars,
    forks_count: forks,
    updated_at: updatedAt,
  } = repo;

  return `
    <article class="project-card">
      <h3><a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a></h3>
      <p>${escapeHTML(description || "프로젝트 설명을 준비하고 있습니다.")}</p>
      <div class="project-meta">
        ${language ? `<span class="language">${escapeHTML(language)}</span>` : ""}
        <span aria-label="별 개수">★ ${stars}</span>
        <span aria-label="포크 개수">⑂ ${forks}</span>
        <span>${formatDate(updatedAt)} 업데이트</span>
      </div>
    </article>
  `;
}).join("");

const renderProjects = () => {
  const { status, data, error, filter } = state.projects;
  projectGrid.innerHTML = "";
  projectStatus.innerHTML = "";

  if (status === "loading") {
    projectSummary.textContent = "GitHub 저장소를 불러오는 중입니다.";
    projectStatus.innerHTML = `
      <div class="state-panel">
        <span class="spinner" aria-hidden="true"></span>
        <p>프로젝트를 불러오는 중...</p>
      </div>
    `;
    return;
  }

  if (status === "error") {
    projectSummary.textContent = "저장소를 불러오지 못했습니다.";
    projectStatus.innerHTML = `
      <div class="state-panel">
        <p>${escapeHTML(error)}</p>
        <button class="retry-button" type="button">다시 시도</button>
      </div>
    `;
    document.querySelector(".retry-button").addEventListener("click", fetchProjects);
    return;
  }

  if (status === "success" && data.length === 0) {
    projectSummary.textContent = "공개 저장소가 없습니다.";
    projectStatus.innerHTML = '<div class="state-panel"><p>표시할 프로젝트가 없습니다.</p></div>';
    return;
  }

  if (status === "success") {
    const filteredProjects = filter === "전체"
      ? data
      : data.filter(({ language }) => language === filter);

    projectSummary.textContent = `${filter} 프로젝트 ${filteredProjects.length}개를 표시합니다.`;
    projectGrid.innerHTML = createProjectCards(filteredProjects);
    renderProjectFilters();

    if (filteredProjects.length === 0) {
      projectStatus.innerHTML = '<div class="state-panel"><p>선택한 언어의 프로젝트가 없습니다.</p></div>';
    }
  }
};

async function fetchProjects() {
  state.projects.status = "loading";
  state.projects.error = "";
  renderProjects();

  try {
    const response = await fetch(API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error("GitHub API 요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요.");
      }
      throw new Error(`프로젝트를 불러올 수 없습니다. (오류 ${response.status})`);
    }

    const repositories = await response.json();
    state.projects.data = repositories
      .filter(({ fork, archived }) => !fork && !archived)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    state.projects.status = "success";
  } catch (error) {
    state.projects.status = "error";
    state.projects.error = error.message || "프로젝트를 불러올 수 없습니다.";
  }

  renderProjects();
}

const validators = {
  name: (value) => value.trim() ? "" : "이름을 입력해 주세요.",
  email: (value) => {
    if (!value.trim()) return "이메일을 입력해 주세요.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "올바른 이메일 형식을 입력해 주세요.";
  },
  message: (value) => value.trim() ? "" : "메시지를 입력해 주세요.",
};

const validateField = (field) => {
  const errorMessage = validators[field.name](field.value);
  state.form.errors[field.name] = errorMessage;
  const wrapper = field.closest(".form-field");
  const errorElement = document.querySelector(`#${field.name}-error`);

  wrapper.classList.toggle("invalid", Boolean(errorMessage));
  field.setAttribute("aria-invalid", String(Boolean(errorMessage)));
  errorElement.textContent = errorMessage;
  return !errorMessage;
};

contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    state.form.submitted = false;
    formResult.textContent = "";
    validateField(field);
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  const submitButton = contactForm.querySelector("button[type='submit']");
  const isValid = fields.map(validateField).every(Boolean);

  state.form.submitted = true;

  if (!isValid) {
    formResult.textContent = "입력 내용을 다시 확인해 주세요.";
    fields.find((field) => state.form.errors[field.name])?.focus();
    return;
  }

  submitButton.disabled = true;
  formResult.textContent = "메시지를 전송하는 중입니다.";

  fetch(FORM_ENDPOINT, {
    method: "POST",
    body: new FormData(contactForm),
    headers: { Accept: "application/json" },
  })
    .then((response) => {
      if (!response.ok) throw new Error("전송에 실패했습니다.");
      formResult.textContent = "문의가 성공적으로 전송되었습니다.";
      contactForm.reset();
      fields.forEach((field) => {
        field.setAttribute("aria-invalid", "false");
        field.closest(".form-field").classList.remove("invalid");
      });
    })
    .catch(() => {
      formResult.textContent = "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.";
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});

const startTyping = () => {
  const target = document.querySelector("#typing-text");
  const phrases = ["스마트팩토리 전문가", "설비보전 엔지니어", "자동제어·로봇 엔지니어", "현장형 기술 컨설턴트"];
  let phraseIndex = 0;
  let characterIndex = 0;
  let isDeleting = false;

  const type = () => {
    const phrase = phrases[phraseIndex];
    characterIndex += isDeleting ? -1 : 1;
    target.textContent = phrase.slice(0, characterIndex);

    let delay = isDeleting ? 45 : 85;
    if (!isDeleting && characterIndex === phrase.length) {
      isDeleting = true;
      delay = 1500;
    } else if (isDeleting && characterIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }

    window.setTimeout(type, delay);
  };

  type();
};

state.theme = getInitialTheme();
renderTheme();
handleScroll();
startTyping();
fetchProjects();
document.querySelector("#current-year").textContent = new Date().getFullYear();
