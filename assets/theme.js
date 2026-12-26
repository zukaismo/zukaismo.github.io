(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function current() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function sync() {
    var next = current() === 'light' ? 'dark' : 'light';
    btn.setAttribute('aria-label', next === 'light' ? '밝은 배경으로 전환' : '어두운 배경으로 전환');
    btn.setAttribute('title', next === 'light' ? '밝게 보기' : '어둡게 보기');
  }

  sync();

  btn.addEventListener('click', function () {
    var next = current() === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('zukaismo-theme', next);
    } catch (e) {}
    sync();
  });
})();
