# 이성영 스마트제조 엔지니어 포트폴리오

해양 플랜트, 스마트 팩토리, 설비보전, 자동제어, 로봇, 설비 데이터와 AI 역량을 소개하는 반응형 포트폴리오 웹사이트입니다.

이 프로젝트는 `rule.md`의 교육 목표에 맞춰 React, Vue, jQuery, Bootstrap, Tailwind CSS 같은 외부 프레임워크 없이 **순수 HTML, CSS, JavaScript**로 제작했습니다. 화면 디자인만 만드는 것이 아니라, 사용자의 동작이 상태를 바꾸고 그 상태가 다시 화면에 반영되는 과정을 코드로 확인할 수 있도록 구성했습니다.

## 1. 프로젝트 주소

| 구분 | 주소 | 현재 상태 |
| --- | --- | --- |
| GitHub 저장소 | <https://github.com/auderyai/portfolio> | 저장소 생성 완료, 소스 업로드 예정 |
| GitHub Pages | <https://auderyai.github.io/portfolio/> | 소스 업로드 및 Pages 설정 후 공개 |
| GitHub 프로필 | <https://github.com/auderyai> | Projects 데이터 출처 |

> GitHub Pages 주소는 저장소에 소스를 올리고 `Settings → Pages`에서 배포 설정을 완료한 뒤 사용할 수 있습니다.

## 2. 이 프로젝트의 목적

이 프로젝트의 핵심은 다음 흐름을 이해하는 것입니다.

```text
사용자 이벤트 → JavaScript 상태 변경 → DOM 업데이트 → 화면 변화
```

예를 들어 사용자가 다크 모드 버튼을 클릭하면 다음 과정이 실행됩니다.

1. `click` 이벤트가 발생합니다.
2. JavaScript가 `state.theme` 값을 `light` 또는 `dark`로 변경합니다.
3. `<html>` 요소의 `data-theme` 속성이 변경됩니다.
4. CSS의 다크 모드 변수가 적용되어 전체 화면 색상이 바뀝니다.
5. 선택한 테마가 `localStorage`에 저장됩니다.
6. 새로고침해도 이전 테마가 다시 적용됩니다.

이 원리는 React에서 상태가 바뀌면 화면이 다시 렌더링되는 원리의 기초입니다.

## 3. 완성된 화면 구성

`index.html`은 다음 순서로 구성되어 있습니다.

| 화면 영역 | HTML 구조 | 역할 |
| --- | --- | --- |
| Header | `<header>`, `<nav>` | 로고, 메뉴, 햄버거 버튼, 테마 버튼 |
| Hero | `<section id="home">` | 인사말, 경력 요약, CTA 버튼, 엔지니어 이미지 |
| About | `<section id="about">` | 자기소개, 학력·전문성, 스마트 팩토리 이미지 |
| Skills | `<section id="skills">` | 기술 역량 카드와 산업 경력 |
| Projects | `<section id="projects">` | GitHub API 저장소 카드와 언어별 필터 |
| Contact | `<section id="contact">` | 연락처와 문의 폼 |
| Footer | `<footer>` | 저작권, GitHub, 이메일 링크 |

Footer는 별도의 제목이 있는 본문 섹션이 아니라 페이지 맨 아래의 시맨틱 영역입니다. `index.html`의 `<footer class="site-footer">`에 저작권과 소셜 링크가 들어 있습니다.

## 4. 사용 기술

| 기술 | 사용 목적 |
| --- | --- |
| HTML5 | 시맨틱 문서 구조, 접근성 속성, 폼 구성 |
| CSS3 | CSS 변수, 모바일 퍼스트 반응형 디자인, Flexbox, Grid, 애니메이션 |
| JavaScript ES6+ | 상태 관리, DOM 조작, 이벤트 처리, 폼 검증 |
| Fetch API | GitHub 공개 저장소 비동기 요청 |
| GitHub REST API | `auderyai` 계정의 공개 저장소 조회 |
| Local Storage | 사용자가 선택한 테마 저장 |
| Intersection Observer | 요소가 화면에 들어올 때 등장 애니메이션 실행 |
| GitHub Pages | 정적 웹사이트 무료 배포 |

외부 UI 라이브러리와 프레임워크는 사용하지 않았습니다.

## 5. 프로젝트 폴더 구조

```text
portfolio/
├── index.html                  # 웹페이지 구조
├── README.md                   # 프로젝트 설명과 사용 매뉴얼
├── rule.md                     # 미션의 전체 요구사항
├── .nojekyll                   # GitHub Pages에서 파일을 그대로 배포하기 위한 파일
├── css/
│   └── style.css               # 색상, 레이아웃, 반응형 디자인
├── js/
│   └── script.js               # 이벤트, 상태, API, 폼 검증
├── images/
│   ├── engineer-offshore.png   # Hero 해양 플랜트 엔지니어 이미지
│   ├── smart-factory.png       # About 스마트 팩토리 이미지
│   └── seong-mark.png          # 이름의 성을 형상화한 로고
└── screenshots/
    ├── desktop.jpg             # 데스크톱 화면
    ├── mobile-01.jpg           # 모바일 화면 1
    ├── mobile-02.jpg           # 모바일 화면 2
    ├── mobile-03.jpg           # 모바일 화면 3
    ├── dark-mode.png           # 다크 모드 화면
    ├── vscode-live-server.png  # VS Code에서 Live Server 실행 증빙
    └── live-server-browser.png # 로컬 서버 브라우저 실행 증빙
```

웹페이지 실행에 반드시 필요한 것은 `index.html`, `css`, `js`, `images`입니다. `README.md`, `rule.md`, `screenshots`는 과제 설명과 제출을 위한 자료입니다.

## 6. rule.md 요구사항 분석과 구현 코드

### 6.1 프로젝트 기본 구성

요구사항은 HTML, CSS, JavaScript와 이미지를 역할별로 분리하는 것입니다.

- HTML: `index.html`
- CSS: `css/style.css`
- JavaScript: `js/script.js`
- 이미지: `images/`

`index.html`의 `<head>`에서 외부 CSS와 JavaScript를 다음과 같이 연결합니다.

```html
<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/script.js" defer></script>
</head>
<body>
  <!-- 페이지 내용 -->
</body>
</html>
```

`defer`는 HTML 분석을 방해하지 않고 JavaScript 파일을 내려받은 뒤, 문서 구조가 준비되면 실행하게 합니다.

폴더별 파일은 다음처럼 참조합니다.

```text
index.html          ← HTML 구조
css/style.css       ← 화면 스타일
js/script.js        ← 메뉴·테마·폼 동작
images/             ← HTML에서 참조하는 이미지
```

### 6.2 시맨틱 HTML 구조

시맨틱 태그는 해당 영역의 의미를 브라우저, 검색엔진, 화면 낭독기에 알려줍니다. 이 프로젝트에서는 다음 기준으로 구조를 나눴습니다.

```html
<header class="site-header" id="site-header">
  <nav class="nav container" aria-label="주요 메뉴">
    <a class="brand" href="#home">SY.ENGINEER</a>
    <button class="menu-toggle" type="button"
      aria-controls="nav-menu" aria-expanded="false">
      메뉴
    </button>
    <div class="nav-menu" id="nav-menu">
      <ul class="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </div>
  </nav>
</header>
<main>
  <section id="home" aria-labelledby="hero-title">
    <h1 id="hero-title">현장을 이해하고 기술을 성과로 연결합니다.</h1>
  </section>
  <section id="about" aria-labelledby="about-title">
    <h2 id="about-title">About</h2>
  </section>
  <section id="skills" aria-labelledby="skills-title">
    <h2 id="skills-title">Skills</h2>
  </section>
  <section id="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Projects</h2>
  </section>
  <section id="contact" aria-labelledby="contact-title">
    <h2 id="contact-title">Contact</h2>
  </section>
</main>
<footer class="site-footer">
  <p>© 이성영. 기술과 현장을 잇습니다.</p>
</footer>
```

- `<header>`: 사이트의 상단 메뉴
- `<nav>`: 섹션 이동 링크
- `<main>`: 페이지의 핵심 내용
- `<section>`: 주제가 다른 본문 영역
- `<article>`: 독립적으로 이해할 수 있는 소개, 카드, 경력 항목
- `<footer>`: 저작권과 외부 연락 링크

네비게이션 링크는 `href="#about"`처럼 섹션의 `id`와 연결됩니다.

```html
<a href="#home">Home</a>
<a href="#about">About</a>
<a href="#skills">Skills</a>
<a href="#projects">Projects</a>
<a href="#contact">Contact</a>
```

Hero는 메뉴에서 `Home`이라는 이름으로 표시됩니다. Footer는 본문 이동 대상이 아니라 페이지의 마무리 영역이므로 `<footer>` 태그로 구현했습니다.

### 6.3 이미지 대체 텍스트

모든 이미지에는 이미지가 보이지 않을 때 내용을 설명하는 `alt`가 있습니다.

```html
<img src="images/seong-mark.png" alt="이성영의 성을 표현한 초서체 상징">
<img src="images/engineer-offshore.png" alt="흰색 안전모를 쓴 엔지니어가 대형 해양 플랜트 앞에서 설계도를 검토하는 일러스트">
<img src="images/smart-factory.png" alt="사람 없이 로봇팔과 무인운반로봇이 연결되어 작동하는 스마트 팩토리 일러스트">
```

### 6.4 문의 폼의 label 연결

`label`의 `for` 값과 입력 요소의 `id` 값을 동일하게 연결했습니다.

```html
<label for="email">이메일</label>
<input id="email" name="email" type="email" required aria-describedby="email-error">
<span class="field-error" id="email-error"></span>
```

사용자가 `이메일` 글자를 클릭해도 입력칸으로 초점이 이동합니다. `aria-describedby`는 해당 입력칸과 오류 메시지를 연결합니다.

### 6.5 CSS 변수와 다크 모드

`css/style.css`의 `:root`에는 공통 색상, 글꼴, 간격, 그림자와 전환 시간이 정의되어 있습니다.

```css
:root {
  --color-bg: #f4f7f8;
  --color-text: #122026;
  --color-primary: #006d77;
  --space-section: clamp(5rem, 10vw, 9rem);
  --transition: 220ms ease;
}
```

다크 모드는 같은 변수의 값만 바꿉니다.

```css
[data-theme="dark"] {
  --color-bg: #08161b;
  --color-text: #edf7f8;
}
```

각 요소의 CSS를 다시 작성하지 않고 변수만 교체하기 때문에 테마를 일관되게 관리할 수 있습니다.

### 6.6 Flexbox와 Grid 선택 기준

Flexbox는 한 방향으로 항목을 정렬할 때 사용하고, Grid는 행과 열로 된 카드 배치를 만들 때 사용했습니다.

네비게이션은 로고와 메뉴를 한 줄로 정렬해야 하므로 Flexbox를 사용합니다.

```css
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```

프로젝트 카드는 화면 너비에 따라 열 개수가 달라져야 하므로 Grid를 사용합니다.

```css
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}
```

- `auto-fit`: 들어갈 수 있는 만큼 자동으로 열을 만듭니다.
- `minmax()`: 카드가 너무 작아지지 않게 최소 크기와 최대 크기를 정합니다.
- `1fr`: 남는 공간을 같은 비율로 나눕니다.

### 6.7 모바일 퍼스트 반응형 디자인

기본 CSS는 작은 모바일 화면을 기준으로 작성했습니다. 화면이 넓어지면 미디어 쿼리로 레이아웃을 확장합니다.

```css
@media (min-width: 48rem) { /* 약 768px: 태블릿 */ }
@media (min-width: 64rem) { /* 약 1024px: 데스크톱 */ }
```

| 화면 너비 | 적용 방식 |
| --- | --- |
| 767px 이하 | 모바일 기본 레이아웃, 햄버거 메뉴 사용 |
| 768px 이상 | 태블릿용 2열 배치 확대 |
| 1024px 이상 | 데스크톱 메뉴와 넓은 다단 배치 |

### 6.8 Hover, transition, 그림자

버튼과 카드에는 마우스를 올렸을 때 위치, 색상, 그림자가 자연스럽게 변하도록 `:hover`, `transition`, `box-shadow`를 적용했습니다.

```css
.project-card {
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition), box-shadow var(--transition);
}

.project-card:hover {
  transform: translateY(-7px);
  box-shadow: var(--shadow-lg);
}
```

### 6.9 DOM 요소 선택

`js/script.js`는 `querySelector`와 `querySelectorAll`로 조작할 HTML 요소를 찾습니다.

```javascript
const header = document.querySelector("#site-header");
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
```

- `querySelector`: 조건에 맞는 첫 번째 요소 1개를 선택합니다.
- `querySelectorAll`: 조건에 맞는 여러 요소를 목록으로 선택합니다.

### 6.10 햄버거 메뉴

모바일에서 메뉴 버튼을 누르면 `active` 클래스를 추가하거나 제거합니다.

```javascript
menuButton.addEventListener("click", () => {
  const isActive = navMenu.classList.toggle("active");
  menuButton.classList.toggle("active", isActive);
  document.body.classList.toggle("menu-open", isActive);
});
```

동작 순서는 다음과 같습니다.

1. 사용자가 햄버거 버튼을 클릭합니다.
2. `click` 이벤트가 실행됩니다.
3. `classList.toggle("active")`가 메뉴 상태를 변경합니다.
4. CSS가 `.nav-menu.active`를 감지해 메뉴를 표시합니다.
5. 다시 클릭하면 클래스가 제거되어 메뉴가 닫힙니다.

### 6.11 부드러운 스크롤

메뉴 링크를 클릭하면 브라우저의 기본 이동을 막고 해당 섹션으로 부드럽게 이동합니다.

```javascript
link.addEventListener("click", (event) => {
  event.preventDefault();
  const target = document.querySelector(link.getAttribute("href"));
  target.scrollIntoView({ behavior: "smooth", block: "start" });
});
```

`event.preventDefault()`는 링크가 즉시 점프하는 기본 동작을 막습니다. `scrollIntoView()`가 부드러운 이동을 담당합니다.

### 6.12 스크롤 위치에 따른 화면 변화

스크롤 이벤트는 현재 세로 위치를 확인해 헤더와 맨 위로 이동 버튼의 클래스를 변경합니다.

```javascript
const handleScroll = () => {
  const scrollY = window.scrollY;
  header.classList.toggle("scrolled", scrollY >= 60);
  scrollTopButton.classList.toggle("visible", scrollY >= 300);
};
```

이 프로젝트에서 사용하는 기준값은 다음과 같습니다.

| 기능 | 기준값 | 화면 변화 |
| --- | ---: | --- |
| 헤더 스타일 변경 | 60px 이상 | `scrolled` 클래스 적용 |
| 스크롤 탑 버튼 표시 | 300px 이상 | `visible` 클래스 적용 |

스크롤 탑 버튼을 클릭하면 아래 코드가 실행됩니다.

```javascript
window.scrollTo({ top: 0, behavior: "smooth" });
```

### 6.13 다크 모드와 localStorage

테마 버튼을 클릭하면 상태를 바꾸고 화면과 저장소를 갱신합니다.

```javascript
const setTheme = (theme) => {
  state.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  renderTheme();
};
```

처음 접속할 때는 다음 순서로 테마를 결정합니다.

1. `localStorage`에 저장된 테마가 있으면 그 값을 사용합니다.
2. 저장된 값이 없으면 운영체제의 `prefers-color-scheme` 설정을 확인합니다.
3. 결정된 테마를 `<html data-theme="...">`에 적용합니다.

따라서 시스템 다크 모드 감지 보너스 과제도 구현되어 있습니다.

### 6.14 스크롤 등장 애니메이션

`.reveal` 요소가 화면에 20% 이상 보이면 `visible` 클래스를 추가합니다.

```javascript
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
```

이 프로젝트의 Intersection Observer 임계값은 **`0.2`**입니다. 한 번 나타난 요소는 `unobserve()`로 관찰을 종료해 불필요한 반복 실행을 줄입니다.

### 6.15 GitHub API 비동기 처리

사용자 이름과 API 주소는 `js/script.js` 맨 위에 정의되어 있습니다.

```javascript
const GITHUB_USER = "auderyai";
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
```

`fetchProjects()`는 `async` 함수이며 `await fetch()`로 응답을 기다립니다.

```javascript
async function fetchProjects() {
  state.projects.status = "loading";
  renderProjects();

  try {
    const response = await fetch(API_URL);
    const repositories = await response.json();
    state.projects.data = repositories;
    state.projects.status = "success";
  } catch (error) {
    state.projects.status = "error";
    state.projects.error = error.message;
  }

  renderProjects();
}
```

실제 소스에서는 fork 저장소와 archived 저장소를 `filter()`로 제외하고 최근 업데이트 순으로 정렬합니다.

```javascript
state.projects.data = repositories
  .filter(({ fork, archived }) => !fork && !archived)
  .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
```

### 6.16 GitHub API 상태별 화면

`state.projects.status` 값에 따라 `renderProjects()`가 서로 다른 화면을 만듭니다.

| 상태 | 상태값 | 화면 표시 |
| --- | --- | --- |
| 최초 | `idle` | 아직 요청하지 않은 상태 |
| 로딩 | `loading` | 스피너와 `프로젝트를 불러오는 중...` |
| 성공 | `success` | 저장소 카드 목록 |
| 빈 데이터 | `success`와 빈 배열 | `표시할 프로젝트가 없습니다.` |
| 실패 | `error` | 오류 문구와 `다시 시도` 버튼 |
| 요청 제한 | HTTP 403 | 요청 한도 안내와 `다시 시도` 버튼 |

403 응답은 다음과 같이 별도로 처리합니다.

```javascript
if (response.status === 403) {
  throw new Error("GitHub API 요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요.");
}
```

`다시 시도` 버튼은 `addEventListener()`로 `fetchProjects`를 다시 실행합니다.

### 6.17 템플릿 리터럴, 구조분해, 배열 메서드

GitHub 저장소 객체는 구조분해 할당으로 필요한 값만 꺼냅니다.

