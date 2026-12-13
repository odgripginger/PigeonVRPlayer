const watch = document.querySelector(".watch");
const teaser = document.querySelector("dialog");
const video = teaser.querySelector("video");
const fallback = teaser.querySelector(".trailer-error");

if (teaser.showModal) {
  watch.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    fallback.hidden = true;
    video.hidden = false;
    teaser.showModal();
    video.src = "/.netlify/functions/pigeonvr-trailer";
    video.play().catch(() => {
      // Leave native controls available if the browser blocks autoplay.
    });
  });
  video.addEventListener("error", () => {
    video.hidden = true;
    fallback.hidden = false;
  });
  teaser.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
}
