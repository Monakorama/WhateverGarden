---
title: Digiwall
---

A digital wall of random scans, book covers, posters, and visual fragments I've collected.

# HIGHLIGHT!

<div class="scrapbook-carousel">
  <figure class="scrapbook-item">
    <img src="il_794xN.1005600354_6clh-1.png" alt="Found fragment #01" onclick="openLightbox(this.src)" />
    <figcaption>Found fragment #01</figcaption>
  </figure>

  <figure class="scrapbook-item">
    <img src="il_794xN.1005600354_6clh-1.png" alt="idk bro" onclick="openLightbox(this.src)" />
    <figcaption>idk bro</figcaption>
  </figure>

  <figure class="scrapbook-item">
    <img src="il_794xN.1005600354_6clh-1.png" alt="Archive #03" onclick="openLightbox(this.src)" />
    <figcaption>Archive #03</figcaption>
  </figure>
</div>

<div id="twitter-lightbox" class="lightbox" onclick="this.style.display='none'">
  <img id="twitter-lightbox-img" src="" alt="Full view" />
</div>

<script>
function openLightbox(src) {
  const box = document.getElementById('twitter-lightbox');
  const img = document.getElementById('twitter-lightbox-img');
  img.src = src;
  box.style.display = 'flex';
}
</script>