```javascript
const {
  name,
  description,
  html_url: url,
  language,
  stargazers_count: stars,
  forks_count: forks,
  updated_at: updatedAt,
} = repo;
```

`map()`과 템플릿 리터럴은 저장소 배열을 HTML 카드 문자열로 변환합니다.

```javascript
const createProjectCards = (projects) => projects.map((repo) => `
  <article class="project-card">...</article>
`).join("");
```

이 프로젝트에서 배열 메서드는 다음 용도로 사용됩니다.

| 메서드 | 사용 위치 | 목적 |
| --- | --- | --- |
| `map()` | 프로젝트 카드, 필터 버튼, 폼 검사 | 배열의 각 항목을 새 값으로 변환 |
| `filter()` | GitHub 저장소, 언어별 프로젝트 | 조건에 맞는 항목만 선택 |
| `forEach()` | 메뉴 링크, 필터 버튼, 폼 필드, 애니메이션 | 각 요소에 이벤트 또는 동작 적용 |
| `every()` | 폼 제출 검사 | 모든 필드가 유효한지 확인 |
| `find()` | 폼 오류 처리 | 첫 번째 오류 필드를 찾아 초점 이동 |

### 6.18 프로젝트 언어별 필터

GitHub 데이터에서 언어 목록을 만들고, 사용자가 선택한 언어를 상태에 저장합니다.

```javascript
button.addEventListener("click", () => {
  state.projects.filter = button.dataset.language;
  renderProjects();
});
```

`renderProjects()`는 다음과 같이 해당 언어만 다시 선택합니다.

```javascript
const filteredProjects = filter === "전체"
  ? data
  : data.filter(({ language }) => language === filter);
```

이 기능은 `rule.md`의 선택 보너스 과제인 프로젝트 필터링에 해당합니다.

### 6.19 문의 폼 유효성 검사

문의 폼에는 이름, 이메일, 메시지가 있으며 빈 값과 이메일 형식을 검사합니다.

```javascript
const validators = {
  name: (value) => value.trim() ? "" : "이름을 입력해 주세요.",
  email: (value) => {
    if (!value.trim()) return "이메일을 입력해 주세요.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? ""
      : "올바른 이메일 형식을 입력해 주세요.";
  },
  message: (value) => value.trim() ? "" : "메시지를 입력해 주세요.",
};
```

입력할 때마다 `input` 이벤트로 해당 필드를 검사하고, 제출할 때는 `submit` 이벤트로 전체 필드를 검사합니다.

```javascript
field.addEventListener("input", () => validateField(field));

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isValid = fields.map(validateField).every(Boolean);
});
```

오류가 있으면 입력칸 주변에 메시지를 표시하고 첫 오류 입력칸으로 초점을 이동합니다. 모든 값이 올바르면 입력 확인 완료 메시지를 표시하고 폼을 초기화합니다.

현재 폼은 학습 목적의 유효성 검사만 수행하며 실제 이메일을 전송하지 않습니다. Formspree 또는 EmailJS를 이용한 실제 전송은 선택 보너스 과제입니다.

### 6.20 Hero 타이핑 효과

`startTyping()`은 여러 직무 문장을 한 글자씩 추가하고 지우는 방식으로 표시합니다.

```javascript
const phrases = [
  "스마트팩토리 전문가",
  "설비보전 엔지니어",
  "자동제어·로봇 엔지니어",
  "현장형 기술 컨설턴트",
];
```

`textContent`와 `setTimeout()`을 이용해 문장을 순서대로 보여줍니다. 이 기능은 선택 보너스 과제인 타이핑 효과에 해당합니다.

### 6.21 접근성과 사용 편의성

필수 요구사항에 더해 다음 항목도 적용했습니다.

- 본문 바로가기 링크 제공
- 메뉴 버튼에 `aria-expanded`, `aria-controls`, `aria-label` 적용
- 동적으로 바뀌는 영역에 `aria-live="polite"` 적용
- 폼 오류에 `aria-invalid`, `aria-describedby` 적용
- 장식 요소에 `aria-hidden="true"` 적용
- 새 창 링크에 `rel="noopener noreferrer"` 적용
- `prefers-reduced-motion` 사용자의 애니메이션 최소화
- 동적 HTML 생성 전 `escapeHTML()`로 GitHub 데이터의 특수문자 처리

## 7. 상태 관리 구조

모든 주요 상태는 `js/script.js`의 `state` 객체에 모아 관리합니다.

```javascript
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
```

### 이벤트 → 상태 → 렌더링 연결표

| 기능 | 사용자 이벤트 | 상태 변경 | DOM·화면 업데이트 |
| --- | --- | --- | --- |
| 다크 모드 | 테마 버튼 `click` | `state.theme` 변경 | `data-theme`, 아이콘, 안내 문구 변경 |
| GitHub 프로젝트 | 페이지 시작 또는 재시도 `click` | `loading → success/error` | 로딩, 카드, 빈 상태, 오류 화면 중 하나 렌더링 |
| 언어 필터 | 필터 버튼 `click` | `state.projects.filter` 변경 | 선택 언어의 카드만 다시 렌더링 |
| 문의 폼 | 필드 `input` | `state.form.errors` 변경 | 필드 오류 문구 표시 또는 제거 |
| 폼 제출 | 폼 `submit` | `submitted`와 오류 상태 변경 | 실패 안내 또는 성공 안내 표시 |
| 모바일 메뉴 | 메뉴 버튼 `click` | `active` 클래스 상태 변경 | 메뉴 표시 또는 숨김 |
| 스크롤 | 창 `scroll` | 현재 위치 판정 | 헤더와 스크롤 탑 버튼 클래스 변경 |

필수 조건인 3가지 이상의 상태→렌더링 흐름을 충족하며, 실제로는 테마, API, 필터, 폼 등 4가지 이상의 명확한 상태 흐름을 구현했습니다.

## 8. 로컬 컴퓨터에서 실행하는 방법

### 방법 1: VS Code와 Live Server 사용

1. `portfolio.zip`의 압축을 풉니다.
2. VS Code를 실행합니다.
3. 메뉴에서 `File → Open Folder`를 선택합니다.
4. 압축을 푼 `portfolio` 폴더를 선택합니다.
5. VS Code 확장 메뉴에서 `Live Server`를 설치합니다.
6. 왼쪽 파일 목록에서 `index.html`을 마우스 오른쪽 버튼으로 클릭합니다.
7. `Open with Live Server`를 선택합니다.
8. Chrome에서 웹페이지가 열리는지 확인합니다.

### 방법 2: Python 간이 서버 사용

프로젝트 폴더에서 다음 명령을 실행합니다.

```bash
python -m http.server 5500
```

Chrome 주소창에 다음 주소를 입력합니다.

```text
http://localhost:5500
```

`index.html` 파일을 직접 더블클릭해도 기본 화면은 보이지만, API와 브라우저 보안 정책을 정확히 시험하려면 Live Server 또는 간이 서버 사용을 권장합니다.

## 9. GitHub 저장소에 올리는 방법

대상 저장소는 다음과 같습니다.

```text
https://github.com/auderyai/portfolio
```

### 웹브라우저로 업로드

1. 위 저장소 주소에 접속합니다.
2. `uploading an existing file`을 클릭합니다.
3. `portfolio.zip`의 압축을 풉니다.
4. 압축을 푼 폴더 안의 파일과 폴더를 모두 선택합니다.
5. 선택한 항목을 GitHub 업로드 화면으로 끌어다 놓습니다.
6. 업로드 목록에 `index.html`, `css`, `js`, `images`, `README.md`, `rule.md`가 있는지 확인합니다.
7. Commit message에 `Add portfolio website`를 입력합니다.
8. `Commit changes`를 누릅니다.

주의: 바깥쪽 `portfolio` 폴더 자체를 한 단계 더 올리지 마십시오. 저장소 첫 화면에서 `index.html`이 바로 보여야 GitHub Pages가 정상적으로 찾을 수 있습니다.

## 10. GitHub Pages 배포 방법

1. `https://github.com/auderyai/portfolio`에 접속합니다.
2. 상단의 `Settings`를 클릭합니다.
3. 왼쪽 메뉴에서 `Pages`를 클릭합니다.
4. `Build and deployment`의 Source에서 `Deploy from a branch`를 선택합니다.
5. Branch에서 `main`을 선택합니다.
6. 폴더는 `/(root)`를 선택합니다.
7. `Save`를 클릭합니다.
8. 몇 분 기다린 뒤 Pages 화면을 새로고침합니다.
9. `Your site is live at ...` 문구가 나타나는지 확인합니다.
10. 아래 주소를 Chrome에서 엽니다.

```text
https://auderyai.github.io/portfolio/
```

휴대폰이나 태블릿에서도 같은 주소를 Chrome 또는 Safari에 입력하면 됩니다. PC와 같은 Wi-Fi에 연결할 필요는 없으며 인터넷에 연결되어 있으면 외부에서도 접속할 수 있습니다.

## 11. GitHub API 사용 방법과 주의사항

프로젝트 목록은 다음 공개 API에서 가져옵니다.

```text
https://api.github.com/users/auderyai/repos
```

공개 저장소 조회에는 GitHub API 키가 필요하지 않습니다. 개인 액세스 토큰을 `index.html`이나 `js/script.js`에 입력하면 방문자가 토큰을 볼 수 있으므로 절대로 넣지 않습니다.

인증하지 않은 GitHub API 요청은 일반적으로 IP 주소 기준 시간당 60회로 제한됩니다. 짧은 시간에 페이지를 계속 새로고침하지 마십시오. 요청 한도를 초과해 403 오류가 발생하면 웹페이지는 오류 문구와 재시도 버튼을 표시합니다.

## 12. 기능 시험 매뉴얼

GitHub Pages 배포 후 최신 Chrome에서 다음 순서로 시험합니다.

### 12.1 기본 화면

1. 페이지를 처음 엽니다.
2. Hero, About, Skills, Projects, Contact, Footer가 순서대로 보이는지 확인합니다.
3. 이미지 3개가 깨지지 않고 보이는지 확인합니다.
4. Projects에 GitHub 공개 저장소 카드가 표시되는지 확인합니다.

### 12.2 반응형 화면

1. PC Chrome에서 `F12`를 누릅니다.
2. 기기 모양 아이콘을 누릅니다.
3. 휴대폰 크기에서 햄버거 버튼이 보이는지 확인합니다.
4. 태블릿 크기에서 카드 배치가 자연스럽게 바뀌는지 확인합니다.
5. 데스크톱 크기에서 상단 메뉴가 한 줄로 보이는지 확인합니다.

### 12.3 햄버거 메뉴

1. 모바일 크기로 변경합니다.
2. 햄버거 버튼을 누릅니다.
3. 메뉴가 열리는지 확인합니다.
4. 다시 눌러 메뉴가 닫히는지 확인합니다.
5. 메뉴 항목을 누르면 해당 섹션으로 이동하고 메뉴가 닫히는지 확인합니다.

### 12.4 다크 모드

1. 상단의 달 모양 버튼을 누릅니다.
2. 화면이 어두운 테마로 변경되는지 확인합니다.
3. 페이지를 새로고침합니다.
4. 어두운 테마가 유지되는지 확인합니다.
5. 해 모양 버튼을 눌러 밝은 테마로 돌아오는지 확인합니다.

### 12.5 스크롤 기능

1. 페이지를 60px 이상 내립니다.
2. 상단 헤더 배경과 그림자가 변경되는지 확인합니다.
3. 페이지를 300px 이상 내립니다.
4. 오른쪽 아래에 위쪽 화살표 버튼이 나타나는지 확인합니다.
5. 버튼을 눌러 페이지 맨 위로 부드럽게 이동하는지 확인합니다.
6. 각 내용이 화면에 들어올 때 서서히 나타나는지 확인합니다.

### 12.6 문의 폼

1. 아무 값도 입력하지 않고 `메시지 확인`을 누릅니다.
2. 각 입력칸 아래에 필수 입력 오류가 보이는지 확인합니다.
3. 이메일에 `abc`를 입력합니다.
4. 올바른 이메일 형식 안내가 보이는지 확인합니다.
5. 이름, 올바른 이메일, 메시지를 모두 입력합니다.
6. `메시지 확인`을 누릅니다.
7. 입력 확인 완료 메시지가 보이는지 확인합니다.

### 12.7 GitHub API 상태

1. 정상 인터넷 환경에서 프로젝트 카드가 표시되는지 확인합니다.
2. 저장소 이름, 설명, 언어, 별, 포크, 업데이트 날짜가 보이는지 확인합니다.
3. 언어 필터를 눌러 해당 언어의 카드만 표시되는지 확인합니다.
4. 인터넷을 끊고 새로고침해 오류 문구와 재시도 버튼이 보이는지 확인합니다.
5. 인터넷을 다시 연결하고 `다시 시도`를 눌러 카드가 표시되는지 확인합니다.

## 13. 요구사항 충족 점검표

| rule.md 요구사항 | 구현 상태 | 확인 위치 |
| --- | --- | --- |
| HTML, CSS, JS, images 역할 분리 | 완료 | 프로젝트 폴더 구조 |
| 외부 CSS 연결 | 완료 | `index.html`의 `css/style.css` 링크 |
| JavaScript `defer` 연결 | 완료 | `index.html`의 script 태그 |
| 시맨틱 태그 사용 | 완료 | `header`, `nav`, `main`, `section`, `article`, `footer` |
| Hero, About, Skills, Projects, Contact, Footer | 완료 | `index.html`의 각 영역 |
| 네비게이션 앵커 링크 | 완료 | `.nav-links` |
| 이미지 대체 텍스트 | 완료 | 이미지 3개의 `alt` |
| label과 입력 요소 연결 | 완료 | Contact 폼의 `for`와 `id` |
| CSS 변수 | 완료 | `:root` |
| 다크 모드 변수 | 완료 | `[data-theme="dark"]` |
| 네비게이션 Flexbox | 완료 | `.nav` |
| Projects 반응형 Grid | 완료 | `.project-grid`, `auto-fit`, `minmax()` |
| 모바일 퍼스트 | 완료 | 기본 CSS와 min-width 미디어 쿼리 |
| 768px, 1024px 브레이크포인트 | 완료 | `48rem`, `64rem` 미디어 쿼리 |
| 모바일 햄버거 메뉴 | 완료 | `.menu-toggle`, `.nav-menu.active` |
| hover, transition, box-shadow | 완료 | 버튼과 카드 스타일 |
| `const`, `let` 사용 | 완료 | `js/script.js`, `var` 미사용 |
| `addEventListener` 사용 | 완료 | click, submit, scroll, input 이벤트 |
| 인라인 `onclick` 미사용 | 완료 | HTML 이벤트 속성 미사용 |
| 인라인 스타일 미사용 | 완료 | `style="..."` 미사용 |
| DOM 선택과 변경 | 완료 | `querySelector`, `textContent`, `innerHTML`, `classList` |
| 부드러운 스크롤 | 완료 | `scrollIntoView`, `window.scrollTo` |
| 60px 헤더 변경 | 완료 | `handleScroll()` |
| 300px 스크롤 탑 버튼 | 완료 | `handleScroll()` |
| 테마 상태 유지 | 완료 | `localStorage` |
| Intersection Observer | 완료 | `threshold: 0.2` |
| 폼 필수값과 이메일 검사 | 완료 | `validators`, `validateField()` |
| 화살표 함수 | 완료 | JavaScript 전반 |
| 템플릿 리터럴 | 완료 | 프로젝트 카드와 상태 UI |
| 구조분해 할당 | 완료 | GitHub 저장소 객체 처리 |
| `map`, `filter`, `forEach` | 완료 | 프로젝트, 필터, 폼, 애니메이션 처리 |
| `fetch`, `async/await` | 완료 | `fetchProjects()` |
| API 로딩, 성공, 실패, 빈 상태 | 완료 | `renderProjects()` |
| API 403 오류 처리 | 완료 | `fetchProjects()`의 응답 검사 |
| 3가지 이상 상태→렌더링 | 완료 | 테마, API, 필터, 폼 |
| 언어별 프로젝트 필터 | 보너스 완료 | `renderProjectFilters()` |
| Hero 타이핑 효과 | 보너스 완료 | `startTyping()` |
| 시스템 다크 모드 감지 | 보너스 완료 | `matchMedia()` |
| 폼 실제 이메일 전송 | 선택 미구현 | 유효성 검사까지만 구현 |
| GitHub Pages 배포 | 업로드 후 설정 | 저장소 `Settings → Pages` |
| 데스크톱 스크린샷 | 완료 | `screenshots/desktop.jpg` |
| 모바일·다크 모드 스크린샷 | 완료 | `screenshots/mobile-01.jpg` ~ `mobile-03.jpg`, `dark-mode.png` |
| VS Code + Live Server 실행 증빙 | 완료 | VS Code `Port : 5500`, 브라우저 `127.0.0.1:5500/index.html` 확인 |

## 14. 스크린샷

### 데스크톱

![데스크톱 화면](screenshots/desktop.jpg)

### 모바일

아래 3장은 실제 모바일 브라우저에서 확인한 반응형 화면입니다.

| 모바일 화면 1 | 모바일 화면 2 | 모바일 화면 3 |
| --- | --- | --- |
| <img src="screenshots/mobile-01.jpg" width="280" alt="모바일 스마트팩토리 소개 화면"> | <img src="screenshots/mobile-02.jpg" width="280" alt="모바일 엔지니어 소개 화면"> | <img src="screenshots/mobile-03.jpg" width="280" alt="모바일 포트폴리오 첫 화면"> |

### 다크 모드

마지막 제공 화면은 데스크톱 다크 모드가 적용된 상태입니다.

![데스크톱 다크 모드 화면](screenshots/dark-mode.png)

### VS Code + Live Server 실제 실행 검증

2026년 12월 10일 Windows 환경에서 VS Code를 직접 실행해 다음 항목을 확인했습니다.

