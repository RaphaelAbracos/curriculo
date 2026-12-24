(function () {
  var root = document.documentElement;

  // Idioma: inglês por padrão, português quando a pessoa escolher.
  var langs = document.getElementById('langs');
  var description = document.querySelector('meta[name="description"]');
  var texts = document.querySelectorAll('[data-i18n]');
  var labels = document.querySelectorAll('[data-i18n-label]');
  var english = {
    title: document.title,
    description: description.content,
    themeDark: 'Use dark theme',
    themeLight: 'Use light theme'
  };
  texts.forEach(function (el) { english[el.dataset.i18n] = el.innerHTML; });
  labels.forEach(function (el) { english[el.dataset.i18nLabel] = el.getAttribute('aria-label'); });
  var words = english;
  function setLanguage(lang) {
    var portuguese = lang === 'pt-BR';
    words = portuguese ? window.PT_BR : english;
    root.lang = portuguese ? 'pt-BR' : 'en';
    document.title = words.title;
    description.content = words.description;
    texts.forEach(function (el) { el.innerHTML = words[el.dataset.i18n]; });
    labels.forEach(function (el) { el.setAttribute('aria-label', words[el.dataset.i18nLabel]); });
    langs.querySelector('[value="' + root.lang + '"]').checked = true;
    labelTheme();
  }
  langs.addEventListener('change', function (event) {
    setLanguage(event.target.value);
    try { localStorage.setItem('lang', event.target.value); } catch (e) { /* armazenamento bloqueado */ }
  });

  // Tema: escuro por padrão, claro quando a pessoa escolher.
  var themeButton = document.getElementById('theme');
  var themeColor = document.querySelector('meta[name="theme-color"]');
  function isDark() { return root.dataset.theme !== 'light'; }
  function labelTheme() {
    var label = isDark() ? words.themeLight : words.themeDark;
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
    themeColor.content = isDark() ? '#17302d' : '#e3eeeb';
  }
  themeButton.addEventListener('click', function () {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* armazenamento bloqueado */ }
    labelTheme();
  });
  themeButton.hidden = false;

  var savedLang = null;
  try { savedLang = localStorage.getItem('lang'); } catch (e) { /* armazenamento bloqueado */ }
  setLanguage(savedLang);
  langs.hidden = false;

  var printButton = document.getElementById('print');
  printButton.addEventListener('click', function () { window.print(); });
  printButton.hidden = false;

  document.getElementById('year').textContent = new Date().getFullYear();

  // Exemplo da API: cada situação destaca as linhas que geram a resposta.
  var responses = {
    200: { status: '200 OK', body: { data: { id: 1, name: 'Backend', slug: 'backend', posts: null }, errors: [] } },
    404: { status: '404 Not Found', body: { data: null, errors: ['Conteúdo não encontrado'] } },
    500: { status: '500 Internal Server Error', body: { data: null, errors: ['Falha interna no servidor'] } }
  };
  var demo = document.getElementById('demo');
  function show(code) {
    document.getElementById('status').textContent = responses[code].status;
    document.getElementById('body').textContent = JSON.stringify(responses[code].body, null, 2);
    demo.querySelectorAll('[data-for]').forEach(function (line) {
      line.classList.toggle('on', line.dataset.for === code);
    });
  }
  demo.addEventListener('change', function (event) { show(event.target.value); });
  demo.querySelector('fieldset').hidden = false;
  // O navegador pode restaurar a opção marcada ao voltar para a página.
  window.addEventListener('pageshow', function () {
    show(demo.querySelector('input:checked').value);
  });
})();
