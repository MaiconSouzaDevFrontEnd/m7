/* M7 - busca */
    (function(){
        var TOP=[['Início','inicio','Visão geral da M7','inicio home principal'],['TI & Redes','ti-redes','Suporte, redes, Wi-Fi, manutenção','ti redes wifi wi-fi roteador switch suporte computador notebook manutencao cabeamento rack servidor remoto'],['Catálogo de preços','catalogo','Produtos com preço e pagamento online','catalogo precos produtos comprar pagar parcelar'],['Segurança eletrônica','seguranca','Câmeras, alarmes e cercas','seguranca cameras cftv alarme cerca eletrica concertina sensor monitoramento'],['Controle de acesso','acesso','Interfone facial e fechadura','controle acesso interfone facial fechadura eletroima xpe fe 20150'],['Portões automáticos','portoes','Motores e cancelas','portao motor basculante deslizante pivotante cancela automatizar'],['Equipamentos Intelbras','equipamentos','Câmeras IP, NVD, racks, software','equipamentos intelbras nvd rack camera ip multi hd mibo simplay software'],['Solicitar orçamento','orcamento','Peça um orçamento pelo WhatsApp','orcamento cotar whatsapp pedido preco'],['Sobre a M7','sobre','Quem somos','sobre empresa maicon souza experiencia cnpj nota fiscal'],['Localização','localizacao','Endereço e mapa','localizacao endereco mapa ribeirao preto contato'],['Clientes','clientes','Quem já atendemos','clientes atendidos']];
        var box=document.getElementById('busca'),inp=document.getElementById('busca-q'),out=document.getElementById('busca-r'),btn=document.getElementById('busca-btn');
        function n(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
        function pool(){var p=[];TOP.forEach(function(t){var e=document.getElementById(t[1]);if(e&&!e.classList.contains('hidden'))p.push({t:t[0],d:t[2],h:'#'+t[1],k:n(t.join(' '))})});
            (window.M7_ITEMS||[]).forEach(function(x){p.push({t:x.name,d:'Catálogo'+(x.catName?' · '+x.catName:''),h:'#catalogo',k:n(x.name+' '+x.desc+' '+x.catName)})});
            if(typeof equipmentsData!=='undefined')equipmentsData.forEach(function(x){p.push({t:unescH(x.title),d:'Equipamento · '+unescH(x.tag),h:'#equipamentos',k:n(x.title+' '+x.description+' '+x.tag+' '+(x.highlights||[]).join(' '))})});return p}
        function render(){var q=n(inp.value).trim().slice(0,60);out.textContent='';if(!q)return;var tk=q.split(/\s+/),res=pool().filter(function(p){return tk.every(function(w){return p.k.indexOf(w)>-1})}).slice(0,10);
            if(!res.length){var li=document.createElement('li');li.className='py-3 text-sm text-slate-400';li.textContent='Nada encontrado. Tente outra palavra ou fale com a M7 pelo WhatsApp.';out.appendChild(li);return}
            res.forEach(function(r){var li=document.createElement('li'),a=document.createElement('a'),b=document.createElement('strong'),s=document.createElement('span');a.href=r.h;a.className='block py-2.5 px-2 rounded-lg hover:bg-white/10 focus:bg-white/10 focus:outline-none';b.className='block text-sm text-white';b.textContent=r.t;s.className='block text-xs text-slate-400';s.textContent=r.d;a.appendChild(b);a.appendChild(s);a.addEventListener('click',close);li.appendChild(a);out.appendChild(li)})}
        function open(){box.classList.remove('hidden');document.body.style.overflow='hidden';inp.value='';out.textContent='';inp.focus()}
        function close(){box.classList.add('hidden');document.body.style.overflow='';btn.focus()}
        btn.addEventListener('click',open);document.getElementById('busca-x').addEventListener('click',close);
        box.addEventListener('click',function(e){if(e.target===box)close()});
        inp.addEventListener('input',render);
        inp.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=out.querySelector('a');if(a){e.preventDefault();var h=a.getAttribute('href');close();location.hash=h}}});
        document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.classList.contains('hidden'))close()});
    })();
    