- VS Code에서 `C:\cdsy\cdsy2_1_1` 폴더와 `index.html`을 열었습니다.
- Live Server를 실행해 VS Code 상태 표시줄의 `Port : 5500`을 확인했습니다.
- Chrome 주소창에서 `127.0.0.1:5500/index.html`을 확인했습니다.
- 로컬 서버가 렌더링한 포트폴리오 화면과 다크 모드 적용 상태를 확인했습니다.

| VS Code · Live Server 실행 | Chrome · 로컬 서버 렌더링 |
| --- | --- |
| <img src="screenshots/vscode-live-server.png" width="560" alt="VS Code 상태 표시줄에 Port 5500이 표시된 Live Server 실행 화면"> | <img src="screenshots/live-server-browser.png" width="560" alt="Chrome 주소창에 127.0.0.1:5500/index.html이 표시된 로컬 실행 화면"> |

## 15. 문제 해결

### 웹페이지에 CSS가 적용되지 않는 경우

- 저장소 첫 화면에 `index.html`이 있는지 확인합니다.
- `css/style.css`가 실제로 존재하는지 확인합니다.
- 폴더 이름의 대소문자가 HTML 경로와 같은지 확인합니다.

### 이미지가 보이지 않는 경우

- `images` 폴더가 업로드되었는지 확인합니다.
- 이미지 파일명이 HTML의 `src`와 정확히 일치하는지 확인합니다.
- GitHub Pages는 대소문자를 구분하므로 철자와 대소문자를 확인합니다.

### Projects가 로딩 상태에서 바뀌지 않는 경우

- 인터넷 연결을 확인합니다.
- `https://api.github.com/users/auderyai/repos`가 브라우저에서 열리는지 확인합니다.
- 짧은 시간에 너무 많이 새로고침했다면 잠시 후 다시 시도합니다.
- 개발자 도구의 Console과 Network에서 오류 상태를 확인합니다.

### GitHub Pages에서 404가 나타나는 경우

- `Settings → Pages`에서 `main`과 `/(root)`가 선택되었는지 확인합니다.
- 저장소 루트에 `index.html`이 있는지 확인합니다.
- Actions 탭에서 Pages 배포 작업이 완료되었는지 확인합니다.
- 설정 직후라면 몇 분 기다린 후 다시 접속합니다.

### 변경 내용이 바로 보이지 않는 경우

- Pages 배포가 끝났는지 Actions 탭에서 확인합니다.
- Chrome에서 `Ctrl + F5`를 눌러 강력 새로고침합니다.
- 휴대폰에서는 브라우저 탭을 닫고 다시 주소를 엽니다.

## 16. 제출 전 최종 확인

제출할 자료는 다음과 같습니다.

1. GitHub 저장소 URL: `https://github.com/auderyai/portfolio`
2. GitHub Pages URL: `https://auderyai.github.io/portfolio/`
3. 데스크톱 스크린샷
4. 모바일 스크린샷
5. 다크 모드 스크린샷

데스크톱·모바일·다크 모드와 VS Code + Live Server 실행 증빙은 모두 추가했습니다. GitHub Pages 공개 배포 여부는 저장소의 `Settings → Pages`와 `Actions`에서 최종 확인합니다.

## 17. 개인정보와 보안

공개 포트폴리오에는 직무 소개에 필요한 이름, 경력, 기술, 이메일과 GitHub 주소만 포함했습니다. 주소, 전화번호, 출생연도, 비밀번호, GitHub 개인 액세스 토큰 등 불필요하거나 민감한 정보는 올리지 않습니다.

GitHub API 키나 개인 액세스 토큰은 HTML 또는 JavaScript에 넣지 않습니다. 브라우저로 실행되는 코드는 방문자가 모두 확인할 수 있기 때문입니다.

## 18. 초보자를 위한 웹 개발 용어 사전

이 장은 이 README와 소스 코드에 등장하는 용어를 처음 배우는 사람도 이해할 수 있도록 설명합니다. 용어의 사전적 의미만 적지 않고 **무엇인지, 왜 필요한지, 이 프로젝트에서는 어디에 사용했는지**를 함께 정리했습니다.

### 18.1 웹과 인터넷 기본 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| 웹(Web) | 인터넷을 통해 문서, 이미지, 프로그램을 서로 연결해 사용하는 서비스입니다. | 제작한 포트폴리오를 인터넷 주소로 공개합니다. |
| 웹사이트(Website) | 하나의 목적과 주소 아래 연결된 웹페이지 전체입니다. | 이 포트폴리오 전체가 하나의 웹사이트입니다. |
| 웹페이지(Web page) | 브라우저에서 한 화면으로 열리는 문서입니다. | `index.html`이 포트폴리오의 메인 웹페이지입니다. |
| 브라우저(Browser) | HTML, CSS, JavaScript를 읽어 화면으로 보여주는 프로그램입니다. | 최신 Chrome을 기준으로 시험합니다. Safari와 모바일 Chrome에서도 볼 수 있습니다. |
| 프론트엔드(Frontend) | 사용자가 직접 보고 누르고 입력하는 웹사이트의 화면과 동작입니다. | HTML, CSS, JavaScript로 만든 포트폴리오 화면 전체입니다. |
| 클라이언트(Client) | 서비스를 요청하는 쪽입니다. 웹에서는 보통 사용자의 브라우저를 뜻합니다. | 브라우저가 GitHub API에 저장소 정보를 요청합니다. |
| 서버(Server) | 요청을 받아 데이터나 파일을 보내주는 컴퓨터 또는 프로그램입니다. | GitHub 서버가 저장소 데이터와 Pages 파일을 전달합니다. |
| 정적 웹사이트(Static website) | 서버에서 복잡한 계산을 하지 않고 준비된 HTML, CSS, JavaScript 파일을 그대로 제공하는 사이트입니다. | 이 포트폴리오는 GitHub Pages에 적합한 정적 웹사이트입니다. |
| URL | 인터넷에 있는 특정 자료의 주소입니다. | `https://auderyai.github.io/portfolio/`가 배포될 웹사이트 URL입니다. |
| 도메인(Domain) | 사람이 기억하기 쉽게 만든 인터넷 주소의 이름 부분입니다. | `github.io`, `github.com` 등이 도메인입니다. |
| 경로(Path) | 사이트 안에서 특정 파일이나 위치를 가리키는 주소 부분입니다. | `css/style.css`, `images/seong-mark.png`가 상대 경로입니다. |
| 루트(Root) | 프로젝트 또는 저장소의 가장 바깥쪽 최상위 위치입니다. | GitHub 저장소 첫 화면에 `index.html`이 있어야 한다는 뜻입니다. |
| localhost | 인터넷의 다른 컴퓨터가 아니라 현재 사용 중인 내 컴퓨터를 가리키는 특별한 주소입니다. | 로컬 시험 주소 `http://localhost:5500`에 사용됩니다. |
| 포트(Port) | 한 컴퓨터에서 실행되는 여러 네트워크 프로그램을 구분하는 번호입니다. | `5500`은 Live Server나 Python 서버에 접속하기 위한 번호입니다. |

### 18.2 화면 구성 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| Header | 웹페이지의 맨 위 영역입니다. 보통 로고와 메뉴가 있습니다. | 로고, 네비게이션, 햄버거 버튼, 테마 버튼이 있습니다. |
| Navigation 또는 Nav | 사용자가 사이트의 다른 영역으로 이동하게 해주는 메뉴입니다. | Home, About, Skills, Projects, Contact 링크입니다. |
| Hero | 페이지를 열었을 때 처음 크게 보이는 대표 소개 영역입니다. | 핵심 문장, 직무 타이핑 효과, CTA 버튼, 엔지니어 이미지가 있습니다. |
| CTA | Call To Action의 약자로, 사용자의 행동을 유도하는 버튼이나 링크입니다. | `프로젝트 보기`, `함께 이야기하기` 버튼입니다. |
| About | 사람, 회사 또는 서비스가 누구인지 설명하는 소개 영역입니다. | 경력 요약과 학문·현장 경험을 설명합니다. |
| Skills | 보유 기술과 역량을 보여주는 영역입니다. | 설비제어, 로봇, 설비 데이터, AI·소프트웨어 역량을 표시합니다. |
| Projects | 제작하거나 운영한 프로젝트를 보여주는 영역입니다. | GitHub API에서 공개 저장소를 불러와 카드로 표시합니다. |
| Contact | 방문자가 연락하거나 문의 내용을 입력하는 영역입니다. | 이메일, GitHub 주소와 문의 폼이 있습니다. |
| Footer | 페이지 맨 아래에서 저작권과 보조 링크를 표시하는 영역입니다. | 저작권, GitHub, Email 링크가 있습니다. |
| 카드(Card) | 관련 정보를 하나의 사각형 상자에 묶어 보여주는 UI 형식입니다. | 기술 카드와 GitHub 프로젝트 카드에 사용했습니다. |
| 툴바(Toolbar) | 특정 작업에 필요한 버튼이나 정보를 한곳에 모은 영역입니다. | Projects에서 요약 문구와 언어 필터 버튼을 표시합니다. |

### 18.3 HTML 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| HTML | 웹페이지의 제목, 문장, 이미지, 버튼과 같은 구조를 만드는 언어입니다. | `index.html`이 화면의 뼈대를 담당합니다. |
| 태그(Tag) | HTML에서 요소의 시작과 끝을 표시하는 기호입니다. | `<section>`과 `</section>`처럼 사용합니다. |
| 요소(Element) | 시작 태그, 내용, 종료 태그를 합친 하나의 HTML 구성 단위입니다. | `<p>소개 문장</p>` 전체가 하나의 요소입니다. |
| 속성(Attribute) | HTML 요소에 이름, 주소, 상태 같은 추가 정보를 붙이는 값입니다. | `id="about"`, `src="images/..."`, `required` 등이 속성입니다. |
| 시맨틱 마크업 | 내용의 의미에 맞는 HTML 태그를 선택해 문서를 구성하는 방법입니다. | 단순한 `div`만 사용하지 않고 `header`, `nav`, `main`, `section`, `article`, `footer`를 사용합니다. |
| `div` | 의미가 정해져 있지 않은 일반적인 묶음 상자입니다. | 레이아웃을 위한 보조 묶음에 사용합니다. |
| `header` | 문서나 영역의 머리말을 나타내는 시맨틱 태그입니다. | 사이트 상단 메뉴를 감쌉니다. |
| `main` | 페이지에서 가장 중요한 본문을 나타내는 태그입니다. | Hero부터 Contact까지 핵심 콘텐츠를 감쌉니다. |
| `section` | 같은 주제를 가진 내용을 하나의 구역으로 묶는 태그입니다. | About, Skills, Projects 등을 분리합니다. |
| `article` | 다른 곳에 따로 놓아도 의미가 통하는 독립적인 콘텐츠를 나타냅니다. | 자기소개 카드, 기술 카드, 프로젝트 카드, 경력 항목에 사용합니다. |
| `footer` | 문서의 맺음말과 저작권, 관련 링크를 나타냅니다. | 페이지 맨 아래 저작권과 연락 링크를 표시합니다. |
| `id` | HTML 문서 안에서 특정 요소 하나를 구별하는 고유 이름입니다. | `id="projects"`는 Projects 섹션을 찾는 이름입니다. 같은 `id`를 중복 사용하면 안 됩니다. |
| `class` | 여러 요소에 공통 스타일이나 동작을 적용하기 위한 그룹 이름입니다. | 여러 요소에 `reveal`, `button`, `project-card` 등을 적용합니다. |
| 앵커 링크(Anchor link) | 같은 페이지의 특정 `id` 위치로 이동하는 링크입니다. | `href="#contact"`를 누르면 Contact로 이동합니다. |
| `alt` | 이미지를 볼 수 없을 때 이미지의 의미를 대신 전달하는 설명입니다. | 모든 로고와 일러스트에 의미 있는 설명을 넣었습니다. |
| 폼(Form) | 사용자가 내용을 입력하고 제출할 수 있는 입력 영역입니다. | 이름, 이메일, 메시지를 검사하는 Contact 폼입니다. |
| `label` | 입력칸이 무엇을 입력하는 곳인지 설명하는 이름표입니다. | `for="email"`을 `id="email"`과 연결합니다. |
| `input` | 짧은 내용을 입력받는 HTML 요소입니다. | 이름과 이메일 입력에 사용합니다. |
| `textarea` | 여러 줄의 긴 내용을 입력받는 요소입니다. | 문의 메시지 입력에 사용합니다. |
| `required` | 반드시 입력해야 한다는 뜻의 HTML 속성입니다. | 이름, 이메일, 메시지 모두 필수로 지정했습니다. |
| `defer` | HTML 구조가 준비된 뒤 JavaScript를 실행하도록 하는 script 속성입니다. | `js/script.js`를 안전한 실행 순서로 연결합니다. |
| 메타 태그(Meta tag) | 화면에 직접 보이지 않지만 브라우저와 검색엔진에 문서 정보를 알려줍니다. | 문자 인코딩, 모바일 화면 너비, 설명, 색상 모드를 지정합니다. |
| Viewport | 브라우저에서 실제 웹페이지가 보이는 화면 영역입니다. | 모바일 기기 너비에 맞춰 반응형 화면이 동작하도록 설정했습니다. |

#### 시맨틱 상세 설명

시맨틱은 영어 **Semantic**을 한글로 표기한 말이며, ‘의미의’, ‘의미론적인’이라는 뜻입니다. 웹 개발에서 시맨틱 HTML은 **화면에서 어떻게 보이는가가 아니라, 그 내용이 어떤 역할을 하는가에 맞춰 HTML 태그를 선택하는 것**을 의미합니다.

예를 들어 페이지 맨 위에 있는 영역을 단순히 `div`로 만들 수도 있습니다.

```html
<div class="header">...</div>
```

하지만 이 코드는 class 이름을 읽어야만 머리말이라는 사실을 알 수 있습니다. 다음과 같이 작성하면 태그 자체가 의미를 전달합니다.

```html
<header>...</header>
```

두 코드는 CSS를 적용하면 화면에서 똑같이 보일 수 있습니다. 차이는 **브라우저, 검색엔진, 화면 낭독기와 개발자가 그 영역의 의미를 이해할 수 있는가**에 있습니다.

##### 시맨틱 마크업이란 무엇인가

마크업은 HTML 태그를 사용해 문서의 구조와 의미를 표시하는 작업입니다. 따라서 시맨틱 마크업은 내용의 의미에 가장 알맞은 태그를 선택해 문서를 구성하는 것을 뜻합니다.

```text
내용 확인
→ 내용의 역할 판단
→ 역할에 맞는 HTML 태그 선택
→ 제목과 계층 구성
→ 필요한 접근성 정보 보완
```

시맨틱 태그를 사용한다고 해서 화면 디자인이 자동으로 완성되는 것은 아닙니다. 구조와 의미는 HTML이 담당하고, 색상·크기·위치와 같은 디자인은 CSS가 담당합니다.

##### 시맨틱 태그와 비시맨틱 태그

| 구분 | 뜻 | 대표 태그 |
| --- | --- | --- |
| 시맨틱 태그 | 태그 이름이 내용의 역할과 의미를 설명합니다. | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer` |
| 비시맨틱 태그 | 태그 자체에는 특별한 내용 역할이 없습니다. | `div`, `span` |

`div`와 `span`이 잘못된 태그라는 뜻은 아닙니다. 적합한 시맨틱 태그가 없거나, 디자인과 배치를 위해 요소를 묶을 때 사용합니다.

- `div`: 여러 요소를 블록 형태로 묶는 일반 컨테이너입니다.
- `span`: 문장 안의 일부 글자처럼 작은 인라인 범위를 묶는 일반 컨테이너입니다.

이 프로젝트에서도 레이아웃을 위한 `container`, `hero-grid`, `footer-inner`에는 `div`를 사용합니다. 반대로 메뉴, 본문 구역, 독립된 카드와 저작권 영역에는 의미에 맞는 시맨틱 태그를 사용합니다.

##### 시맨틱 태그를 사용하는 이유

1. **코드의 가독성이 높아집니다.**
   - 태그 이름만 보아도 상단, 메뉴, 본문, 독립 콘텐츠와 맺음말을 구분할 수 있습니다.
   - 다른 개발자가 class 이름을 모두 분석하지 않아도 문서 구조를 이해할 수 있습니다.

2. **유지보수가 쉬워집니다.**
   - 기능과 내용의 위치가 명확해 수정할 영역을 빠르게 찾을 수 있습니다.
   - 페이지가 커져도 구조가 일관되게 유지됩니다.

3. **웹 접근성이 향상됩니다.**
   - 화면 낭독기는 `nav`, `main`, `footer` 같은 영역을 랜드마크로 인식할 수 있습니다.
   - 사용자는 보조기기로 메뉴나 본문으로 더 쉽게 이동할 수 있습니다.

4. **검색엔진의 문서 이해를 돕습니다.**
   - 검색엔진이 제목, 본문, 독립된 글과 보조 정보를 구분하는 데 도움이 됩니다.
   - 시맨틱 태그만 사용한다고 검색 순위가 자동으로 올라가는 것은 아니지만, 구조를 명확히 전달하는 기반이 됩니다.

5. **브라우저와 도구의 기본 기능을 활용할 수 있습니다.**
   - 폼의 `button`, `label`, `input`처럼 올바른 태그를 사용하면 키보드 조작과 기본 동작이 제공됩니다.
   - 자동 검사 도구가 문서 구조와 접근성을 더 정확히 점검할 수 있습니다.

##### 주요 시맨틱 태그의 정확한 역할

| 태그 | 역할 | 사용 판단 기준 | 이 프로젝트 |
| --- | --- | --- | --- |
| `header` | 페이지 또는 특정 영역의 머리말 | 로고, 제목, 소개, 메뉴처럼 영역을 시작하는 내용인가? | 사이트 로고와 네비게이션을 포함합니다. |
| `nav` | 주요 탐색 링크 묶음 | 사용자가 사이트나 페이지의 주요 위치로 이동하는 링크인가? | Home, About, Skills, Projects, Contact 링크입니다. |
| `main` | 문서의 핵심 본문 | 이 페이지의 고유하고 가장 중요한 내용인가? | Hero부터 Contact까지 감쌉니다. |
| `section` | 같은 주제를 가진 문서 구역 | 하나의 주제와 보통 그 주제를 설명하는 제목이 있는가? | About, Skills, Projects, Contact를 나눕니다. |
| `article` | 독립적으로 배포하거나 재사용해도 의미가 통하는 콘텐츠 | 이 내용을 별도로 떼어도 하나의 정보로 이해되는가? | 기술 카드, 경력 항목, 프로젝트 카드입니다. |
| `aside` | 본문과 간접적으로 관련된 보조 정보 | 없어도 본문 흐름은 유지되는 참고·광고·관련 링크인가? | 현재 프로젝트에서는 필요하지 않아 사용하지 않았습니다. |
| `footer` | 페이지 또는 영역의 맺음말 | 저작권, 작성자, 관련 링크, 보조 정보인가? | 저작권, GitHub와 Email 링크입니다. |
| `figure` | 이미지, 도표, 코드 같은 독립적인 설명 자료 | 본문에서 참조할 수 있는 이미지와 설명 묶음인가? | Hero 엔지니어 이미지와 설명을 묶습니다. |
| `figcaption` | `figure` 자료의 설명 | 이미지나 도표의 제목·설명이 필요한가? | `현장과 데이터를 함께 보는 엔지니어`를 표시합니다. |
| `time` | 날짜 또는 시간을 기계가 이해할 수 있게 표시 | 경력 기간이나 날짜 정보인가? | 경력 연도에 사용합니다. |
| `blockquote` | 다른 문장과 구분되는 인용문 | 강조할 인용이나 신념 문장인가? | 현장과 경영을 연결하는 소개 문장을 표시합니다. |

##### 태그를 선택하는 판단 순서

새로운 영역을 만들 때 다음 순서로 판단할 수 있습니다.

```text
사이트의 주요 이동 링크인가?
├─ 예 → nav
└─ 아니오
   └─ 페이지의 핵심 본문 전체인가?
      ├─ 예 → main
      └─ 아니오
         └─ 같은 주제와 제목을 가진 구역인가?
            ├─ 예 → section
            └─ 아니오
               └─ 따로 떼어도 독립된 콘텐츠인가?
                  ├─ 예 → article
                  └─ 아니오
                     └─ 머리말 또는 맺음말인가?
                        ├─ 머리말 → header
                        ├─ 맺음말 → footer
                        └─ 단순 배치 묶음 → div
