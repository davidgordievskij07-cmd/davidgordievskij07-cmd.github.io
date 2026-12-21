const BIRTH_DATE = new Date(2006, 11, 15);

const projects = [
  {
    name: "Meteo",
    image: "meteo",
    desc: "Android-приложение с прогнозом погоды. Kotlin, Jetpack Compose.",
    url: "https://sourcecraft.dev/spbu-coding-2025/weather-davidgordievskij169-gmail-com"
  },
  {
    name: "Деревья поиска",
    image: "trees",
    desc: "Учебный проект на Kotlin: реализация деревьев поиска, включая АВЛ.",
    url: "https://sourcecraft.dev/spbu-coding-2025/14-trees"
  }
];

const favorites = {
  films: {
    title: "Фильмы",
    items: [
      { name: "Страсти Христовы", image: "passion" },
      { name: "Путешествие к центру Земли", image: "journey" },
      { name: "Бойцовский клуб", image: "fightclub" },
      { name: "Гладиатор", image: "gladiator" },
      { name: "Рокки", image: "rocky" }
    ]
  },
  books: {
    title: "Книги",
    items: [
      { name: "День муравья", sub: "Бернар Вербер", image: "ants" },
      { name: "Продавец обуви. История компании Nike, рассказанная её основателем", sub: "Фил Найт", image: "shoedog" },
      { name: "Сказания Меекханского пограничья: Север — Юг", sub: "Роберт М. Вегнер", image: "meekhan" },
      { name: "Морфий", sub: "Михаил Булгаков", image: "morphine" }
    ]
  },
  music: {
    title: "Музыка",
    items: [
      { name: "Calmer", sub: "Friendly Thug 52 Ngg", image: "calmer" },
      { name: "Graf Monte-Cristo", sub: "Friendly Thug 52 Ngg", image: "montecristo" },
      { name: "Junkie Kis2 3", sub: "Friendly Thug 52 Ngg", image: "junkie" },
      { name: "Атаман", sub: "Эндшпиль", image: "ataman" },
      { name: "Texture", sub: "Miyagi", image: "texture" }
    ]
  }
};

const IMAGE_FILES = {
  me: "me.jpg",
  meteo: "meteo.png",
  trees: "trees.jpg",
  run: "run.jpg",
  passion: "passion.jfif",
  journey: "journey.webp",
  fightclub: "fightclub.jpg",
  gladiator: "gladiator.jpg",
  rocky: "rocky.jpg",
  ants: "ants.jpg",
  shoedog: "shoedog.webp",
  meekhan: "meekhan.webp",
  morphine: "morphine.jpg",
  calmer: "calmer.png",
  montecristo: "montecristo.png",
  junkie: "junkie.png",
  ataman: "ataman.jpg",
  texture: "texture.jpg"
};

function handleImgError(img) {
  const name = img.getAttribute("data-name") || img.alt || "фото";
  const wrap = document.createElement("div");
  wrap.className = "img-placeholder";
  wrap.setAttribute("data-name", name);
  wrap.textContent = name;
  img.replaceWith(wrap);
}

function createImage(name, alt) {
  const img = document.createElement("img");
  img.src = "/static/assets/" + (IMAGE_FILES[name] || name + ".jpg");
  img.alt = alt || name;
  img.setAttribute("data-name", name);
  img.loading = "lazy";
  img.addEventListener("error", function () {
    handleImgError(img);
  });
  return img;
}

function calcAge(birth) {
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

function renderAbout() {
  const text =
    "Привет! Я Давид, мой возраст: " + calcAge(BIRTH_DATE) +
    ". Учусь на втором курсе матмеха СПбГУ по направлению „Программная инженерия“. " +
    "Мне интересно не только писать код, но и понимать, какую пользу он приносит. " +
    "Хочу создавать и улучшать продукты, которыми будут пользоваться люди";
  document.getElementById("aboutText").textContent = text;
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  projects.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "proj-card reveal";

    const photo = document.createElement("div");
    photo.className = "img-media proj-photo";

    const stars = document.createElement("div");
    stars.className = "stars";
    stars.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 14; i++) {
      const dot = document.createElement("span");
      dot.className = "star-dot";
      dot.textContent = "✦";
      const edge = Math.floor(Math.random() * 4);
      const along = 10 + Math.random() * 80;
      const inset = 5 + Math.random() * 18;
      if (edge === 0) {
        dot.style.left = along + "%";
        dot.style.top = inset + "%";
      } else if (edge === 1) {
        dot.style.left = (100 - inset) + "%";
        dot.style.top = along + "%";
      } else if (edge === 2) {
        dot.style.left = along + "%";
        dot.style.top = (100 - inset) + "%";
      } else {
        dot.style.left = inset + "%";
        dot.style.top = along + "%";
      }
      dot.style.fontSize = (0.7 + Math.random() * 1.7) + "rem";
      dot.style.animationDelay = (Math.random() * 5) + "s";
      dot.style.animationDuration = (4 + Math.random() * 5) + "s";
      stars.appendChild(dot);
    }

    photo.appendChild(stars);
    photo.appendChild(createImage(p.image, p.name));

    const body = document.createElement("div");
    body.className = "proj-body";

    const title = document.createElement("h3");
    title.textContent = p.name;

    const desc = document.createElement("p");
    desc.textContent = p.desc;

    const link = document.createElement("a");
    link.className = "proj-link";
    link.href = p.url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Открыть →";

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(link);
    card.appendChild(photo);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

function buildFavCard(item) {
  const card = document.createElement("div");
  card.className = "fav-card";

  const photo = document.createElement("div");
  photo.className = "img-media fav-photo";
  photo.appendChild(createImage(item.image, item.name));

  const info = document.createElement("div");
  info.className = "fav-info";

  const name = document.createElement("div");
  name.className = "fav-name";
  name.textContent = item.name;
  info.appendChild(name);

  if (item.sub) {
    const sub = document.createElement("div");
    sub.className = "fav-sub";
    sub.textContent = item.sub;
    info.appendChild(sub);
  }

  card.appendChild(photo);
  card.appendChild(info);
  return card;
}

function setupModal() {
  const overlay = document.getElementById("favModal");
  const title = overlay.querySelector(".modal-title");
  const grid = overlay.querySelector(".modal-grid");
  const close = overlay.querySelector(".modal-close");
  let closing = false;

  function open(type) {
    const data = favorites[type];
    title.textContent = data.title;
    grid.innerHTML = "";
    data.items.forEach(function (item) {
      grid.appendChild(buildFavCard(item));
    });
    closing = false;
    close.classList.remove("closing");
    overlay.hidden = false;
    requestAnimationFrame(function () {
      overlay.classList.add("open");
    });
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(function () {
      overlay.hidden = true;
    }, 300);
  }

  document.querySelectorAll("[data-fav]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      open(btn.getAttribute("data-fav"));
    });
  });

  close.addEventListener("click", function () {
    if (closing) return;
    closing = true;
    close.classList.add("closing");
    setTimeout(function () {
      close.classList.remove("closing");
      closing = false;
      closeModal();
    }, 200);
  });
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
      closeModal();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) {
      closeModal();
    }
  });
}

