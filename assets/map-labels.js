// The paper names shown over the stops on the research map.
(function () {
  var root = document.documentElement;

  // Labels are centered on their stop; move one sideways only if it would leave the screen
  function show(event) {
    var stop = event.currentTarget;
    root.classList.remove('labels-off');
    var box = stop.getBoundingClientRect();
    var center = box.left + box.width / 2;
    var half = parseFloat(getComputedStyle(stop, '::after').width) / 2;
    var shift = Math.max(8 - (center - half), 0) || Math.min(root.clientWidth - 8 - (center + half), 0);
    stop.style.setProperty('--shift', (shift || 0) + 'px');
  }

  // Escape hides the label until the next stop is pointed at or focused. Needed for
  // WCAG 1.4.13 (content on hover or focus).
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') root.classList.add('labels-off');
  });
  document.querySelectorAll('.stop').forEach(function (stop) {
    stop.addEventListener('mouseenter', show);
    stop.addEventListener('focus', show);
  });
})();
