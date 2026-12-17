if (!window.__lightboxBound) {
  window.__lightboxBound = true;
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.matches && target.matches(".scrapbook-item img")) {
      let overlay = document.getElementById("twitter-lightbox");
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "twitter-lightbox";
        overlay.className = "lightbox";
        overlay.innerHTML = '<img id="twitter-lightbox-img" src="" alt="Full view" />';
        overlay.addEventListener("click", () => {
          overlay.style.display = "none";
        });
        document.body.appendChild(overlay);
      }
      const fullImg = document.getElementById("twitter-lightbox-img");
      fullImg.src = target.src;
      overlay.style.display = "flex";
    }
  });
}
