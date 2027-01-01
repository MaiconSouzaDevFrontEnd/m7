/* M7 - painel em abas. Só muda o que aparece na tela; admin.js continua salvando como antes. */
(function () {
  var app = document.getElementById('app');
  var GRUPOS = [
    ['Produtos', [['novo', 'Cadastrar'], ['prod', 'Produtos e preços'], ['div', 'Divisões']]],
    ['Vendas', [['ped', 'Pedidos'], ['pay', 'Pagamento'], ['are', 'Áreas atendidas']]],
    ['Site', [['txt', 'Textos'], ['imgs', 'Imagens'], ['secoes', 'Seções'], ['contato', 'Contato'], ['links', 'Links'], ['cli', 'Clientes']]],
    ['Equipamentos', [['eq', 'Equipamentos']]],
    ['Anúncios', [['cfg', 'Anúncios e banners']]]
  ];
  var atual = 'novo';
  var css = document.createElement('style');
  css.textContent = 'body.abas .wrap{max-width:900px}' +
    '#menu-abas{display:flex;flex-direction:column;gap:8px;margin:0 0 14px}' +
    '#menu-abas div{display:flex;flex-wrap:wrap;gap:6px}' +
    '#menu-abas button[aria-current]{background:var(--ac);border-color:var(--ac);color:#fff;font-weight:700}' +
    '#menu-abas .sub button{font-size:14px;padding:6px 12px;border-radius:999px}' +
    'body.abas summary{pointer-events:none;list-style:none}body.abas summary::-webkit-details-marker{display:none}' +
    'body.abas .sc{max-height:70vh}';
  document.head.appendChild(css);
  function grupoDe(p) { return GRUPOS.filter(function (g) { return g[1].some(function (s) { return s[0] === p; }); })[0]; }
  function botao(id, texto, ligado) { return '<button type="button" data-aba="' + id + '"' + (ligado ? ' aria-current="page"' : '') + '>' + texto + '</button>'; }
  function aplicar() {
    var tem = !!app.querySelector(':scope > details[data-sec="prod"]');
    document.body.classList.toggle('abas', tem);
    if (!tem) return;
    var nav = document.getElementById('menu-abas');
    if (!nav) {
      nav = document.createElement('nav'); nav.id = 'menu-abas'; nav.setAttribute('aria-label', 'Páginas do painel');
      app.insertBefore(nav, document.getElementById('nt'));
    }
    var g = grupoDe(atual);
    nav.innerHTML = '<div>' + GRUPOS.map(function (x) { return botao(x[1][0][0], x[0], x === g); }).join('') + '</div>' +
      (g[1].length > 1 ? '<div class="sub">' + g[1].map(function (s) { return botao(s[0], s[1], s[0] === atual); }).join('') + '</div>' : '');
    var depois = false;
    Array.prototype.forEach.call(app.children, function (el) {
      if (el.matches('.top,#nt,#menu-abas')) return;
      var sec = el.getAttribute('data-sec');
      /* o formulário de produto vem solto depois da seção "prod" */
      var id = sec || (depois ? 'novo' : null);
      if (sec === 'prod') depois = true;
      el.hidden = id !== atual;
      if (sec && !el.hidden) el.open = true;
    });
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-aba]');
    if (b) { atual = b.getAttribute('data-aba'); aplicar(); window.scrollTo(0, 0); return; }
    if (e.target.closest('[data-ed]')) { atual = 'novo'; aplicar(); window.scrollTo(0, 0); }
  });
  new MutationObserver(aplicar).observe(app, { childList: true });
  aplicar();
})();
