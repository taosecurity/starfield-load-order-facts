// SiteKit: the Copy buttons on the command blocks the Markdown code fences make (.cmd .copy).
(function () {
  [].forEach.call(document.querySelectorAll('.cmd .copy'), function (b) {
    b.addEventListener('click', function () {
      var code = b.closest('.cmd').querySelector('pre').innerText;
      function done(ok) { b.textContent = ok ? 'Copied' : 'Press Ctrl+C'; setTimeout(function () { b.textContent = 'Copy'; }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () { done(true); }, function () { done(false); });
      } else { done(false); }
    });
  });
})();
