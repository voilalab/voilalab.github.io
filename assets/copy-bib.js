// Adds a Copy button to each paper's Bib box on /papers/.
document.querySelectorAll('.bib').forEach(function (box) {
  var button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', function () {
    navigator.clipboard.writeText(box.querySelector('pre').textContent.trim()).then(
      function () { button.textContent = 'Copied'; },
      function () { button.textContent = 'Copy failed'; }
    ).then(function () {
      setTimeout(function () { button.textContent = 'Copy'; }, 2000);
    });
  });
  box.prepend(button);
});