function setupTheme() {
  const root = document.documentElement;
  const KEY = "xbugulma-theme";
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem(KEY) || "onyx";

  function apply(t) {
    root.setAttribute("data-theme", t);
    localStorage.setItem(KEY, t);
    toggle.textContent = t === "onyx" ? "Onyx" : "Graphite";
  }

  apply(saved);
  toggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "onyx" ? "graphite" : "onyx";
    apply(next);
  });
}

function setupReveal() {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(function (el) {
    io.observe(el);
  });
}

function setupEscapeButtons() {
  const MAX = 7;

  document.querySelectorAll(".js-telegram").forEach(function (btn) {
    let escapes = 0;

    function flee() {
      if (btn.classList.contains("tamed")) {
        return;
      }
      escapes++;
      const rect = btn.getBoundingClientRect();
      const pad = 14;
      const maxX = window.innerWidth - rect.width - pad;
      const maxY = window.innerHeight - rect.height - pad;
      const x = pad + Math.random() * Math.max(0, maxX - pad);
      const y = pad + Math.random() * Math.max(0, maxY - pad);
      btn.style.position = "fixed";
      btn.style.left = x + "px";
      btn.style.top = y + "px";
      btn.style.transform = "";
      btn.style.zIndex = "3000";

      if (escapes >= MAX) {
        btn.classList.add("tamed");
        btn.textContent = "Ладно, поймал";
        btn.style.position = "";
        btn.style.left = "";
        btn.style.top = "";
        btn.style.zIndex = "";
        btn.style.transform = "";
      }
    }

    btn.classList.add("btn-flee");
    btn.addEventListener("mouseenter", flee);
    btn.addEventListener("touchstart", flee, { passive: true });
  });
}

function setupScrollSpy() {
  const links = document.querySelectorAll(".trap-nav .nav-link");
  const sections = [];
  links.forEach(function (link) {
    const id = link.getAttribute("href");
    if (id && id.startsWith("#")) {
      const el = document.querySelector(id);
      if (el) {
        sections.push({ link: link, el: el });
      }
    }
  });

  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        links.forEach(function (l) {
          l.classList.remove("active");
        });
        const match = sections.find(function (s) {
          return s.el === entry.target;
        });
        if (match) {
          match.link.classList.add("active");
        }
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach(function (s) {
    io.observe(s.el);
  });
}

function setupMarkran() {
  const btn = document.getElementById("markranBtn");
  const overlay = document.getElementById("markranOverlay");
  const audio = document.getElementById("markranAudio");

  function open() {
    overlay.hidden = false;
    requestAnimationFrame(function () {
      overlay.classList.add("open");
    });
    document.body.style.overflow = "hidden";
    audio.currentTime = 0;
    audio.play().catch(function () {});
  }

  function close() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    audio.pause();
    audio.currentTime = 0;
    setTimeout(function () {
      overlay.hidden = true;
    }, 300);
  }

  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    open();
  });

  overlay.addEventListener("click", close);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) {
      close();
    }
  });
}

function setupRose() {
  const root = document.documentElement;
  const KEY = "xbugulma-rose";
  const btn = document.getElementById("roseToggle");

  function apply(on) {
    if (on) {
      root.setAttribute("data-rose", "on");
      btn.classList.add("active");
    } else {
      root.removeAttribute("data-rose");
      btn.classList.remove("active");
    }
    localStorage.setItem(KEY, on ? "on" : "off");
  }

  apply(localStorage.getItem(KEY) === "on");

  btn.addEventListener("click", function () {
    apply(root.getAttribute("data-rose") !== "on");
  });
}

renderAbout();
renderProjects();
setupModal();
setupTheme();
setupReveal();
setupEscapeButtons();
setupScrollSpy();
setupMarkran();
setupRose();