```

이 판단 순서는 절대적인 공식은 아니지만, 내용의 목적을 먼저 생각하게 해줍니다.

##### section과 article의 차이

`section`과 `article`은 자주 혼동되는 태그입니다.

| 비교 | `section` | `article` |
| --- | --- | --- |
| 핵심 질문 | 같은 주제의 구역인가? | 따로 떼어도 독립적으로 이해되는가? |
| 일반적인 구성 | 제목과 관련 내용 | 제목, 내용, 작성 정보 등 독립 콘텐츠 |
| 예시 | 소개, 기술, 프로젝트 목록 영역 | 뉴스 글, 블로그 글, 상품 카드, 프로젝트 카드 |
| 이 프로젝트 | 전체 Skills 영역 | Skills 안의 각 기술 카드 |

실제 코드에서는 전체 기술 주제를 `section`으로 만들고, 각 기술 카드는 독립된 역량 설명이므로 `article`로 만들었습니다.

```html
<section class="skills section" id="skills"
         aria-labelledby="skills-title">
  <h2 id="skills-title">현장에서 검증하고 기술로 확장한 역량</h2>

  <div class="skills-grid">
    <article class="skill-card">...</article>
    <article class="skill-card">...</article>
    <article class="skill-card">...</article>
    <article class="skill-card">...</article>
  </div>
</section>
```

##### header와 footer는 한 번만 사용할 수 있는가

`main`은 일반적으로 한 페이지에서 핵심 본문을 나타내므로 하나만 사용합니다. 하지만 `header`와 `footer`는 페이지 전체뿐 아니라 `article`이나 `section` 안에서도 사용할 수 있습니다.

예를 들어 블로그 글 하나가 독립적인 `article`이면 그 글 안에 제목과 작성자를 담은 `header`, 작성일과 관련 링크를 담은 `footer`를 둘 수 있습니다.

```html
<article>
  <header>
    <h2>스마트 팩토리 프로젝트</h2>
    <p>작성자: 이성영</p>
  </header>

  <p>프로젝트 내용...</p>

  <footer>
    <p>최근 수정일: 2026-12-10</p>
  </footer>
</article>
```

##### 제목 태그와 문서 계층

시맨틱 구조는 영역 태그뿐 아니라 `h1`부터 `h6`까지의 제목 계층도 중요합니다.

- `h1`: 페이지 전체의 가장 중요한 제목
- `h2`: 주요 section의 제목
- `h3`: section 안의 하위 카드나 주제 제목
- `h4`: 더 세부적인 하위 제목

이 프로젝트에서는 Hero의 핵심 문장을 `h1`, About·Skills·Projects·Contact의 제목을 `h2`, 기술 카드와 하위 콘텐츠 제목을 `h3` 또는 `h4`로 구성했습니다.

제목 크기를 정하기 위해 `h1`, `h2`를 선택하면 안 됩니다. 제목의 단계는 내용의 계층으로 선택하고, 글자 크기는 CSS로 정합니다.

##### 실제 프로젝트의 시맨틱 구조

```html
<body>
  <header class="site-header">
    <nav aria-label="주요 메뉴">...</nav>
  </header>

  <main id="main-content">
    <section class="hero" id="home">...</section>

    <section class="about" id="about">
      <article class="about-story">...</article>
      <article class="education-card">...</article>
      <article class="factory-feature">...</article>
    </section>

    <section class="skills" id="skills">
      <article class="skill-card">...</article>
    </section>

    <section class="projects" id="projects">
      <!-- JavaScript가 article.project-card를 생성 -->
    </section>

    <section class="contact" id="contact">
      <form>...</form>
    </section>
  </main>

  <footer class="site-footer">...</footer>
</body>
```

Projects 카드는 처음 HTML 파일에 고정되어 있지 않고 GitHub API 결과에 따라 JavaScript가 생성하지만, 생성되는 카드 역시 독립적인 저장소 정보이므로 `article`을 사용합니다.

```javascript
return `
  <article class="project-card">
    <h3>
      <a href="${escapeHTML(url)}">
        ${escapeHTML(name)}
      </a>
    </h3>
    <p>${escapeHTML(description)}</p>
  </article>
`;
```

##### 시맨틱 HTML과 ARIA의 관계

ARIA는 HTML만으로 전달하기 어려운 상태와 설명을 보완합니다. 가능하면 먼저 올바른 시맨틱 HTML 태그를 사용하고, 부족한 정보만 ARIA로 보충해야 합니다.

예를 들어 클릭 동작을 만들 때 `div`에 ARIA를 많이 추가하는 것보다 기본 키보드 동작과 의미가 있는 `button`을 사용하는 편이 좋습니다.

권장하지 않는 방식:

```html
<div role="button" tabindex="0">메뉴 열기</div>
```

권장하는 방식:

```html
<button type="button"
        aria-controls="nav-menu"
        aria-expanded="false">
  메뉴 열기
</button>
```

두 번째 코드는 버튼이라는 의미, 키보드 초점, Enter와 Space 동작을 브라우저가 기본으로 제공합니다. `aria-controls`와 `aria-expanded`는 이 버튼이 어느 메뉴를 제어하고 현재 열려 있는지를 추가로 설명합니다.

##### 흔히 발생하는 잘못된 사용

| 잘못된 사용 | 문제 | 올바른 방향 |
| --- | --- | --- |
| 모든 영역을 `div`로 구성 | 각 영역의 의미를 알기 어렵습니다. | 역할에 맞는 시맨틱 태그를 먼저 검토합니다. |
| 모양이 비슷하다는 이유로 `section` 사용 | `section`은 단순한 디자인 상자가 아닙니다. | 같은 주제와 제목이 있는지 확인합니다. |
| 모든 카드를 무조건 `article`로 사용 | 독립적인 정보가 아닌 배치 상자까지 article이 됩니다. | 따로 떼어도 의미가 통하는지 판단합니다. |
| 링크 이동에 `button` 사용 | 링크와 버튼의 기본 목적이 뒤바뀝니다. | 페이지 이동은 `a`, 기능 실행은 `button`을 사용합니다. |
| 클릭 기능에 `div` 사용 | 키보드 접근과 기본 역할이 없습니다. | 가능한 경우 실제 `button`을 사용합니다. |
| 글자 크기를 위해 제목 단계 선택 | 문서 계층이 잘못됩니다. | 의미에 맞는 제목을 선택하고 CSS로 크기를 조절합니다. |
| `main`을 여러 개 사용 | 페이지의 핵심 본문이 무엇인지 불명확해집니다. | 일반적인 페이지에서는 보이는 main을 하나만 사용합니다. |
| `nav`에 모든 링크를 넣음 | 주요 탐색 영역의 의미가 약해집니다. | 주요 메뉴나 탐색 링크 묶음에만 사용합니다. |

##### 시맨틱 HTML을 한 문장으로 설명하는 예시

> 시맨틱 HTML은 화면 모양이 아니라 콘텐츠의 의미와 역할에 맞는 태그를 선택해 문서를 구성하는 방식입니다. 저는 사이트 상단은 `header`, 주요 이동 링크는 `nav`, 핵심 본문은 `main`, 서로 다른 주제는 `section`, 독립적으로 이해되는 기술·프로젝트 카드는 `article`, 저작권과 보조 링크는 `footer`로 설계했습니다. 이렇게 하면 개발자가 구조를 쉽게 이해하고, 화면 낭독기와 검색엔진도 페이지의 영역과 계층을 더 정확히 파악할 수 있습니다. `div`는 의미가 필요한 영역이 아니라 레이아웃을 보조할 때 사용했습니다.

### 18.4 CSS와 반응형 디자인 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| CSS | HTML 요소의 색상, 크기, 위치와 애니메이션을 정하는 언어입니다. | `css/style.css`가 전체 디자인을 담당합니다. |
| 선택자(Selector) | 어떤 HTML 요소에 스타일을 적용할지 찾는 조건입니다. | `.project-card`, `#site-header`, `[data-theme="dark"]` 등이 선택자입니다. |
| 속성(Property) | CSS로 변경하려는 디자인 항목입니다. | `color`, `display`, `padding`, `box-shadow` 등이 있습니다. |
| 값(Value) | CSS 속성에 실제로 적용하는 설정입니다. | `display: grid`에서 `grid`가 값입니다. |
| CSS 변수 | 자주 쓰는 색상이나 크기에 이름을 붙여 재사용하는 기능입니다. | `--color-primary`를 버튼과 링크 등에 공통으로 사용합니다. |
| `:root` | HTML 문서 전체에서 사용할 공통 CSS 변수를 선언하기 좋은 최상위 선택자입니다. | 기본 테마의 색상, 그림자, 간격을 선언합니다. |
| `data-theme` | 현재 테마 상태를 HTML에 기록하는 사용자 정의 데이터 속성입니다. | 값이 `dark`이면 다크 모드 변수가 적용됩니다. |
| 레이아웃(Layout) | 화면 안에서 요소의 크기와 배치 관계를 정하는 방식입니다. | 메뉴, 카드, 이미지와 문장의 위치를 정합니다. |
| Flexbox | 요소를 주로 한 줄 또는 한 열 방향으로 정렬하는 CSS 배치 방식입니다. | 네비게이션에서 로고는 왼쪽, 메뉴는 오른쪽에 놓습니다. |
| Grid | 요소를 행과 열의 2차원 구조로 배치하는 CSS 방식입니다. | 기술 카드와 프로젝트 카드를 반응형 열로 배치합니다. |
| `auto-fit` | 화면에 들어갈 수 있는 만큼 Grid 열을 자동으로 만드는 기능입니다. | 화면이 넓으면 프로젝트 카드 열이 늘어납니다. |
| `minmax()` | Grid 항목의 최소 크기와 최대 크기를 함께 정하는 함수입니다. | 카드가 너무 좁아지는 것을 방지하면서 남는 공간을 채웁니다. |
| `fr` | Grid에서 남는 공간을 비율로 나누는 단위입니다. | `1fr`은 사용 가능한 공간 한 몫을 뜻합니다. |
| 반응형 웹 | 화면 크기에 따라 배치와 크기가 자동으로 바뀌는 웹사이트입니다. | 휴대폰, 태블릿, 데스크톱에 맞게 메뉴와 카드 배치가 변합니다. |
| 모바일 퍼스트 | 작은 모바일 화면의 CSS를 먼저 작성하고 큰 화면 규칙을 나중에 추가하는 방식입니다. | 기본은 모바일이며 768px과 1024px 이상에서 확장합니다. |
| 브레이크포인트 | 화면 구성이 달라지는 기준 너비입니다. | 768px은 태블릿, 1024px은 데스크톱 기준입니다. |
| 미디어 쿼리 | 화면 너비나 사용자 환경에 따라 다른 CSS를 적용하는 문법입니다. | `@media (min-width: 48rem)`부터 태블릿 레이아웃을 적용합니다. |
| `rem` | 문서의 기본 글자 크기를 기준으로 계산되는 상대 단위입니다. | 화면 확대와 글꼴 설정에 유연한 크기를 만들 때 사용합니다. 일반적으로 기본 설정에서 `1rem`은 16px입니다. |
| `px` | 화면의 작은 점을 기준으로 하는 크기 단위입니다. | 스크롤 기준 60px, 300px 등에 사용합니다. |
| `hover` | 마우스 포인터가 요소 위에 올라간 상태입니다. | 버튼과 카드의 색상, 위치, 그림자가 변합니다. |
| `transition` | 스타일이 즉시 바뀌지 않고 일정 시간 동안 부드럽게 변하도록 합니다. | 버튼과 카드의 hover 변화를 자연스럽게 만듭니다. |
| `box-shadow` | 요소 주변에 그림자를 표시하는 CSS 속성입니다. | 카드를 배경에서 시각적으로 분리합니다. |
| 다크 모드 | 어두운 배경과 밝은 글자를 사용하는 화면 테마입니다. | 테마 버튼과 시스템 설정으로 적용합니다. |
| `prefers-color-scheme` | 운영체제의 밝은 모드·어두운 모드 선호 설정을 확인하는 기능입니다. | 저장된 테마가 없을 때 최초 테마를 정합니다. |
| `prefers-reduced-motion` | 사용자가 움직임 감소를 요청했는지 확인하는 접근성 설정입니다. | 해당 사용자의 스크롤 및 등장 애니메이션을 최소화합니다. |

### 18.5 JavaScript와 DOM 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| JavaScript | 사용자의 클릭과 입력에 반응하고 화면 내용을 바꾸는 프로그래밍 언어입니다. | `js/script.js`가 메뉴, 테마, API, 폼, 애니메이션을 처리합니다. |
| 변수(Variable) | 프로그램에서 사용할 값을 이름을 붙여 저장하는 공간입니다. | `state`, `API_URL`, `scrollY` 등에 값을 저장합니다. |
| `const` | 다른 값으로 다시 대입하지 않을 변수를 선언합니다. | DOM 요소, 함수, 고정 주소 선언에 주로 사용합니다. |
| `let` | 실행 중 값이 바뀌어야 하는 변수를 선언합니다. | 타이핑 효과의 문장 번호와 글자 번호 등에 사용합니다. |
| `var` | 예전 방식의 변수 선언이며 범위가 혼동되기 쉬워 이 프로젝트에서는 사용하지 않습니다. | `rule.md`의 지시에 따라 `const`, `let`만 사용합니다. |
| 함수(Function) | 특정 작업을 하나의 이름으로 묶은 코드입니다. | `fetchProjects()`, `renderProjects()`, `validateField()` 등이 있습니다. |
| 화살표 함수 | `=>` 기호로 작성하는 간결한 함수 문법입니다. | 이벤트 처리와 배열 메서드에 사용합니다. |
| 콜백 함수(Callback) | 다른 함수에 전달되어 특정 시점에 실행되는 함수입니다. | 클릭 이벤트가 발생할 때 실행할 함수를 `addEventListener`에 전달합니다. |
| 객체(Object) | 여러 값을 이름과 함께 하나로 묶는 데이터 구조입니다. | `state`, GitHub 저장소 한 개, 오류 상태 등이 객체입니다. |
| 배열(Array) | 여러 값을 순서대로 모아놓은 데이터 구조입니다. | GitHub 저장소 목록과 타이핑 문장 목록이 배열입니다. |
| 상태(State) | 현재 프로그램이 기억하고 있는 값이나 상황입니다. | 현재 테마, API 처리 상태, 선택 언어, 폼 오류를 의미합니다. |
| 렌더링(Rendering) | 데이터나 상태를 사용자가 볼 수 있는 화면으로 표현하는 과정입니다. | `renderProjects()`가 상태에 맞는 Projects 화면을 만듭니다. |
| DOM | 브라우저가 HTML을 JavaScript로 찾고 변경할 수 있는 객체 구조로 바꾼 것입니다. | JavaScript가 메뉴, 메시지, 카드와 클래스를 변경할 수 있게 합니다. |
| DOM 조작 | JavaScript로 HTML 요소의 내용, 속성 또는 클래스를 변경하는 작업입니다. | 프로젝트 카드 생성, 오류 메시지 표시, 테마 변경 등이 해당합니다. |
| `document` | 현재 열린 HTML 문서 전체를 나타내는 JavaScript 객체입니다. | `document.querySelector()`로 요소를 찾습니다. |
| `querySelector()` | CSS 선택자로 조건에 맞는 첫 번째 요소 하나를 찾습니다. | `#site-header`나 `.menu-toggle`을 선택합니다. |
| `querySelectorAll()` | 조건에 맞는 모든 요소를 목록으로 찾습니다. | 모든 메뉴 링크와 폼 입력칸을 선택합니다. |
| `textContent` | HTML 태그로 해석하지 않고 요소 안의 글자만 안전하게 읽거나 바꿉니다. | 상태 요약, 폼 결과, 현재 연도를 변경합니다. |
| `innerHTML` | 문자열에 포함된 HTML 태그를 실제 요소로 만들어 넣습니다. | 프로젝트 카드, 필터 버튼과 상태 화면을 동적으로 만듭니다. |
| `classList` | 요소가 가진 class를 추가, 제거, 전환하는 기능입니다. | `active`, `visible`, `scrolled`, `invalid`를 관리합니다. |
| `add()` | 지정한 class를 추가합니다. | 화면에 들어온 요소에 `visible`을 추가합니다. |
| `remove()` | 지정한 class를 제거합니다. | 메뉴를 닫을 때 `active`를 제거합니다. |
| `toggle()` | class가 없으면 추가하고 있으면 제거합니다. | 햄버거 메뉴와 스크롤 상태를 전환합니다. |

