document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const music = document.getElementById("bg-music");

  startBtn.addEventListener("click", () => {
    // Start music
    music.volume = 0.5;
    music.play();

    // Start flower animation
    document.body.classList.remove("not-loaded");

    // Hide button
    startBtn.classList.add("hide");
  });
});
