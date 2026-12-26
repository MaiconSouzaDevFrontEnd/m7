/* M7 - anuncios */
        (function(){
            var SB_URL=window.M7_CONF.url,SB_KEY=window.M7_CONF.key;
            var box=document.getElementById('ad-box'),slot=document.getElementById('ad-slot'),track=document.getElementById('ad-track'),dotsEl=document.getElementById('ad-dots');
            var i=0,t=null,sl=[],dt=[],red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
            function safe(u,https){try{var x=new URL(u,location.href);if(x.protocol==='https:'||(!https&&x.protocol==='http:'))return x.href}catch(e){}return ''}
            function show(n){var old=i;i=(n+sl.length)%sl.length;if(old===i)return;sl[old].classList.remove('is-active');sl[old].classList.add('is-prev');sl[i].classList.remove('is-prev');sl[i].classList.add('is-active');dt.forEach(function(d,k){d.classList.toggle('is-active',k===i)});setTimeout(function(){sl[old].classList.remove('is-prev')},1300)}
            function stop(){clearInterval(t);t=null} function start(){if(!red&&sl.length>1&&!t)t=setInterval(function(){show(i+1)},6000)}
            function init(){stop();i=0;sl=[].slice.call(track.querySelectorAll('.ad-slide'));dotsEl.textContent='';dt=[];if(sl.length<2){dotsEl.style.display='none';return}dotsEl.style.display='';sl.forEach(function(_,k){var b=document.createElement('button');b.type='button';b.className='sr-dot'+(k===0?' is-active':'');b.setAttribute('aria-label','Ver anúncio '+(k+1));b.addEventListener('click',function(){show(k);stop();start()});dotsEl.appendChild(b);dt.push(b)});start()}
            function mkVideo(src,poster,alt){var v=document.createElement('video');v.className='w-full h-full object-cover';v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload='metadata';v.disablePictureInPicture=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('controlslist','nodownload noremoteplayback');v.setAttribute('aria-label',alt||'Vídeo de anúncio');if(poster)v.poster=poster;v.src=src;if(!red){v.autoplay=true;var p=v.play();if(p&&p.catch)p.catch(function(){})}return v}
            function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
            function build(list){track.textContent='';list.forEach(function(a,k){
                var link=safe(a.link,false),img=safe(a.imagem_url,true),vid=safe(a.video_url,true),s;
                if(vid||img){s=link?el('a','ad-slide'):el('div','ad-slide');if(link){s.href=link;s.target='_blank';s.rel='sponsored noopener noreferrer'}s.setAttribute('aria-label','Anúncio: '+(a.titulo||'patrocinado'));if(vid){s.appendChild(mkVideo(vid,img,a.titulo))}else{var im=el('img','w-full h-full object-cover');im.src=img;im.alt=a.titulo||'Anúncio';im.loading='lazy';im.decoding='async';s.appendChild(im)}}
                else{s=el('div','ad-slide');var w=el('div','flex items-center justify-between gap-3 h-full px-4 sm:px-8 pb-4'),tx=el('div','min-w-0');tx.appendChild(el('p','font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-1','Anúncio'));tx.appendChild(el('p','font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight',a.titulo||''));if(a.texto)tx.appendChild(el('p','hidden sm:block text-slate-300 text-sm mt-1',a.texto));w.appendChild(tx);
                    if(link){var c=el('a','shrink-0 inline-flex items-center gap-2 bg-whatsapp-500 hover:bg-whatsapp-600 text-slate-950 font-bold text-xs sm:text-sm px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl shadow-md','Saiba mais');c.href=link;c.target='_blank';c.rel='sponsored noopener noreferrer';w.appendChild(c)}s.appendChild(w)}
                s.setAttribute('role','group');if(k===0)s.classList.add('is-active');track.appendChild(s)})}
            slot.addEventListener('mouseenter',stop);slot.addEventListener('mouseleave',start);slot.addEventListener('focusin',stop);slot.addEventListener('focusout',start);
            document.addEventListener('visibilitychange',function(){document.hidden?stop():start()});
            init();
            var H={headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY}};
            Promise.all([fetch(SB_URL+'/rest/v1/config_site?select=chave,valor',H).then(function(r){return r.ok?r.json():[]}),fetch(SB_URL+'/rest/v1/anuncios?select=titulo,texto,imagem_url,video_url,link&ativo=eq.true&local=eq.topo&order=ordem.asc,atualizado_em.asc',H).then(function(r){return r.ok?r.json():[]})]).then(function(res){
                var c={};(Array.isArray(res[0])?res[0]:[]).forEach(function(x){c[x.chave]=x.valor});
                if(c.anuncios_visivel==='false'){box.classList.add('hidden');stop();return}
                var h=parseInt(c.anuncios_altura,10);if(h>=64&&h<=360)slot.style.setProperty('--ad-h',h+'px');
                if(Array.isArray(res[1])&&res[1].length){build(res[1]);init()}
            }).catch(function(){});
        })();
        
