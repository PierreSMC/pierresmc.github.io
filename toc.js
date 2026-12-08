// Sommaire des études de cas : construit à partir des titres de section,
// la section en cours de lecture est mise en avant au défilement.
(function () {
  var titres = document.querySelectorAll('.case-section > h2');
  if (titres.length < 2) return;

  var nav = document.createElement('nav');
  nav.className = 'toc';
  nav.setAttribute('aria-label', 'Sommaire');
  var liste = document.createElement('ol');
  var liens = [];

  titres.forEach(function (h, i) {
    if (!h.id) h.id = 'section-' + (i + 1);
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    liste.appendChild(li);
    liens.push(a);
  });

  var label = document.createElement('p');
  label.textContent = 'Sommaire';
  nav.appendChild(label);
  nav.appendChild(liste);
  document.body.appendChild(nav);

  function maj() {
    var actif = 0;
    var basDePage = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (basDePage) actif = titres.length - 1;
    else titres.forEach(function (h, i) {
      if (h.getBoundingClientRect().top < 140) actif = i;
    });
    liens.forEach(function (a, i) { a.classList.toggle('on', i === actif); });
  }
  window.addEventListener('scroll', maj, { passive: true });
  window.addEventListener('resize', maj);
  maj();
})();