#### DOM 상세 설명

DOM은 **Document Object Model**의 약자이며 한국어로는 **문서 객체 모델**이라고 합니다.

- Document: 브라우저에 열린 HTML 문서 전체를 뜻합니다.
- Object: HTML의 각 부분을 JavaScript가 다룰 수 있는 객체로 표현한다는 뜻입니다.
- Model: 문서의 구조와 요소 사이의 관계를 일정한 방식으로 표현한 모델이라는 뜻입니다.

HTML 파일은 글자로 작성된 원본 문서입니다. 브라우저는 HTML 글자를 위에서 아래로 읽고 분석한 뒤, 각 태그를 JavaScript로 접근할 수 있는 객체로 변환합니다. 이렇게 만들어진 객체 구조가 DOM입니다.

```text
HTML 파일의 글자
→ 브라우저가 HTML 분석
→ 태그마다 객체 생성
→ 부모·자식 관계로 연결
→ DOM 트리 완성
→ JavaScript가 선택하고 변경
→ 변경 결과가 화면에 표시
```

예를 들어 다음 HTML이 있다고 가정합니다.

```html
<body>
  <main>
    <section id="projects">
      <h2>프로젝트</h2>
      <div id="project-grid"></div>
    </section>
  </main>
</body>
```

브라우저는 대략 다음과 같은 계층 구조로 이해합니다.

```text
document
└── html
    └── body
        └── main
            └── section#projects
                ├── h2
                │   └── "프로젝트"
                └── div#project-grid
```

이 구조를 나무 모양과 비슷하다고 하여 **DOM 트리**라고 합니다.

##### DOM 트리 관계 용어

| 용어 | 뜻 | 위 예시 |
| --- | --- | --- |
| 루트 노드 | 트리의 가장 위에서 전체 구조의 시작이 되는 노드입니다. | `document` |
| 부모 노드 | 다른 노드를 직접 포함하는 상위 노드입니다. | `main`은 `section`의 부모입니다. |
| 자식 노드 | 특정 부모 안에 직접 포함된 하위 노드입니다. | `h2`와 `div`는 `section`의 자식입니다. |
| 형제 노드 | 같은 부모를 가진 같은 단계의 노드입니다. | `h2`와 `div#project-grid`는 형제입니다. |
| 조상 노드 | 부모를 포함해 더 위에 있는 모든 상위 노드입니다. | `body`와 `main`은 `h2`의 조상입니다. |
| 자손 노드 | 자식뿐 아니라 더 아래에 포함된 모든 하위 노드입니다. | `h2`와 글자 노드는 `section`의 자손입니다. |

##### 노드와 요소의 차이

DOM에서 **노드(Node)**는 트리를 구성하는 모든 종류의 객체를 뜻합니다. **요소(Element)**는 노드 중에서 HTML 태그로 만들어진 객체를 뜻합니다.

```html
<p>안녕하세요</p>
```

위 코드에는 다음 노드가 있습니다.

- `<p>`: 요소 노드
- `안녕하세요`: 텍스트 노드

따라서 모든 요소는 노드이지만, 모든 노드가 요소인 것은 아닙니다. JavaScript에서 주로 선택하고 변경하는 대상은 요소 노드입니다.

##### HTML 원본과 DOM의 차이

HTML과 DOM은 서로 관련되어 있지만 완전히 같은 것은 아닙니다.

| HTML | DOM |
| --- | --- |
| 파일에 저장된 글자 기반의 원본 구조입니다. | 브라우저가 HTML을 분석해 메모리에 만든 객체 구조입니다. |
| 편집기에서 작성하고 저장합니다. | 페이지가 열려 있는 동안 JavaScript로 변경할 수 있습니다. |
| 파일을 수정하지 않는 한 원본 내용이 유지됩니다. | 실행 중 요소 추가, 삭제, 내용 변경이 가능합니다. |

JavaScript가 DOM을 변경해도 서버나 컴퓨터에 저장된 `index.html` 파일 자체가 자동으로 수정되는 것은 아닙니다. 현재 브라우저 화면에 만들어진 DOM만 바뀝니다. 페이지를 새로고침하면 브라우저는 HTML 파일을 다시 읽어 DOM을 새로 만듭니다. 다크 모드처럼 새로고침 후에도 유지해야 하는 값은 `localStorage` 같은 별도의 저장 공간이 필요합니다.

##### document 객체

`document`는 현재 브라우저에 열린 HTML 문서 전체를 나타내는 DOM의 시작 객체입니다.

```javascript
const projectGrid = document.querySelector("#project-grid");
```

이 코드는 다음 의미입니다.

1. `document`: 현재 HTML 문서 전체에서 찾습니다.
2. `querySelector(...)`: CSS 선택자와 일치하는 첫 요소를 찾습니다.
3. `#project-grid`: `id="project-grid"`인 요소를 찾는 CSS 선택자입니다.
4. 찾은 DOM 요소 객체를 `projectGrid` 변수에 저장합니다.

요소를 선택하지 못하면 `querySelector()`는 `null`을 반환합니다. 따라서 존재 여부가 불확실한 요소는 변경하기 전에 확인해야 합니다.

```javascript
const target = document.querySelector("#projects");

if (target) {
  target.scrollIntoView({ behavior: "smooth" });
}
```

##### DOM을 선택하는 대표적인 방법

| 메서드 | 반환 대상 | 이 프로젝트의 예시 |
| --- | --- | --- |
| `querySelector()` | 첫 번째 요소 하나 또는 `null` | 메뉴 버튼, 테마 버튼, 프로젝트 영역 |
| `querySelectorAll()` | 일치하는 모든 요소의 NodeList | 모든 메뉴 링크, 모든 폼 입력칸 |
| `closest()` | 현재 요소부터 위쪽으로 올라가며 일치하는 가장 가까운 요소 | 입력칸을 감싼 `.form-field` 찾기 |
| `getAttribute()` | 요소에 기록된 속성값 | 링크의 `href` 값 가져오기 |

현재 프로젝트의 실제 선택 코드는 다음과 같습니다.

```javascript
const header = document.querySelector("#site-header");
const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(
  '.nav-links a[href^="#"]'
);
const contactForm = document.querySelector("#contact-form");
```

##### DOM 내용을 변경하는 방법

DOM 요소를 선택한 후에는 글자, HTML 구조, 속성 또는 class를 변경할 수 있습니다.

| 변경 대상 | 사용하는 기능 | 이 프로젝트의 예시 |
| --- | --- | --- |
| 글자 | `textContent` | 프로젝트 요약, 폼 결과, 테마 아이콘 |
| HTML 구조 | `innerHTML` | 프로젝트 카드, 필터 버튼, 로딩·오류 화면 |
| class | `classList.add/remove/toggle` | 메뉴, 등장 애니메이션, 오류 상태 |
| 일반 속성 | `setAttribute()` | `aria-expanded`, `aria-label`, `aria-invalid` |
| 사용자 정의 데이터 속성 | `dataset` | 테마와 필터 언어 상태 |

글자만 변경하는 실제 코드:

```javascript
projectSummary.textContent =
  "GitHub 저장소를 불러오는 중입니다.";
```

HTML 구조를 생성하는 실제 코드:

```javascript
projectStatus.innerHTML = `
  <div class="state-panel">
    <span class="spinner" aria-hidden="true"></span>
    <p>프로젝트를 불러오는 중...</p>
  </div>
`;
```

class를 변경하는 실제 코드:

```javascript
header.classList.toggle("scrolled", window.scrollY >= 60);
```

속성을 변경하는 실제 코드:

```javascript
menuButton.setAttribute(
  "aria-expanded",
  String(isActive)
);
```

##### textContent와 innerHTML의 차이

`textContent`는 넣은 값을 글자로만 처리합니다. `innerHTML`은 문자열 안의 HTML 태그를 실제 DOM 요소로 해석합니다.

```javascript
element.textContent = "<strong>안내</strong>";
```

화면에는 `<strong>안내</strong>`가 글자 그대로 표시됩니다.

```javascript
element.innerHTML = "<strong>안내</strong>";
```

화면에는 굵은 글씨의 **안내**가 표시되고 `<strong>` 요소가 DOM에 새로 만들어집니다.

외부에서 받은 데이터를 검증하지 않고 `innerHTML`에 넣으면 악성 HTML이나 스크립트가 실행되는 XSS 위험이 생길 수 있습니다. 따라서 단순 글자는 `textContent`를 우선 사용하고, GitHub API 데이터를 HTML 문자열에 넣을 때는 이 프로젝트의 `escapeHTML()` 함수로 특수문자를 안전하게 변환합니다.

```javascript
const escapeHTML = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");
```

##### DOM과 이벤트의 관계

DOM 요소를 선택한 것만으로는 사용자 행동에 반응하지 않습니다. 선택한 요소에 이벤트 리스너를 연결해야 합니다.

```javascript
const themeButton = document.querySelector(".theme-toggle");

themeButton.addEventListener("click", () => {
  setTheme(state.theme === "dark" ? "light" : "dark");
});
```

이 코드의 흐름은 다음과 같습니다.

```text
HTML에서 테마 버튼 작성
→ 브라우저가 버튼 DOM 객체 생성
→ querySelector로 버튼 객체 선택
→ addEventListener로 click 이벤트 연결
→ 사용자가 버튼 클릭
→ 콜백 함수 실행
→ 테마 상태 변경
→ DOM의 data-theme와 아이콘 변경
→ 화면 테마 변경
```

##### defer와 DOM 선택 시점

JavaScript가 HTML 요소보다 먼저 실행되면 아직 DOM에 만들어지지 않은 요소를 찾을 수 없습니다. 이 프로젝트는 script 태그에 `defer`를 사용합니다.

```html
<script src="js/script.js" defer></script>
```

`defer`를 사용하면 브라우저가 HTML을 분석하는 동안 JavaScript 파일을 내려받고, HTML 분석이 끝난 후 JavaScript를 실행합니다. 따라서 `querySelector()`가 페이지 요소를 안전하게 찾을 수 있습니다.

##### 이 프로젝트의 DOM 조작 사례

| 기능 | 선택하는 DOM | 변경하는 내용 | 최종 화면 변화 |
| --- | --- | --- | --- |
| 햄버거 메뉴 | `.menu-toggle`, `#nav-menu` | `active` class와 ARIA 속성 | 메뉴 열기·닫기 |
| 다크 모드 | `.theme-toggle`, `<html>` | `data-theme`, 아이콘 글자 | 전체 색상 테마 변경 |
| 스크롤 헤더 | `#site-header` | `scrolled` class | 헤더 배경과 그림자 변경 |
| 스크롤 탑 | `#scroll-top` | `visible` class | 위쪽 이동 버튼 표시·숨김 |
| 등장 애니메이션 | `.reveal` 요소들 | `visible` class | 요소가 서서히 나타남 |
| 프로젝트 | `#project-grid`, `#project-status` | 카드 HTML과 상태 HTML | 로딩·성공·실패·빈 상태 표시 |
| 언어 필터 | `#filter-list` | 필터 버튼 HTML과 선택 class | 선택 언어의 카드만 표시 |
| 문의 폼 | 입력칸과 오류 요소 | `invalid` class, 오류 글자 | 필드 주변 오류 표시·제거 |
| Footer 연도 | `#current-year` | 현재 연도 글자 | 매년 저작권 연도 자동 변경 |

##### DOM을 한 문장으로 설명하는 예시

> DOM은 브라우저가 HTML 문서를 JavaScript로 접근하고 변경할 수 있도록 부모·자식 관계의 객체 트리로 만든 문서 모델입니다. JavaScript는 `document.querySelector()`로 DOM 요소를 찾고, `addEventListener()`로 사용자 이벤트를 연결한 다음, `textContent`, `innerHTML`, `classList`, `setAttribute()` 등을 사용해 화면을 변경합니다. DOM 변경은 현재 브라우저 화면에 적용되며 원본 HTML 파일을 직접 수정하는 것은 아닙니다.

### 18.6 이벤트 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| 이벤트(Event) | 사용자의 행동이나 브라우저의 상태 변화를 알리는 신호입니다. | 클릭, 입력, 제출, 스크롤이 이벤트입니다. |
| 이벤트 리스너 | 특정 이벤트가 발생하는지 기다렸다가 지정한 함수를 실행하는 기능입니다. | `addEventListener()`로 연결합니다. |
| `click` | 버튼이나 링크를 누를 때 발생하는 이벤트입니다. | 메뉴, 테마, 필터, 재시도, 스크롤 탑 버튼에 사용합니다. |
| `input` | 입력칸의 내용이 바뀔 때마다 발생하는 이벤트입니다. | 이름, 이메일, 메시지를 실시간으로 검사합니다. |
| `submit` | 폼을 제출할 때 발생하는 이벤트입니다. | 전체 입력값 검사와 결과 메시지 표시에 사용합니다. |
| `scroll` | 사용자가 페이지를 위아래로 움직일 때 발생하는 이벤트입니다. | 헤더와 맨 위로 이동 버튼의 표시 상태를 바꿉니다. |
| `event.preventDefault()` | 브라우저가 원래 하려던 기본 동작을 중지합니다. | 앵커의 즉시 이동과 폼의 실제 제출·새로고침을 막습니다. |
| 이벤트 → 상태 → 렌더링 | 사용자의 행동이 상태를 바꾸고 그 결과 화면이 다시 바뀌는 흐름입니다. | 이 미션이 React 학습 전에 이해하려는 핵심 원리입니다. |

### 18.7 ES6+와 배열 메서드 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| ES6+ | 2015년 이후 추가된 현대적인 JavaScript 문법을 통칭합니다. | `const`, `let`, 화살표 함수, 구조분해, 템플릿 리터럴을 사용합니다. |
| 템플릿 리터럴 | 백틱을 사용해 여러 줄 문자열과 변수 값을 편리하게 조합하는 문법입니다. | GitHub 프로젝트 카드 HTML을 동적으로 만듭니다. |
| 구조분해 할당 | 객체나 배열에서 필요한 값만 꺼내 새로운 변수에 저장하는 문법입니다. | 저장소 객체에서 이름, 설명, 언어, 별 개수 등을 꺼냅니다. |
| 스프레드 문법 | `...`으로 배열이나 객체의 내용을 펼치는 문법입니다. | NodeList를 배열로 바꾸거나 언어 목록을 구성합니다. |
| `map()` | 배열의 각 항목을 가공해 같은 개수의 새 배열을 만듭니다. | 저장소 데이터를 카드 HTML로 변환합니다. |
| `filter()` | 조건을 통과한 항목만 모아 새 배열을 만듭니다. | fork·보관 저장소를 제외하고 선택 언어의 프로젝트만 표시합니다. |
| `forEach()` | 배열의 각 항목에 같은 작업을 한 번씩 실행합니다. | 여러 메뉴 링크와 입력칸에 이벤트를 연결합니다. |
| `every()` | 모든 항목이 조건을 만족하는지 확인합니다. | 폼의 모든 입력값이 올바른지 판단합니다. |
| `find()` | 조건에 맞는 첫 번째 항목을 찾습니다. | 첫 번째 오류 입력칸으로 초점을 이동합니다. |
| 정규표현식 | 글자의 형식이 정해진 규칙과 맞는지 검사하는 표현 방법입니다. | 이메일이 `이름@도메인` 형태인지 검사합니다. |

