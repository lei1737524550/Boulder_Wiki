/* Optional GIF or MP4 demonstrations. GIF takes precedence. */
(() => {
  'use strict';
  const slots = new WeakMap();
  let active = null;
  function activate(page, filename = page?.id ? page.id + '.mp4' : '', folder = '2_movies/') {
    if (active && active !== page) slots.get(active)?.video?.pause();
    active = page;
    if (!page || !/^[a-z0-9-]+\.(?:mp4|gif)$/.test(filename)) return;
    const previous = slots.get(page);
    if (previous && previous.container.isConnected) return;
    // Up to two independent comparison images, in before/after order.
    if (page.classList.contains('media-only-mod')) {
      const stem = filename.replace(/\.(?:mp4|gif)$/, '');
      const images = [
        ['before-' + stem + '.png', '启用模组前', 'Before enabling the mod', 'before'],
        [stem + '.png', '启用模组后', 'After enabling the mod', 'after']
      ];
      for (const [name, zh, en, state] of images) {
        const figure = document.createElement('figure');
        figure.className = 'wiki-module-comparison';
        figure.dataset.state = state;
        figure.hidden = true;
        const caption = document.createElement('figcaption');
        caption.className = 'wiki-module-caption';
        for (const [language, text] of [['zh-CN', zh], ['en', en]]) {
          const label = document.createElement('span');
          label.lang = language;
          label.textContent = text;
          caption.append(label);
        }
        const image = document.createElement('img');
        image.className = 'wiki-module-image';
        image.alt = '';
        image.decoding = 'async';
        image.addEventListener('load', () => { figure.hidden = !(image.naturalWidth > 0); });
        image.addEventListener('error', () => { figure.hidden = true; });
        figure.append(caption, image);
        page.append(figure);
        image.src = folder + name;
      }
    }
    const container = document.createElement('div');
    container.className = 'wiki-page-video';
    container.hidden = true;
    const footer = page.querySelector(':scope > .article-footer');
    page.insertBefore(container, footer || null);
    const slot = { container, video: null };
    slots.set(page, slot);
    const stem = filename.replace(/\.(?:mp4|gif)$/, '');
    const gif = document.createElement('img');
    gif.className = 'wiki-demo-gif';
    gif.alt = '演示动画 / Demonstration animation';
    gif.decoding = 'async';
    let settled = false;
    gif.addEventListener('load', () => {
      if (settled) return;
      if (!gif.naturalWidth) { fallback(); return; }
      settled = true;
      container.hidden = false;
    });
    gif.addEventListener('error', fallback);
    function fallback() {
      if (settled) return;
      settled = true;
      gif.remove();
      const video = document.createElement('video');
      slot.video = video;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', '演示视频 / Demonstration video');
      video.addEventListener('loadedmetadata', () => {
        container.hidden = !(video.videoWidth > 0 && video.videoHeight > 0);
      });
      video.addEventListener('error', () => {
        container.hidden = true;
        video.pause();
      });
      container.append(video);
      video.src = folder + stem + '.mp4';
    }
    container.append(gif);
    gif.src = folder + stem + '.gif';
  }
  function pause() { if (active) slots.get(active)?.video?.pause(); }
  window.BoulderPageVideos = { activate };
  window.addEventListener('pagehide', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  const standalone = document.querySelector('[data-wiki-video-file]');
  if (standalone) activate(standalone, standalone.dataset.wikiVideoFile, '../2_movies/');
})();
