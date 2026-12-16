// Shared script for the ePortfolio pages
(function () {
  'use strict';

  // ----- Mobile navigation toggle -----
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // ----- Full stack request simulator (only on fullstack.html) -----
  var stack = document.getElementById('stack');
  if (!stack) return;

  var log = document.getElementById('simLog');
  var btn = document.getElementById('simBtn');
  var layers = stack.querySelectorAll('.layer');
  var timers = [];

  var info = {
    front: 'Front end: the browser renders HTML/CSS and runs JavaScript. It sends requests and shows the response to the user.',
    back: 'Back end: server code receives the request, checks permissions, applies logic and decides which data is needed.',
    db: 'Database: stores data permanently. The back end sends queries (e.g. SQL) and gets rows back.'
  };

  function highlight(name) {
    layers.forEach(function (l) {
      l.classList.toggle('on', l.getAttribute('data-layer') === name);
    });
  }

  function reset() {
    timers.forEach(clearTimeout);
    timers = [];
    btn.disabled = false;
  }

  layers.forEach(function (l) {
    l.addEventListener('click', function () {
      reset();
      var name = l.getAttribute('data-layer');
      highlight(name);
      log.textContent = info[name];
    });
  });

  var steps = [
    ['front', '1. Browser: user clicks, JavaScript sends  GET /api/students/1'],
    ['back', '2. Back end: route /api/students/:id matched, request validated'],
    ['db', '3. Database: SELECT * FROM students WHERE id = 1'],
    ['back', '4. Back end: receives the row and converts it to JSON'],
    ['front', '5. Browser: gets  200 OK  {"id":1,"name":"Demo Student"} and updates the page']
  ];

  btn.addEventListener('click', function () {
    reset();
    btn.disabled = true;
    steps.forEach(function (s, i) {
      timers.push(setTimeout(function () {
        highlight(s[0]);
        log.textContent = s[1];
        if (i === steps.length - 1) { btn.disabled = false; }
      }, i * 1300));
    });
  });
})();