### 18.8 비동기 처리와 API 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| 동기 처리 | 한 작업이 끝날 때까지 기다린 뒤 다음 작업을 실행하는 방식입니다. | 일반적인 위에서 아래로 실행되는 코드 흐름입니다. |
| 비동기 처리 | 시간이 걸리는 작업을 기다리는 동안 화면이나 다른 작업이 멈추지 않게 처리하는 방식입니다. | GitHub 데이터를 받아오는 동안 로딩 화면을 표시합니다. |
| API | 서로 다른 프로그램이 정해진 방법으로 데이터나 기능을 주고받는 창구입니다. | 포트폴리오가 GitHub에서 공개 저장소 정보를 받습니다. |
| REST API | URL과 HTTP 방식으로 자원을 요청하는 널리 쓰이는 API 설계 방식입니다. | GitHub REST API의 사용자 저장소 주소를 사용합니다. |
| 엔드포인트(Endpoint) | API에서 특정 데이터나 기능을 요청하는 정확한 URL입니다. | `https://api.github.com/users/auderyai/repos`입니다. |
| 요청(Request) | 클라이언트가 서버에 데이터나 작업을 요구하는 것입니다. | 브라우저가 GitHub에 저장소 목록을 요청합니다. |
| 응답(Response) | 서버가 요청 결과를 클라이언트에 돌려주는 것입니다. | 상태 코드와 저장소 JSON 데이터가 전달됩니다. |
| `fetch()` | 브라우저에서 서버에 네트워크 요청을 보내는 JavaScript 함수입니다. | GitHub API 주소에 GET 요청을 보냅니다. |
| Promise | 비동기 작업이 나중에 성공하거나 실패할 결과를 나타내는 객체입니다. | `fetch()`가 반환하며 `await`로 결과를 기다립니다. |
| `async` | 함수 안에서 `await`를 사용할 수 있게 만드는 키워드입니다. | `fetchProjects()` 앞에 사용합니다. |
| `await` | Promise 작업이 끝날 때까지 해당 async 함수의 다음 실행을 기다립니다. | GitHub 응답과 JSON 변환 결과를 기다립니다. |
| `try/catch` | 실행 중 오류가 발생할 수 있는 코드를 시도하고, 실패하면 안전하게 처리하는 문법입니다. | API 오류를 잡아 에러 상태와 안내 문구로 바꿉니다. |
| JSON | 프로그램 사이에서 데이터를 주고받기 위한 글자 기반 데이터 형식입니다. | GitHub 저장소 이름, 설명, 언어 등이 JSON으로 전달됩니다. |
| HTTP | 브라우저와 웹 서버가 요청과 응답을 주고받을 때 사용하는 통신 규칙입니다. | GitHub API와 Pages 접속에 HTTPS를 사용합니다. |
| 상태 코드 | HTTP 요청 결과를 숫자로 알려주는 코드입니다. | 200은 성공, 403은 요청 거부, 404는 자료를 찾지 못했다는 뜻입니다. |
| 403 오류 | 서버가 요청을 이해했지만 허용하지 않는 상태입니다. | GitHub API 요청 한도를 초과했을 때 발생할 수 있습니다. |
| 404 오류 | 요청한 페이지나 파일을 서버에서 찾지 못한 상태입니다. | Pages 설정이 잘못됐거나 `index.html` 경로가 틀릴 때 나타날 수 있습니다. |
| 로딩 상태 | 서버 응답을 기다리는 중임을 사용자에게 알려주는 화면 상태입니다. | 스피너와 `프로젝트를 불러오는 중...`을 표시합니다. |
| 빈 상태 | 요청은 성공했지만 표시할 데이터가 없는 상태입니다. | `표시할 프로젝트가 없습니다.`를 표시합니다. |
| 에러 상태 | 요청이나 처리에 실패해 정상 데이터를 표시할 수 없는 상태입니다. | 오류 안내와 `다시 시도` 버튼을 표시합니다. |
| 레이트 리밋 | 서버가 일정 시간 동안 허용하는 요청 횟수의 제한입니다. | 인증하지 않은 GitHub API 요청은 일반적으로 시간당 60회로 제한됩니다. |

### 18.9 브라우저 저장과 화면 관찰 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| localStorage | 브라우저가 사이트별로 작은 문자열 데이터를 저장하는 공간입니다. | `portfolio-theme`이라는 이름으로 선택한 테마를 저장합니다. |
| 새로고침 | 현재 페이지의 파일과 데이터를 브라우저가 다시 불러오는 작업입니다. | 새로고침 후에도 localStorage의 테마가 유지되는지 시험합니다. |
| 캐시(Cache) | 빠른 표시를 위해 브라우저가 이전 파일을 임시 저장해 두는 기능입니다. | 변경이 안 보이면 `Ctrl + F5`로 최신 파일을 다시 받습니다. |
| Intersection Observer | 특정 요소가 화면 안에 들어오거나 나가는 시점을 관찰하는 브라우저 기능입니다. | `.reveal` 요소가 보일 때 등장 애니메이션을 실행합니다. |
| threshold | Intersection Observer가 요소를 보이는 것으로 판단할 비율입니다. | `0.2`는 요소가 약 20% 보일 때 실행한다는 뜻입니다. |
| 스크롤 위치 | 문서 맨 위에서 현재까지 내려온 세로 거리입니다. | 60px에서 헤더가 바뀌고 300px에서 스크롤 탑 버튼이 나타납니다. |

### 18.10 접근성과 보안 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| 웹 접근성 | 장애 여부나 사용 환경과 관계없이 누구나 웹을 이용할 수 있게 만드는 원칙입니다. | 키보드 이동, 대체 텍스트, 상태 안내, 움직임 감소 등을 고려했습니다. |
| ARIA | HTML만으로 부족한 요소의 역할과 상태를 보조기기에 알려주는 속성 모음입니다. | `aria-label`, `aria-live`, `aria-expanded` 등을 사용합니다. |
| `aria-label` | 화면의 글자만으로 목적이 불분명한 요소에 읽을 이름을 제공합니다. | 아이콘 버튼을 `메뉴 열기`, `다크 모드로 전환`으로 설명합니다. |
| `aria-live` | 내용이 동적으로 바뀌면 화면 낭독기가 그 변화를 알려주도록 합니다. | 프로젝트 상태와 폼 결과 메시지에 사용합니다. |
| `aria-expanded` | 접을 수 있는 메뉴가 현재 열렸는지 알려줍니다. | 햄버거 메뉴가 열리면 `true`, 닫히면 `false`가 됩니다. |
| `aria-invalid` | 입력값이 유효한지 보조기기에 알려줍니다. | 폼 오류가 있으면 `true`로 바뀝니다. |
| XSS | 외부 문자열을 HTML로 실행시켜 악성 스크립트를 삽입하는 공격 방식입니다. | GitHub 데이터는 `escapeHTML()`로 특수문자를 변환한 뒤 화면에 넣습니다. |
| 이스케이프(Escape) | 특별한 의미가 있는 문자를 일반 글자로 안전하게 바꾸는 처리입니다. | `<`, `>`, `&`, 따옴표를 HTML 문자 코드로 바꿉니다. |
| API 키 | API 사용자를 식별하거나 권한을 부여하는 비밀 문자열입니다. | 공개 저장소 조회에는 필요하지 않으며 브라우저 코드에 넣지 않습니다. |
| 개인 액세스 토큰 | 비밀번호 대신 GitHub 작업 권한을 부여하는 비밀 인증값입니다. | 공개 웹사이트 소스에 넣으면 노출되므로 절대로 포함하지 않습니다. |
| `noopener noreferrer` | 새 창으로 연 사이트가 원래 창을 조작하거나 불필요한 출처 정보를 받는 위험을 줄이는 링크 속성입니다. | GitHub 외부 링크에 적용했습니다. |

### 18.11 Git과 GitHub 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| Git | 파일의 변경 이력을 기록하고 이전 상태와 비교할 수 있게 하는 버전 관리 도구입니다. | 포트폴리오 소스의 변경 과정을 관리합니다. |
| GitHub | Git 저장소를 인터넷에 보관하고 공유·협업·배포할 수 있는 서비스입니다. | `auderyai/portfolio` 저장소와 Pages를 사용합니다. |
| 저장소(Repository) | 한 프로젝트의 파일과 변경 이력을 보관하는 공간입니다. | `https://github.com/auderyai/portfolio`가 이 프로젝트 저장소입니다. |
| Public 저장소 | 누구나 내용을 볼 수 있는 공개 저장소입니다. | 포트폴리오와 GitHub Pages 배포를 위해 Public으로 생성했습니다. |
| 브랜치(Branch) | 같은 저장소에서 독립적으로 변경 작업을 이어갈 수 있는 작업 줄기입니다. | 공개 배포에 기본 브랜치 `main`을 사용합니다. |
| `main` | GitHub에서 일반적으로 사용하는 기본 브랜치 이름입니다. | Pages가 `main` 브랜치의 파일을 배포합니다. |
| 커밋(Commit) | 특정 시점의 파일 변경 내용을 설명과 함께 기록하는 작업입니다. | `Add portfolio website` 같은 메시지로 업로드 내용을 기록합니다. |
| 업로드(Upload) | 내 컴퓨터의 파일을 인터넷 서비스로 전송하는 작업입니다. | 브라우저에서 프로젝트 파일을 GitHub 저장소에 올립니다. |
| Push | 로컬 Git의 커밋을 원격 저장소로 전송하는 Git 작업입니다. | 명령줄이나 GitHub Desktop을 사용할 때 필요합니다. |
| README | 저장소 첫 화면에서 프로젝트 목적과 사용법을 설명하는 안내 문서입니다. | 현재 읽고 있는 `README.md`입니다. |
| Markdown | `#`, 목록, 표, 코드 블록 같은 간단한 기호로 문서를 꾸미는 문법입니다. | README와 rule 문서의 `.md` 파일에 사용합니다. |
| GitHub Pages | GitHub 저장소의 정적 파일을 외부 웹사이트로 배포하는 기능입니다. | `https://auderyai.github.io/portfolio/` 주소를 만듭니다. |
| 배포(Deployment) | 개발한 프로그램이나 웹사이트를 실제 사용자가 접속할 수 있는 환경에 공개하는 작업입니다. | 저장소의 파일을 GitHub Pages 주소에서 보이게 합니다. |
| Actions | GitHub가 빌드, 검사, 배포 같은 작업을 자동 실행하고 기록하는 기능입니다. | Pages 배포 성공 또는 실패 여부를 확인할 수 있습니다. |
| `.nojekyll` | GitHub Pages가 Jekyll 변환을 하지 않고 파일을 그대로 제공하게 하는 빈 설정 파일입니다. | 프로젝트 루트에 포함되어 있습니다. |

### 18.12 개발 도구 용어

| 용어 | 아주 쉬운 설명 | 이 프로젝트에서의 의미 |
| --- | --- | --- |
| VS Code | 소스 코드를 작성하고 폴더와 파일을 관리하는 코드 편집 프로그램입니다. | 로컬에서 프로젝트를 열고 수정하는 데 사용합니다. |
| 확장 기능(Extension) | VS Code에 새로운 기능을 추가하는 작은 프로그램입니다. | Live Server 확장을 설치해 웹페이지를 실행합니다. |
| Live Server | 저장한 HTML, CSS, JavaScript 변경을 브라우저에 빠르게 반영하는 개발용 서버입니다. | `index.html`을 `localhost` 주소로 실행합니다. |
| 개발자 도구(DevTools) | 브라우저에 포함된 웹페이지 검사·시험 도구입니다. | Chrome에서 `F12`를 눌러 엽니다. |
| Console | JavaScript 메시지와 오류를 확인하는 개발자 도구 화면입니다. | 코드 오류가 있는지 확인합니다. |
| Network | 브라우저가 요청한 파일과 API의 성공·실패를 확인하는 개발자 도구 화면입니다. | GitHub API 응답과 상태 코드를 확인합니다. |
| Device Toolbar | 휴대폰과 태블릿 화면 크기를 모의 시험하는 개발자 도구입니다. | 실제 기기 없이 반응형 레이아웃을 우선 점검합니다. |
| 강력 새로고침 | 캐시된 파일 대신 서버의 최신 파일을 다시 받는 새로고침입니다. | Windows Chrome에서 `Ctrl + F5`를 사용합니다. |

### 18.13 산업·제조·자동화 기술 용어

| 용어 | 아주 쉬운 설명 | 포트폴리오 경력·역량과의 관계 |
| --- | --- | --- |
| 정유 플랜트 | 원유를 휘발유, 경유, 등유과 같은 여러 석유 제품으로 분리하고 정제하는 대규모 산업 설비입니다. | 공정 설비와 제어 시스템을 이해한 현장 경험을 나타냅니다. |
| 석유화학 플랜트 | 석유나 천연가스를 원료로 플라스틱, 합성섬유, 고무, 화학제품의 기초 원료를 생산하는 공장입니다. | 연속 공정과 자동제어 환경의 경험을 나타냅니다. |
| 해양 플랜트 | 바다에서 석유·가스를 탐사, 생산, 처리하거나 해상 에너지를 운영하기 위한 대형 설비입니다. | 조선설비 보전과 해양 플랜트 엔지니어링 경험을 소개합니다. |
| 조선소 | 선박과 해양 구조물을 건조하고 수리하는 대규모 생산 현장입니다. | 다양한 대형 설비의 예방정비와 보전 경험이 연결됩니다. |
| 도시가스 원격감시 | 멀리 떨어진 가스 공급 시설의 압력, 유량, 밸브, 경보 상태를 중앙에서 확인하는 시스템입니다. | 원격 데이터 수집과 안전관리 경험을 나타냅니다. |
| 열병합발전 | 하나의 연료로 전기와 열을 동시에 생산해 에너지 이용 효율을 높이는 발전 방식입니다. | 보일러, 터빈, 발전기와 부대 설비 운영 경험을 나타냅니다. |
| 보일러 | 연료를 태워 물을 증기나 뜨거운 물로 바꾸는 설비입니다. | 열병합발전의 열원과 증기 공급에 사용됩니다. |
| 터빈 | 증기나 가스의 에너지를 회전 운동으로 바꾸는 기계입니다. | 발전기를 회전시켜 전기를 생산하는 핵심 설비입니다. |
| 발전기 | 회전 운동을 전기 에너지로 변환하는 기계입니다. | 열병합발전 설비의 주요 구성요소입니다. |
| 수처리 | 공정이나 보일러에 적합하도록 물속 불순물과 성분을 제거·조절하는 과정입니다. | 발전설비의 부식과 고장을 줄이고 안정적으로 운전하는 데 중요합니다. |
| 송배전 | 생산한 전기를 변전 설비와 전선을 통해 필요한 곳으로 보내고 나누는 과정입니다. | 발전소 전기설비의 운영과 안전관리 영역입니다. |
| 설비보전 | 기계와 전기설비가 고장 없이 성능을 유지하도록 점검, 수리, 개선하는 활동입니다. | 오랜 산업 현장 경험의 핵심 전문 분야입니다. |
| 예방정비 | 고장이 발생하기 전에 정해진 주기나 기준에 따라 점검하고 부품을 교체하는 활동입니다. | 조선설비의 안정적 운영과 돌발 정지를 예방하는 업무입니다. |
| 예지보전 | 센서 데이터와 분석으로 고장이 발생할 가능성을 미리 예측해 정비하는 방식입니다. | IoT, SCADA, DBMS, AI를 연결하려는 스마트제조 역량과 관련됩니다. |
| 스마트 팩토리 | 설비, 센서, 로봇, 데이터와 소프트웨어를 연결해 생산을 자동화하고 지능적으로 개선하는 공장입니다. | 이 포트폴리오가 소개하는 최근 기술 역량의 중심 개념입니다. |
| 디지털 전환 | 기존 업무와 생산 방식을 데이터와 디지털 기술을 이용해 더 효율적으로 바꾸는 과정입니다. | 현장 경험을 로봇, IoT, 데이터, AI와 결합하는 목표입니다. |
| 센서 | 온도, 압력, 위치, 속도 같은 실제 상태를 측정해 전기 신호나 데이터로 바꾸는 장치입니다. | 설비 상태 수집과 자동제어의 출발점입니다. |
| 액추에이터 | 제어 신호를 받아 밸브를 움직이거나 모터를 돌리는 등 실제 동작을 만드는 장치입니다. | 센서 입력에 따라 설비가 움직이는 제어 흐름의 실행 부분입니다. |
| 제어 시퀀스 | 설비가 어떤 조건에서 어떤 순서로 동작할지를 정한 논리입니다. | PLC 프로그램과 자동화 설계의 핵심입니다. |
| PLC | Programmable Logic Controller의 약자로, 산업 현장에서 기계와 생산설비를 실시간으로 제어하는 전용 컴퓨터입니다. | 센서 입력을 판단하고 모터, 밸브, 로봇 등에 출력 명령을 보냅니다. |
| DCS | Distributed Control System의 약자로, 대규모 연속 공정을 여러 제어장치에 분산해 안정적으로 제어하는 시스템입니다. | 정유·석유화학·발전 같은 플랜트 전체의 공정 제어에 적합합니다. |
| SCADA | Supervisory Control And Data Acquisition의 약자로, 여러 설비의 데이터를 모아 중앙에서 감시하고 제어하는 시스템입니다. | 도시가스 원격감시와 설비 상태 시각화에 연결되는 기술입니다. |
| PLC와 DCS의 차이 | PLC는 개별 기계와 빠른 순차 제어에 강하고, DCS는 대규모 연속 공정의 안정적 분산 제어에 강합니다. | 스마트 설비제어와 플랜트 제어 경험을 구분해 설명하는 기준입니다. |
| SCADA와 DCS의 차이 | SCADA는 넓은 지역의 설비를 감시·수집하는 데 강하고, DCS는 한 플랜트 안의 공정을 세밀하게 제어하는 데 강합니다. | 원격감시와 공정제어의 역할 차이를 설명합니다. |
| HMI | Human Machine Interface의 약자로, 작업자가 설비 상태를 보고 명령을 입력하는 화면입니다. | PLC, DCS, SCADA와 사람을 연결하는 조작·감시 화면입니다. |
| DBMS | Database Management System의 약자로, 데이터를 체계적으로 저장, 조회, 수정, 보호하는 소프트웨어입니다. | 설비 이력과 생산 데이터를 축적해 분석과 AI에 활용하는 기반입니다. |
| 데이터베이스 | 관련 데이터를 정해진 구조로 모아 저장한 전자 자료 저장소입니다. | 설비 상태, 고장 이력, 생산량, 품질 데이터를 보관할 수 있습니다. |
| IoT | Internet of Things의 약자로, 센서와 설비를 네트워크에 연결해 데이터를 주고받는 기술입니다. | 설비 상태를 원격 수집하고 모니터링하는 기반입니다. |
| 디지털트윈 | 실제 설비나 공정을 디지털 공간에 유사하게 만들어 상태 확인, 분석, 예측, 모의를 수행하는 기술입니다. | 실제 설비 데이터와 가상 모델을 연결해 개선과 예지보전에 활용합니다. |
| Edge AI | 데이터를 모두 클라우드로 보내지 않고 설비 근처의 컴퓨터나 장치에서 AI 분석을 수행하는 기술입니다. | 빠른 판단, 통신 지연 감소, 현장 데이터 보호에 유리합니다. |
| 클라우드 | 인터넷을 통해 서버, 저장공간, 데이터베이스와 프로그램을 사용하는 방식입니다. | 중앙 데이터 저장과 분석에 활용할 수 있지만 Edge AI와 처리 위치가 다릅니다. |
| 인버터 | 전동기에 공급하는 전기의 주파수와 전압을 바꿔 속도와 토크를 조절하는 장치입니다. | 펌프, 팬, 컨베이어 등의 에너지 절감과 속도 제어에 사용됩니다. |
| 서보모터 | 위치, 속도, 토크를 정밀하게 제어할 수 있는 모터와 제어 시스템입니다. | 로봇과 정밀 자동화 장비의 움직임에 사용됩니다. |
| 전기 제어 | 릴레이, 차단기, 센서, 모터와 제어기를 이용해 설비 동작을 관리하는 기술입니다. | 스마트 설비제어 역량의 기본입니다. |
| 공압 제어 | 압축공기를 이용해 실린더와 밸브를 움직이는 제어 방식입니다. | 자동화 장비의 밀기, 잡기, 상승·하강 동작에 많이 사용됩니다. |
| 산업용 로봇 | 반복 작업을 빠르고 정확하게 수행하도록 생산 현장에 설치하는 자동화 기계입니다. | 운반, 조립, 용접, 도장, 가공 등 제조 공정에 사용됩니다. |
| 협동로봇 | 안전 기능을 이용해 사람과 가까운 공간에서 함께 작업하도록 설계된 로봇입니다. | `로봇(협동) 제어` 역량에 포함됩니다. |
| 로봇 모션 | 로봇이 어느 위치로 어떤 속도와 경로로 움직일지 정하는 동작 제어입니다. | 생산 공정에 맞는 정확하고 안전한 움직임을 구현합니다. |
| 인터페이스 | 서로 다른 장치나 프로그램이 신호와 데이터를 주고받는 연결 규칙입니다. | 로봇, PLC, 센서, 네트워크와 생산설비를 연결합니다. |
| 산업용 네트워크 | PLC, 로봇, 인버터, 센서와 컴퓨터가 현장에서 신뢰성 있게 통신하는 네트워크입니다. | 설비 사이의 상태와 명령 데이터를 교환합니다. |
| Python | 데이터 처리, 자동화, AI 개발 등에 널리 사용하는 프로그래밍 언어입니다. | 제조 데이터 분석과 실용적인 자동화 소프트웨어 구현에 활용합니다. |
| C++ | 빠른 실행 속도와 하드웨어 제어 능력이 필요한 프로그램에 많이 사용하는 언어입니다. | 로봇, 비전, 장비 제어와 고성능 소프트웨어에 활용할 수 있습니다. |
| 머신러닝 | 데이터를 이용해 컴퓨터가 규칙이나 패턴을 학습하고 예측하게 하는 AI 기술입니다. | 설비 이상 감지, 품질 예측, 예지보전 등에 활용할 수 있습니다. |
| 딥러닝 | 인공신경망을 여러 층으로 구성해 이미지, 음성, 복잡한 패턴을 학습하는 머신러닝 방식입니다. | 비전검사와 복잡한 설비 데이터 분석에 활용합니다. |
| 비전검사 | 카메라 영상과 영상처리 또는 AI를 이용해 제품의 크기, 형태, 색상과 결함을 검사하는 기술입니다. | 제조 현장의 자동 품질검사에 활용합니다. |
| 품질검사 | 생산된 제품이 정해진 규격과 품질 기준을 만족하는지 확인하는 활동입니다. | AI·소프트웨어 역량이 해결하려는 대표적인 제조 과제입니다. |

