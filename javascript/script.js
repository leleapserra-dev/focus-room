// ===== Elementos da página =====
const clockEl = document.getElementById("clock");
const audio = document.getElementById("audio");
const musicBtn = document.getElementById("music-btn");
const themeBtn = document.getElementById("theme-btn");
const langSelect = document.getElementById("lang-select");
const subtitleEl = document.getElementById("subtitle");

// ===== Textos em cada idioma =====
const texts = {
  pt: {
    subtitle: "Relaxe, estude e foque.",
    musicOn: "🎵 Ligar música",
    musicOff: "🔇 Silenciar",
    themeLight: "☀️ Modo claro",
    themeDark: "🌙 Modo escuro"
  },
  en: {
    subtitle: "Relax, study and focus.",
    musicOn: "🎵 Play music",
    musicOff: "🔇 Mute",
    themeLight: "☀️ Light mode",
    themeDark: "🌙 Dark mode"
  },
  es: {
    subtitle: "Relájate, estudia y concéntrate.",
    musicOn: "🎵 Activar música",
    musicOff: "🔇 Silenciar",
    themeLight: "☀️ Modo claro",
    themeDark: "🌙 Modo oscuro"
  }
};

let lang = "pt";

// ===== Atualiza todos os textos da página =====
function updateTexts() {
  const t = texts[lang];

  subtitleEl.textContent = t.subtitle;
  musicBtn.textContent = audio.paused ? t.musicOn : t.musicOff;

  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  themeBtn.textContent = isLight ? t.themeDark : t.themeLight;
}

// ===== Relógio =====
function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString("pt-BR");
}

updateClock();
setInterval(updateClock, 1000);

// ===== Música =====
musicBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
  updateTexts();
});

// ===== Tema =====
themeBtn.addEventListener("click", () => {
  const html = document.documentElement;

  if (html.getAttribute("data-theme") === "light") {
    html.removeAttribute("data-theme");
  } else {
    html.setAttribute("data-theme", "light");
  }
  updateTexts();
});

// ===== Idioma =====
langSelect.addEventListener("change", () => {
  lang = langSelect.value;
  updateTexts();
});

updateTexts();