/* M7 - clientes */
    (function(){
        var U=window.M7_CONF.url,K=window.M7_CONF.key;
        function safe(u){return /^img\/[A-Za-z0-9._-]{1,120}$/.test(u)||/^https:\/\//i.test(u)}
        function mk(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
        fetch(U+'/rest/v1/clientes?select=nome,imagem_url,fundo,link&ativo=eq.true&order=ordem.asc,atualizado_em.asc',{headers:{apikey:K,Authorization:'Bearer '+K}}).then(function(r){return r.ok?r.json():[]}).then(function(rows){
            var track=document.querySelector('#clientes .cl-track');if(!track||!Array.isArray(rows))return;rows=rows.filter(function(r){return safe(r.imagem_url)});if(!rows.length)return;
            var reps=Math.max(1,Math.ceil(12/rows.length));track.textContent='';
            for(var g=0;g<2;g++){var ul=mk('ul','cl-group');if(g)ul.setAttribute('aria-hidden','true');
                for(var k=0;k<reps;k++)rows.forEach(function(r){
                    var li=mk('li','cl-tile'+(k?' cl-rep':'')+' flex items-center justify-center h-24 px-5 rounded-xl border shrink-0 '+(r.fundo==='escuro'?'bg-slate-900 border-slate-800':'bg-white border-slate-200'));
                    var im=mk('img','h-[4.5rem] w-auto max-w-[18rem] object-contain');im.src=r.imagem_url;im.alt=g||k?'':(r.nome||'');im.loading='lazy';im.decoding='async';
                    var l=(r.link&&/^https?:\/\//i.test(r.link))?r.link:'';
                    if(l){var a=mk('a');a.href=l;a.target='_blank';a.rel='noopener noreferrer';if(g||k)a.tabIndex=-1;a.appendChild(im);li.appendChild(a)}else li.appendChild(im);
                    ul.appendChild(li)});
                track.appendChild(ul)}
        }).catch(function(){});
    })();
    
