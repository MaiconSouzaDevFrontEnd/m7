/* M7 - ajudante do cadastro de produto. Só orienta: não bloqueia nem salva nada. */
(function () {
  var app = document.getElementById('app'), ultimo = '';
  var MODELO = 'Marca e modelo:\nIndicado para:\nO que acompanha:\nGarantia:\nInstalação:';
  function v(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }
  function itens(form) {
    var nome = v('fn'), desc = v('fd'), edit = !!document.getElementById('cn');
    var iguais = Array.prototype.filter.call(app.querySelectorAll('.it[data-id] > b'), function (b) {
      return b.textContent.trim().toLowerCase() === nome.toLowerCase();
    }).length;
    var vazias = desc.split('\n').some(function (l) { return /:\s*$/.test(l); });
    return [
      ['fn', nome && nome.length <= 60 && iguais < (edit ? 2 : 1), !nome ? 'Escreva o nome do produto' : nome.length > 60 ? 'Encurte o nome (até 60 letras cabem melhor no card)' : iguais >= (edit ? 2 : 1) ? 'Já existe um produto com esse nome' : 'Nome'],
      ['fp', Number(v('fp')) > 0, Number(v('fp')) > 0 ? 'Preço' : 'Sem preço, o card mostra “Consulte”'],
      ['fd', desc.length >= 40 && !vazias, vazias ? 'Complete ou apague as linhas vazias dos detalhes' : desc.length >= 40 ? 'Detalhes' : 'Descreva o produto (pelo menos 40 letras)'],
      ['fc', !!v('fc'), v('fc') ? 'Divisão' : 'Escolha a divisão'],
      ['ff', !!form.querySelector('.th img'), form.querySelector('.th img') ? 'Foto' : 'Envie uma foto']
    ];
  }
  function atualizar() {
    var fn = document.getElementById('fn'), botao = document.getElementById('sv');
    if (!fn || !botao) return;
    var form = fn.closest('.frm'), box = document.getElementById('ajudante');
    if (!box) {
      box = document.createElement('div'); box.id = 'ajudante'; box.className = 'guia';
      form.insertBefore(box, botao); ultimo = '';
    }
    var lista = itens(form), falta = lista.filter(function (i) { return !i[1]; }).length;
    var html = '<b>' + (falta ? 'Ajudante: ' + (falta === 1 ? 'falta 1 ponto' : 'faltam ' + falta + ' pontos') : 'Ajudante: card completo') + '</b>' +
      lista.map(function (i) {
        return '<div><button type="button" data-ir="' + i[0] + '" style="border:0;background:none;padding:3px 0;text-align:left">' + (i[1] ? '✅ ' : '⚠️ ') + i[2] + '</button></div>';
      }).join('') +
      (v('fd') ? '' : '<button type="button" data-modelo>Usar modelo de descrição</button>');
    if (html !== ultimo) { ultimo = html; box.innerHTML = html; }
  }
  app.addEventListener('input', atualizar);
  app.addEventListener('change', atualizar);
  app.addEventListener('click', function (e) {
    var ir = e.target.closest('[data-ir]');
    if (ir) document.getElementById(ir.getAttribute('data-ir')).focus();
    if (e.target.closest('[data-modelo]')) {
      var fd = document.getElementById('fd');
      fd.value = MODELO; fd.focus();
      fd.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });
  new MutationObserver(atualizar).observe(app, { childList: true, subtree: true });
  atualizar();
})();