## 19. 과제 학습 목표별 종합 해설

이 장은 과제에서 요구한 여섯 가지 학습 목표를 실제 면접, 발표 또는 과제 설명 상황에서 직접 말할 수 있도록 정리한 종합 해설입니다. 앞 장에 흩어져 있는 개별 기능을 단순히 반복하지 않고, **용어의 뜻, 기술을 선택한 이유, 실제 코드, 실행 순서와 설명 예시**를 하나의 흐름으로 연결합니다.

### 19.1 시맨틱 태그를 사용하는 이유와 구조 설계 기준

#### 핵심 용어

| 용어 | 구체적인 뜻 |
| --- | --- |
| HTML | 웹페이지의 제목, 문장, 이미지, 링크, 폼 등의 구조와 의미를 표현하는 마크업 언어입니다. |
| 태그 | HTML에서 요소의 종류와 범위를 표시하는 문법입니다. 예를 들어 `<header>`는 머리말의 시작이고 `</header>`는 끝입니다. |
| 시맨틱 | `semantic`, 즉 ‘의미가 있는’이라는 뜻입니다. 태그 이름만 보아도 내용의 역할을 알 수 있다는 의미입니다. |
| 시맨틱 태그 | `header`, `nav`, `main`, `section`, `article`, `footer`처럼 내용의 역할을 명확하게 설명하는 HTML 태그입니다. |
| 문서 구조 | 어떤 내용이 상단 메뉴이고, 핵심 본문이며, 서로 다른 주제의 구역이고, 페이지의 맺음말인지 나눈 전체 구성입니다. |
| 접근성 | 시각, 청각, 운동 능력이나 사용 환경과 관계없이 가능한 많은 사용자가 웹사이트를 이용할 수 있게 만드는 원칙입니다. |
| 화면 낭독기 | 화면의 글자와 요소 역할을 음성으로 읽어주는 보조 프로그램입니다. 시맨틱 태그를 이용해 페이지 구조를 이해합니다. |
| SEO | Search Engine Optimization의 약자로, 검색엔진이 웹페이지의 구조와 내용을 이해하도록 개선하는 작업입니다. |

#### 시맨틱 태그를 사용하는 이유

`div`는 내용을 묶을 수 있지만 그 묶음이 메뉴인지, 본문인지, 독립된 글인지 알 수 없습니다. 반면 시맨틱 태그는 태그 자체가 역할을 설명합니다.

시맨틱 태그를 사용하면 다음 장점이 있습니다.

1. 개발자가 코드를 읽을 때 구조를 빠르게 파악할 수 있습니다.
2. 화면 낭독기가 메뉴, 본문, 구역과 맺음말을 구별할 수 있습니다.
3. 검색엔진이 페이지의 중요한 내용과 구조를 더 잘 이해할 수 있습니다.
4. CSS와 JavaScript에서 역할별 요소를 찾고 관리하기 쉬워집니다.
5. 이후 내용을 추가하거나 수정할 때 구조가 무너지지 않습니다.

#### 이 프로젝트의 구조 설계 기준

이 프로젝트는 **화면의 모양이 아니라 내용의 역할과 독립성**을 기준으로 구조를 나눴습니다.

| 판단 기준 | 선택한 태그 | 이 프로젝트의 적용 |
| --- | --- | --- |
| 사이트 전체의 상단 안내인가? | `header` | 로고와 전체 메뉴를 감쌉니다. |
| 주요 이동 메뉴인가? | `nav` | Home, About, Skills, Projects, Contact 링크를 감쌉니다. |
| 페이지에서 한 번만 존재하는 핵심 본문인가? | `main` | Hero부터 Contact까지 감쌉니다. |
| 다른 제목과 주제를 가진 본문 구역인가? | `section` | Hero, About, Skills, Projects, Contact로 나눕니다. |
| 따로 떼어도 하나의 독립된 정보인가? | `article` | 기술 카드, 경력 항목, 프로젝트 카드를 표현합니다. |
| 페이지 전체의 저작권과 보조 링크인가? | `footer` | 저작권, GitHub와 Email 링크를 표시합니다. |
| 의미 없이 배치만 보조하는 묶음인가? | `div` | `container`, `hero-grid` 같은 레이아웃 묶음에만 사용합니다. |

#### 실제 HTML 코드

```html
<header class="site-header" id="site-header">
  <nav class="nav container" aria-label="주요 메뉴">
    <!-- 로고, 메뉴, 테마 버튼 -->
  </nav>
</header>

<main id="main-content">
  <section class="hero" id="home">...</section>
  <section class="about section" id="about">...</section>
  <section class="skills section" id="skills">...</section>
  <section class="projects section" id="projects">...</section>
  <section class="contact section" id="contact">...</section>
</main>

<footer class="site-footer">
  <!-- 저작권과 소셜 링크 -->
</footer>
```

Skills 내부에서 각각의 기술 카드는 하나의 독립적인 정보이므로 `article`을 사용했습니다.

```html
<article class="skill-card reveal">
  <span class="skill-number">01</span>
  <h3>스마트 설비제어</h3>
  <p>센서와 액추에이터의 신호 흐름부터 전체 제어 시퀀스까지 설계합니다.</p>
  <ul>
    <li>PLC 프로그래밍</li>
    <li>인버터·서보모터</li>
    <li>전기·공압 제어</li>
  </ul>
</article>
```

#### 직접 설명하는 예시

> 저는 화면을 단순히 사각형으로 나누는 기준이 아니라, 내용의 역할과 독립성을 기준으로 HTML 구조를 설계했습니다. 사이트 상단은 `header`, 이동 메뉴는 `nav`, 핵심 내용은 `main`, 서로 다른 주제는 `section`, 독립적으로 이해할 수 있는 카드는 `article`, 저작권과 보조 링크는 `footer`로 구성했습니다. 시맨틱 태그를 사용하면 개발자가 구조를 쉽게 이해하고, 화면 낭독기와 검색엔진도 각 영역의 의미를 파악할 수 있습니다. `div`는 의미가 필요한 곳이 아니라 배치를 위한 보조 묶음에만 사용했습니다.

### 19.2 Flexbox와 Grid의 차이 및 선택 기준

#### 핵심 용어

| 용어 | 구체적인 뜻 |
| --- | --- |
| 레이아웃 | 화면에서 요소의 크기, 위치, 간격과 정렬 관계를 정하는 방법입니다. |
| 축(Axis) | 요소를 배치하는 방향입니다. 가로는 주로 행, 세로는 열 방향입니다. |
| 1차원 배치 | 한 번에 한 방향, 즉 한 행 또는 한 열을 중심으로 정렬하는 방식입니다. |
| 2차원 배치 | 행과 열을 동시에 고려해 요소를 배치하는 방식입니다. |
| Flexbox | 요소를 한 방향으로 정렬하고 남는 공간과 간격을 조절하는 CSS 레이아웃 방식입니다. |
| Grid | 행과 열을 기준으로 여러 요소를 격자 형태로 배치하는 CSS 레이아웃 방식입니다. |
| `auto-fit` | 현재 너비에 들어갈 수 있는 만큼 Grid 열을 자동으로 만들고 남는 열을 정리합니다. |
| `minmax()` | Grid 열 또는 행의 최소 크기와 최대 크기를 함께 지정합니다. |
| `fr` | Grid에서 남는 공간을 비율로 나누는 단위입니다. `1fr`은 남는 공간 한 몫을 뜻합니다. |

#### 차이 비교

| 비교 항목 | Flexbox | Grid |
| --- | --- | --- |
| 기본 관점 | 한 방향 중심 | 행과 열 중심 |
| 적합한 상황 | 메뉴, 버튼 그룹, 아이콘과 글자 정렬 | 카드 목록, 갤러리, 대시보드 |
| 크기 기준 | 내용의 크기와 한 축의 정렬 | 전체 격자와 열·행의 크기 |
| 이 프로젝트 | 네비게이션, 버튼 묶음, Footer 링크 | 기술 카드, 프로젝트 카드, 여러 열 배치 |

Flexbox와 Grid 중 어느 것이 항상 더 좋은 것은 아닙니다. **한 줄 또는 한 열의 정렬이 핵심이면 Flexbox, 여러 항목의 행과 열 관계가 핵심이면 Grid**를 선택합니다.

#### 네비게이션에서 Flexbox를 선택한 코드

```css
.nav {
  min-height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```

코드의 의미는 다음과 같습니다.

- `display: flex`: 자식 요소를 Flexbox 방식으로 배치합니다.
- `align-items: center`: 세로 방향 중앙에 맞춥니다.
- `justify-content: space-between`: 첫 요소는 왼쪽, 마지막 요소는 오른쪽으로 보내고 사이 공간을 확보합니다.
- 결과적으로 로고는 왼쪽, 메뉴는 오른쪽에 배치됩니다.

#### 프로젝트 카드에서 Grid를 선택한 코드

```css
.project-grid {
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, 18rem), 1fr)
  );
  gap: 1rem;
}
```

코드 실행 원리는 다음과 같습니다.

1. `display: grid`가 자식 프로젝트 카드를 격자로 배치합니다.
2. `auto-fit`이 현재 화면에 들어갈 수 있는 카드 열 개수를 자동으로 결정합니다.
3. `minmax()`가 카드 너비의 최소·최대 범위를 결정합니다.
4. `min(100%, 18rem)`은 좁은 모바일에서도 카드가 화면보다 넓어지지 않게 합니다.
5. `1fr`은 화면이 넓을 때 카드가 남는 공간을 균등하게 채우게 합니다.
6. `gap: 1rem`은 카드 사이에 일정한 간격을 둡니다.

#### 직접 설명하는 예시

> Flexbox는 한 방향의 정렬에 적합하고 Grid는 행과 열을 함께 관리하는 카드 배치에 적합합니다. 이 프로젝트의 네비게이션은 로고와 메뉴를 한 줄에서 양쪽으로 정렬해야 하므로 Flexbox를 사용했습니다. Projects는 화면 너비에 따라 카드 열 개수가 자동으로 바뀌어야 하므로 Grid의 `auto-fit`과 `minmax()`를 사용했습니다. 모바일에서는 한 열, 화면이 넓어지면 여러 열이 되도록 구성했습니다.

### 19.3 querySelector와 addEventListener의 연결 흐름

#### 핵심 용어

| 용어 | 구체적인 뜻 |
| --- | --- |
| DOM | 브라우저가 HTML 문서를 JavaScript로 접근할 수 있는 객체 트리로 표현한 것입니다. |
| DOM 요소 | DOM 안에 만들어진 제목, 버튼, 링크, 폼 같은 개별 객체입니다. |
| CSS 선택자 | 요소를 태그, class, id, 속성 등의 조건으로 찾는 표현입니다. |
| `querySelector()` | CSS 선택자와 일치하는 첫 번째 DOM 요소 하나를 반환합니다. |
| `querySelectorAll()` | CSS 선택자와 일치하는 모든 DOM 요소를 NodeList로 반환합니다. |
| 이벤트 | 클릭, 입력, 제출, 스크롤과 같이 브라우저에서 발생하는 사건입니다. |
| 이벤트 리스너 | 지정한 이벤트가 발생하는지 기다렸다가 함수를 실행하는 기능입니다. |
| 콜백 함수 | 이벤트가 발생한 뒤 실행하도록 다른 함수에 전달하는 함수입니다. |

#### 기본 연결 단계

DOM과 이벤트의 기본 흐름은 다음과 같습니다.

```text
HTML 요소 작성
→ querySelector로 요소 선택
→ addEventListener로 이벤트 연결
→ 사용자가 행동
→ 콜백 함수 실행
→ class, 속성 또는 내용 변경
→ 화면 변화
```

#### 햄버거 메뉴 실제 코드

먼저 HTML에 버튼과 메뉴가 있습니다.

```html
<button class="menu-toggle" type="button" aria-controls="nav-menu">
  <span></span><span></span><span></span>
</button>

<div class="nav-menu" id="nav-menu">...</div>
```

JavaScript에서 두 요소를 선택합니다.

```javascript
const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");
```

선택한 버튼에 `click` 이벤트를 연결합니다.

```javascript
menuButton.addEventListener("click", () => {
  const isActive = navMenu.classList.toggle("active");
  menuButton.classList.toggle("active", isActive);
  document.body.classList.toggle("menu-open", isActive);
  menuButton.setAttribute("aria-expanded", String(isActive));
  menuButton.setAttribute(
    "aria-label",
    isActive ? "메뉴 닫기" : "메뉴 열기"
  );
});
```

코드는 다음 순서로 실행됩니다.

1. `querySelector()`가 HTML에서 메뉴 버튼과 메뉴 영역을 찾습니다.
2. 찾은 버튼 객체를 `menuButton` 변수에 저장합니다.
3. `addEventListener("click", ...)`이 버튼 클릭을 기다립니다.
4. 사용자가 버튼을 누르면 화살표 함수가 실행됩니다.
5. `classList.toggle("active")`가 메뉴의 `active` 클래스를 전환합니다.
6. `isActive`에는 메뉴가 열린 상태인지 나타내는 `true` 또는 `false`가 저장됩니다.
7. 버튼 모양, 본문 스크롤 상태와 접근성 속성도 같은 상태에 맞게 변경됩니다.
8. CSS의 `.nav-menu.active` 규칙이 적용되거나 해제되어 화면에서 메뉴가 열리고 닫힙니다.

#### 여러 요소를 선택하는 코드

```javascript
const navLinks = document.querySelectorAll(
  '.nav-links a[href^="#"]'
);

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.querySelector(
      link.getAttribute("href")
    );

    if (target) {
      closeMenu();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
```

`querySelectorAll()`은 여러 링크를 찾기 때문에 `forEach()`로 각 링크에 동일한 클릭 이벤트를 연결합니다. 이 방식은 HTML에 `onclick`을 반복해서 적지 않고 JavaScript 한곳에서 동작을 관리할 수 있게 합니다.

#### 직접 설명하는 예시

> HTML 요소에 동작을 연결하려면 먼저 `querySelector`나 `querySelectorAll`로 DOM 요소를 찾습니다. 선택한 요소에 `addEventListener`를 사용해 클릭이나 입력 같은 이벤트를 연결합니다. 사용자가 실제로 행동하면 등록한 콜백 함수가 실행되고, 그 함수가 `classList`, `textContent`, `innerHTML` 또는 속성을 변경해 화면을 바꿉니다. 예를 들어 햄버거 버튼을 선택한 뒤 click 이벤트를 연결하고, 클릭할 때 메뉴의 `active` 클래스를 전환해 열고 닫습니다.

### 19.4 화살표 함수, 구조분해 할당, map과 filter

#### 왜 ES6+ 문법이 필요한가

ES6+ 문법은 같은 의미의 코드를 더 짧고 명확하게 작성하고, 데이터가 어떻게 변환되는지 쉽게 읽게 해줍니다. 단순히 글자 수를 줄이는 것이 아니라 **반복 작업을 줄이고 데이터 처리 의도를 코드에 드러내는 것**이 목적입니다.

#### 화살표 함수

화살표 함수는 `=>`를 사용한 함수 작성 방식입니다.

일반 함수:

```javascript
function double(number) {
  return number * 2;
}
```

화살표 함수:

```javascript
const double = (number) => number * 2;
```

