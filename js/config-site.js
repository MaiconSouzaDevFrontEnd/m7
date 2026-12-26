/* M7 - config-site */
    (function(){
        var U=window.M7_CONF.url,K=window.M7_CONF.key,H={headers:{apikey:K,Authorization:'Bearer '+K}};
        var R=['catalogo','ti-redes','seguranca','acesso','portoes','equipamentos','como-trabalhamos','orcamento','sobre','localizacao','clientes'];
        function ok(r){return r.ok?r.json():[]}
        function safeSrc(u){return /^img\/[A-Za-z0-9._-]{1,120}$/.test(u)||/^https:\/\//i.test(u)}
        function setT(el,v){if(!el.children.length){el.textContent=v;return}var done=false;for(var n=el.firstChild;n;n=n.nextSibling){if(n.nodeType===3&&n.nodeValue.trim()){if(!done){n.nodeValue=v;done=true}else n.nodeValue=''}}}
        function reorder(nodes,idOf,order){var ids=nodes.map(idOf);if(ids.length<2||new Set(ids).size!==ids.length)return;var map={};nodes.forEach(function(n,i){map[ids[i]]=n});var want=order.filter(function(id){return map[id]});ids.forEach(function(id){if(want.indexOf(id)<0)want.push(id)});var marks=nodes.map(function(n){var c=document.createComment('');n.parentNode.insertBefore(c,n);return c});want.forEach(function(id,i){marks[i].parentNode.insertBefore(map[id],marks[i])});marks.forEach(function(c){c.remove()})}
        Promise.all([fetch(U+'/rest/v1/config_site?select=chave,valor',H).then(ok),fetch(U+'/rest/v1/site_textos?select=chave,valor',H).then(ok)]).then(function(r){
            var C={},T={};(Array.isArray(r[0])?r[0]:[]).forEach(function(x){C[x.chave]=x.valor});(Array.isArray(r[1])?r[1]:[]).forEach(function(x){T[x.chave]=x.valor});
            window.M7_CFG=C;window.M7_TXT=T;
            document.querySelectorAll('[data-t]').forEach(function(el){var v=T[el.getAttribute('data-t')];if(v)setT(el,v)});
            document.querySelectorAll('[data-img]').forEach(function(el){var u=T['img.'+el.getAttribute('data-img')];if(u&&safeSrc(u))el.setAttribute('src',u)});
            var ord=String(T['config.ordem_secoes']||'').split(',').map(function(x){return x.trim()}).filter(function(x){return R.indexOf(x)>-1});
            if(ord.length){
                reorder([].slice.call(document.querySelectorAll('main > section')).filter(function(s){return R.indexOf(s.id)>-1}),function(s){return s.id},ord);
                ['header nav','#mobile-menu'].forEach(function(sel){var c=document.querySelector(sel);if(!c)return;reorder([].slice.call(c.querySelectorAll('a[href^="#"]')).filter(function(a){return R.indexOf(a.getAttribute('href').slice(1))>-1}),function(a){return a.getAttribute('href').slice(1)},ord)});
            }
            function okHref(u){return /^#[A-Za-z0-9_-]{1,40}$/.test(u)||/^(https?:\/\/|mailto:|tel:)[^\s<>"']{3,300}$/i.test(u)}
            document.querySelectorAll('[data-href]').forEach(function(el){var u=T['link.'+el.getAttribute('data-href')];if(u&&okHref(u)){el.setAttribute('href',u);if(/^https?:/i.test(u)){el.setAttribute('target','_blank');el.setAttribute('rel','noopener noreferrer')}}});
            R.forEach(function(id){if(C['secao_'+id]==='false'){var s=document.getElementById(id);if(s)s.style.display='none';document.querySelectorAll('a[href="#'+id+'"]').forEach(function(a){a.style.display='none'})}});
            var W=String(C.whatsapp||'').replace(/\D/g,'');
            if(/^\d{10,15}$/.test(W)){function fix(a){var h=a&&a.getAttribute&&a.getAttribute('href')||'',m=/^https:\/\/wa\.me\/\d+(.*)$/.exec(h);if(m&&h!=='https://wa.me/'+W+m[1])a.setAttribute('href','https://wa.me/'+W+m[1])}
                document.querySelectorAll('a[href^="https://wa.me/"]').forEach(fix);
                ['click','auxclick','contextmenu','touchstart','focusin','mouseover'].forEach(function(ev){document.addEventListener(ev,function(e){var a=e.target.closest&&e.target.closest('a');if(a)fix(a)},true)})}
            document.dispatchEvent(new Event('m7config'));
        }).catch(function(){});
    })();
    
