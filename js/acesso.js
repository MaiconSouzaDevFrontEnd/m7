/* M7 - acesso */
            (function(){
                var m=document.getElementById('fe-main'),t=document.querySelectorAll('.fe-thumb');
                t.forEach(function(b){b.addEventListener('click',function(){m.src=b.getAttribute('data-fe-thumb');t.forEach(function(x){x.classList.replace('border-cyan-500','border-slate-200')});b.classList.replace('border-slate-200','border-cyan-500')})});
                var box=document.getElementById('xpe-media'),sl=box.querySelectorAll('.eq-slide'),i=0,r=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
                if(!r)setInterval(function(){sl[i].classList.remove('is-active');i=(i+1)%sl.length;sl[i].classList.add('is-active')},4000);
            })();
            
