/* App cards on the home page: a few silent seconds of the app play while a card is pointed at,
   or on a touch screen while it is in the middle of the view. Nothing plays when animations are turned off. */
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var hover = matchMedia('(hover: hover)');
  var saving = navigator.connection && navigator.connection.saveData;
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.tile[data-wakes]'));

  function wake(tile) {
    if (still.matches || saving) return;
    var video = tile.querySelector('video');
    clearTimeout(tile.rest);
    if (!video.src) video.src = video.dataset.src;
    tile.classList.add('is-awake');
    video.play().catch(function () {});
  }
  function rest(tile) {
    var video = tile.querySelector('video');
    tile.classList.remove('is-awake', 'is-playing');
    video.pause();
    /* back to the start once it has faded, so the next visit begins at the beginning */
    tile.rest = setTimeout(function () { if (video.src) video.currentTime = 0; }, 500);
  }

  tiles.forEach(function (tile) {
    tile.querySelector('video').addEventListener('playing', function () {
      if (tile.classList.contains('is-awake')) tile.classList.add('is-playing');
    });
    tile.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') wake(tile); });
    tile.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') rest(tile); });
    tile.addEventListener('focus', function () { if (tile.matches(':focus-visible')) wake(tile); });
    tile.addEventListener('blur', function () { rest(tile); });
  });

  if (!hover.matches && 'IntersectionObserver' in window) {
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { (e.isIntersecting ? wake : rest)(e.target.closest('.tile')); });
    }, { rootMargin: '-22% 0px -22% 0px', threshold: 0.6 });
    tiles.forEach(function (tile) { watcher.observe(tile.querySelector('.tile-picture')); });
  }
  still.addEventListener('change', function () { if (still.matches) tiles.forEach(rest); });
})();
