const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
const music = document.querySelector("#bgMusic");
const musicBtn = document.querySelector("#musicBtn");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", nav.classList.contains("open"));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

music.volume = 0.22;

function updateMusicButton() {
  musicBtn.textContent = music.paused ? "Encender música" : "Apagar música";
}

function tryPlayMusic() {
  music.play().then(updateMusicButton);
}

musicBtn.addEventListener("click", (event) => {
  event.stopPropagation();

  if (music.paused) {
    tryPlayMusic();
  } else {
    music.pause();
    updateMusicButton();
  }
});