이 프로젝트에서는 짧은 이벤트 콜백, 배열 변환과 검증 함수에 사용했습니다.

```javascript
const formatDate = (dateString) =>
  new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(dateString));
```

화살표 함수는 짧은 처리에 적합하지만, 이름이 있는 주요 비동기 기능은 읽기 쉽게 `async function fetchProjects()` 형태로 작성했습니다.

#### 구조분해 할당

구조분해 할당은 객체나 배열에 들어 있는 값 중 필요한 값만 이름을 붙여 꺼내는 문법입니다.

구조분해를 사용하지 않는 경우:

```javascript
const name = repo.name;
const description = repo.description;
const url = repo.html_url;
const stars = repo.stargazers_count;
```

실제 프로젝트의 구조분해 코드:

```javascript
const {
  name,
  description,
  html_url: url,
  language,
  stargazers_count: stars,
  forks_count: forks,
  updated_at: updatedAt,
} = repo;
```

왼쪽은 GitHub API의 원래 속성 이름이고 오른쪽은 이 프로젝트에서 사용할 변수 이름입니다.

- `html_url: url`: `html_url` 값을 `url`이라는 변수로 사용합니다.
- `stargazers_count: stars`: 긴 API 속성명을 `stars`로 줄입니다.
- `updated_at: updatedAt`: snake_case 값을 JavaScript에서 흔히 쓰는 camelCase 이름으로 바꿉니다.

#### map

`map()`은 원래 배열의 각 항목을 다른 형태로 변환하여 새 배열을 만듭니다. 원래 배열의 항목 수와 새 배열의 항목 수는 같습니다.

이 프로젝트에서는 GitHub 저장소 객체 배열을 프로젝트 카드 HTML 문자열 배열로 변환합니다.

```javascript
const createProjectCards = (projects) =>
  projects.map((repo) => {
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
        <h3>
          <a href="${escapeHTML(url)}">
            ${escapeHTML(name)}
          </a>
        </h3>
        <p>${escapeHTML(description || "프로젝트 설명을 준비하고 있습니다.")}</p>
        <div class="project-meta">
          <span>★ ${stars}</span>
          <span>⑂ ${forks}</span>
          <span>${formatDate(updatedAt)} 업데이트</span>
        </div>
      </article>
    `;
  }).join("");
```

`map()` 결과는 문자열 배열이므로 마지막의 `.join("")`으로 하나의 HTML 문자열로 합칩니다.

#### filter

`filter()`는 조건이 `true`인 항목만 남겨 새로운 배열을 만듭니다. 원래 배열은 변경하지 않습니다.

fork 또는 archived 저장소를 제외하는 코드:

```javascript
state.projects.data = repositories
  .filter(({ fork, archived }) => !fork && !archived)
  .sort((a, b) =>
    new Date(b.updated_at) - new Date(a.updated_at)
  );
```

선택한 언어의 프로젝트만 표시하는 코드:

```javascript
const filteredProjects = filter === "전체"
  ? data
  : data.filter(({ language }) => language === filter);
```

#### map과 filter의 선택 기준

| 질문 | 선택할 메서드 |
| --- | --- |
| 모든 항목을 다른 모양으로 바꿀 것인가? | `map()` |
| 조건에 맞는 일부 항목만 남길 것인가? | `filter()` |
| 각 항목에 같은 작업만 실행할 것인가? | `forEach()` |

#### 직접 설명하는 예시

> 화살표 함수는 이벤트 콜백과 배열 처리처럼 짧은 함수를 간결하게 표현하기 위해 사용했습니다. 구조분해 할당은 GitHub 객체에서 이름, 설명, URL, 언어처럼 필요한 값만 꺼내고 긴 API 속성명을 읽기 쉬운 변수로 바꾸기 위해 사용했습니다. `map()`은 저장소 객체 배열 전체를 프로젝트 카드 HTML로 변환하고, `filter()`는 fork와 archived 저장소를 제외하거나 선택한 언어의 프로젝트만 남기는 데 사용했습니다.

### 19.5 fetch와 async/await를 이용한 비동기 처리

#### 핵심 용어

| 용어 | 구체적인 뜻 |
| --- | --- |
| 비동기 | 네트워크 요청처럼 시간이 걸리는 작업을 기다리는 동안 브라우저 전체를 멈추지 않는 처리 방식입니다. |
| API | 서로 다른 프로그램이 정해진 형식으로 데이터나 기능을 요청하고 받는 통로입니다. |
| 엔드포인트 | API에서 특정 데이터를 요청하는 정확한 URL입니다. |
| `fetch()` | 브라우저에서 서버에 HTTP 요청을 보내고 Promise를 반환하는 함수입니다. |
| Promise | 비동기 작업이 나중에 성공하거나 실패할 결과를 표현하는 객체입니다. |
| `async` | 함수 안에서 `await`를 사용할 수 있게 하며 해당 함수가 Promise를 반환하게 합니다. |
| `await` | Promise가 완료될 때까지 현재 async 함수의 다음 코드 실행을 기다립니다. 브라우저 전체를 멈추지는 않습니다. |
| `try/catch` | 오류 가능성이 있는 코드를 시도하고 실패했을 때 별도의 오류 처리 코드를 실행하는 문법입니다. |
| JSON | 서버와 브라우저 사이에서 구조화된 데이터를 주고받는 문자 형식입니다. |
| HTTP 상태 코드 | 서버가 요청 결과를 숫자로 알려주는 값입니다. 200은 성공, 403은 거부, 404는 찾을 수 없음을 뜻합니다. |

#### GitHub API 주소

```javascript
const GITHUB_USER = "auderyai";
const API_URL =
  `https://api.github.com/users/${GITHUB_USER}/repos` +
  `?sort=updated&per_page=100`;
```

- `sort=updated`: 최근 업데이트 기준 정렬을 요청합니다.
- `per_page=100`: 한 번에 최대 100개의 저장소를 요청합니다.
- 공개 저장소 조회이므로 브라우저 코드에 API 키를 넣지 않습니다.

#### 요청 전에 로딩 상태로 변경

```javascript
async function fetchProjects() {
  state.projects.status = "loading";
  state.projects.error = "";
  renderProjects();
```

API 응답을 기다리는 동안 빈 화면을 보여주면 사용자는 고장인지 처리 중인지 알 수 없습니다. 따라서 요청 직전에 상태를 `loading`으로 바꾸고 즉시 `renderProjects()`를 실행합니다.

#### fetch와 await로 데이터 받기

```javascript
try {
  const response = await fetch(API_URL, {
    headers: {
      Accept: "application/vnd.github+json",
    },
  });

  if (!response.ok) {
    if (response.status === 403) {
      throw new Error(
        "GitHub API 요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요."
      );
    }

    throw new Error(
      `프로젝트를 불러올 수 없습니다. (오류 ${response.status})`
    );
  }

  const repositories = await response.json();
```

실행 순서는 다음과 같습니다.

1. `fetch(API_URL)`이 GitHub 서버에 요청합니다.
2. `await`가 HTTP 응답이 도착할 때까지 `fetchProjects()`의 다음 실행을 기다립니다.
3. `response.ok`가 HTTP 요청 성공 여부를 확인합니다.
4. 403이면 API 요청 한도 안내 오류를 만듭니다.
5. 다른 실패 상태면 상태 코드를 포함한 오류를 만듭니다.
6. 성공하면 `response.json()`으로 JSON 응답 본문을 JavaScript 배열로 변환합니다.

#### 성공 상태 처리

```javascript
state.projects.data = repositories
  .filter(({ fork, archived }) => !fork && !archived)
  .sort((a, b) =>
    new Date(b.updated_at) - new Date(a.updated_at)
  );

state.projects.status = "success";
```

데이터를 정리한 뒤 `success` 상태로 바꿉니다. 데이터 배열이 비어 있는지는 렌더링 단계에서 별도로 판단합니다.

#### 실패 상태 처리

```javascript
} catch (error) {
  state.projects.status = "error";
  state.projects.error =
    error.message || "프로젝트를 불러올 수 없습니다.";
}

renderProjects();
```

네트워크 단절, HTTP 오류, JSON 변환 오류가 발생하면 `catch`가 실행됩니다. 오류 상태와 메시지를 저장한 뒤 마지막 `renderProjects()`가 화면을 갱신합니다.

#### 상태별 UI 렌더링

로딩 상태:

```javascript
if (status === "loading") {
  projectSummary.textContent =
    "GitHub 저장소를 불러오는 중입니다.";

  projectStatus.innerHTML = `
    <div class="state-panel">
      <span class="spinner" aria-hidden="true"></span>
      <p>프로젝트를 불러오는 중...</p>
    </div>
  `;
  return;
}
```

오류 상태:

```javascript
if (status === "error") {
  projectSummary.textContent =
    "저장소를 불러오지 못했습니다.";

  projectStatus.innerHTML = `
    <div class="state-panel">
      <p>${escapeHTML(error)}</p>
      <button class="retry-button" type="button">
        다시 시도
      </button>
    </div>
  `;

  document
    .querySelector(".retry-button")
    .addEventListener("click", fetchProjects);
  return;
}
```

빈 데이터 상태:

```javascript
if (status === "success" && data.length === 0) {
  projectSummary.textContent = "공개 저장소가 없습니다.";
  projectStatus.innerHTML = `
    <div class="state-panel">
      <p>표시할 프로젝트가 없습니다.</p>
    </div>
  `;
  return;
}
```

성공 상태:

```javascript
if (status === "success") {
  const filteredProjects = filter === "전체"
    ? data
    : data.filter(({ language }) => language === filter);

  projectGrid.innerHTML =
    createProjectCards(filteredProjects);
}
```

#### 직접 설명하는 예시

> `fetch()`는 GitHub API에 네트워크 요청을 보내며 Promise를 반환합니다. `fetchProjects()`를 async 함수로 만들고 `await`를 사용해 응답과 JSON 변환 결과를 기다렸습니다. 요청을 시작하기 전에는 상태를 loading으로 바꿔 스피너를 표시하고, 성공하면 데이터를 저장한 뒤 success 상태에서 카드 목록을 렌더링합니다. 데이터가 없으면 빈 상태 메시지를 표시하고, 오류가 발생하면 catch에서 error 상태와 오류 메시지를 저장해 재시도 버튼을 표시합니다. 이 과정에서도 브라우저 전체가 멈추지 않기 때문에 비동기 처리라고 합니다.

### 19.6 이벤트 → 상태 변경 → DOM 업데이트와 React의 기초

#### 핵심 용어

| 용어 | 구체적인 뜻 |
| --- | --- |
| 이벤트 | 사용자의 클릭·입력·제출 또는 브라우저의 스크롤처럼 프로그램에 변화가 필요하다고 알리는 사건입니다. |
| 상태 | 현재 화면을 결정하는 데이터입니다. 현재 테마, API 처리 단계, 선택한 언어, 입력 오류 등이 상태입니다. |
| DOM 업데이트 | 상태가 바뀐 결과를 사용자가 볼 수 있도록 HTML 요소의 내용, class, 속성 또는 구조를 변경하는 작업입니다. |
| 렌더링 | 상태나 데이터를 실제 화면 요소로 표현하는 과정입니다. |
| 단일 진실 공급원 | 화면에 필요한 상태를 여러 곳에 중복하지 않고 한곳에서 관리하는 원칙입니다. 이 프로젝트에서는 `state` 객체가 그 역할을 합니다. |
| React 상태 | React 컴포넌트가 기억하는 값이며 상태가 변경되면 React가 관련 화면을 다시 렌더링합니다. |

#### 공통 상태 객체

```javascript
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
```

이 객체는 화면에 영향을 주는 값을 기능별로 묶습니다.

- `state.theme`: 현재 밝은 테마인지 어두운 테마인지 저장합니다.
- `state.projects.status`: API가 대기, 로딩, 성공, 오류 중 어느 단계인지 저장합니다.
- `state.projects.data`: GitHub에서 받은 프로젝트 배열입니다.
- `state.projects.filter`: 사용자가 선택한 언어입니다.
- `state.form.errors`: 각 입력 필드의 오류 메시지를 저장합니다.
- `state.form.submitted`: 폼 제출이 시도되었는지 저장합니다.

#### 예시 1: 다크 모드

이벤트 연결:

```javascript
themeButton.addEventListener("click", () => {
  setTheme(state.theme === "dark" ? "light" : "dark");
});
```

상태 변경:

```javascript
const setTheme = (theme) => {
  state.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  renderTheme();
};
```

DOM 업데이트:

```javascript
const renderTheme = () => {
  const isDark = state.theme === "dark";
  root.dataset.theme = state.theme;
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeButton.setAttribute(
    "aria-label",
    isDark ? "라이트 모드로 전환" : "다크 모드로 전환"
  );
};
```

전체 흐름:

```text
테마 버튼 클릭
→ state.theme 변경
→ localStorage 저장
→ renderTheme() 호출
→ data-theme, 아이콘, 설명 변경
→ CSS 변수가 바뀌어 전체 화면 테마 변경
```

#### 예시 2: GitHub API

```text
페이지 시작 또는 다시 시도 클릭
→ state.projects.status = "loading"
→ 로딩 스피너 렌더링
→ fetch로 GitHub API 요청
→ 성공 시 data와 success 저장
→ 실패 시 error와 메시지 저장
→ renderProjects() 호출
→ 카드, 빈 상태 또는 오류 화면 표시
```

#### 예시 3: 문의 폼

입력 이벤트:

```javascript
field.addEventListener("input", () => {
  state.form.submitted = false;
  formResult.textContent = "";
  validateField(field);
});
```

상태와 DOM 업데이트:

```javascript
const validateField = (field) => {
  const errorMessage = validators[field.name](field.value);
  state.form.errors[field.name] = errorMessage;

  const wrapper = field.closest(".form-field");
  const errorElement = document.querySelector(
    `#${field.name}-error`
  );

  wrapper.classList.toggle(
    "invalid",
    Boolean(errorMessage)
  );
  field.setAttribute(
    "aria-invalid",
    String(Boolean(errorMessage))
  );
  errorElement.textContent = errorMessage;

  return !errorMessage;
};
```

전체 흐름:

```text
사용자가 입력
→ input 이벤트 발생
→ validators가 입력값 검사
→ state.form.errors 변경
→ invalid class와 오류 문구 변경
→ 입력칸 근처에 오류 표시 또는 제거
```

#### 예시 4: 프로젝트 필터

```javascript
button.addEventListener("click", () => {
  state.projects.filter = button.dataset.language;
  renderProjects();
});
```

전체 흐름:

```text
언어 필터 버튼 클릭
→ state.projects.filter 변경
→ renderProjects() 호출
→ filter()로 해당 언어 프로젝트 선택
→ projectGrid.innerHTML 변경
→ 화면에 선택한 언어의 카드만 표시
```

#### 순수 JavaScript와 React의 대응 관계

| 이 프로젝트의 순수 JavaScript | React에서 대응되는 개념 |
| --- | --- |
| `state` 객체 | 컴포넌트 state |
| `addEventListener("click", ...)` | `onClick={...}` |
| `state.theme = theme` | 상태 설정 함수 호출 |
| `renderTheme()`, `renderProjects()` | 상태 변경에 따른 컴포넌트 재렌더링 |
| `innerHTML`, `textContent` | JSX가 만든 화면 |
| `classList.toggle()` | 상태에 따른 조건부 className |
| `fetchProjects()` | 컴포넌트의 비동기 데이터 요청 로직 |

순수 JavaScript에서는 상태를 변경한 다음 직접 렌더링 함수를 호출하고 DOM을 수정합니다. React에서는 상태 설정 함수를 호출하면 React가 상태 변화를 감지하고 필요한 화면을 자동으로 다시 렌더링합니다. 차이는 자동화 수준이지만, **이벤트가 상태를 바꾸고 상태가 화면을 결정한다는 원리는 같습니다.**

#### 직접 설명하는 예시

> 하나의 기능은 이벤트, 상태 변경, DOM 업데이트의 순서로 구성했습니다. 예를 들어 다크 모드 버튼을 클릭하면 click 이벤트가 발생하고 `state.theme`이 변경됩니다. 그다음 `renderTheme()`이 HTML의 `data-theme` 속성과 아이콘을 변경해 전체 화면의 CSS 테마를 바꿉니다. GitHub API도 요청 전에 loading 상태로 바꾸고, 성공 또는 실패 결과를 상태에 저장한 뒤 `renderProjects()`가 화면을 결정합니다. 순수 JavaScript에서는 렌더링 함수를 직접 호출하지만, React에서는 상태를 변경하면 관련 컴포넌트가 자동으로 다시 렌더링됩니다. 따라서 이 프로젝트의 구조는 React 상태-렌더링 흐름의 기초가 됩니다.

### 19.7 여섯 가지 목표 최종 답변 요약

| 학습 목표 | 이 프로젝트에서의 답변 핵심 |
| --- | --- |
| 시맨틱 HTML | 내용의 역할과 독립성을 기준으로 `header`, `nav`, `main`, `section`, `article`, `footer`를 선택했습니다. |
| Flexbox와 Grid | 한 방향 정렬인 네비게이션은 Flexbox, 반응형 행·열 카드 목록은 Grid를 사용했습니다. |
| DOM과 이벤트 | `querySelector`로 요소를 찾고 `addEventListener`로 이벤트를 연결한 뒤 class·속성·내용을 변경합니다. |
| ES6+와 배열 | 화살표 함수는 콜백을 간결하게 만들고, 구조분해는 필요한 값을 꺼내며, map은 변환하고 filter는 선택합니다. |
| 비동기 API | fetch와 async/await로 GitHub 데이터를 받고 loading, success, error, empty 상태를 각각 렌더링합니다. |
| 상태와 렌더링 | 이벤트가 state를 변경하고 렌더링 함수가 DOM을 갱신합니다. 이는 React의 상태 기반 렌더링과 같은 기본 원리입니다. |

## 20. 라이선스

포트폴리오에 포함된 개인 이력, 문구, 로고와 이미지는 작성자에게 있으며 허가 없이 재사용할 수 없습니다.
