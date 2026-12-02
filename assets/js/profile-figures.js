(function () {
  'use strict';

  var viewer = document.getElementById('profile-figure-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  var image = viewer.querySelector('img');
  var caption = viewer.querySelector('figcaption');

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[data-profile-figure]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    caption.textContent = link.dataset.profileFigure;
    image.alt = caption.textContent;
    image.src = link.href;
    viewer.showModal();
  });

  viewer.addEventListener('click', function (event) {
    if (event.target === viewer) viewer.close();
  });
}());
