const watch = document.querySelector(".watch");
const teaser = document.querySelector("dialog");
const video = teaser.querySelector("video");

if (teaser.showModal) {
  watch.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    teaser.showModal();
    video.src = watch.href;
    video.play().catch(() => {
      // Leave native controls available if the browser blocks autoplay.
    });
  });
  teaser.addEventListener("close", () => video.pause());
}
