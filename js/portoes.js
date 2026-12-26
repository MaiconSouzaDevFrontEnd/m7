/* M7 - portoes */
            (function(){
                var box=document.getElementById('pt-box'),sl=box.querySelectorAll('.pt-slide'),tb=document.querySelectorAll('.pt-tab'),cap=document.getElementById('pt-cap'),cta=document.getElementById('pt-cta'),i=0,t=null;
                var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
                function show(n){i=(n+sl.length)%sl.length;sl.forEach(function(e,k){e.classList.toggle('is-active',k===i)});tb.forEach(function(e,k){e.classList.toggle('is-active',k===i);e.setAttribute('aria-selected',k===i?'true':'false')});cap.textContent=tb[i].dataset.name;cta.href=tb[i].dataset.msg}
                function stop(){clearInterval(t);t=null} function start(){if(!red&&!t)t=setInterval(function(){show(i+1)},4000)}
                tb.forEach(function(b,k){b.addEventListener('click',function(){show(k);stop();start()})});
                var sec=document.getElementById('portoes');sec.addEventListener('mouseenter',stop);sec.addEventListener('mouseleave',start);sec.addEventListener('focusin',stop);sec.addEventListener('focusout',start);
                document.addEventListener('visibilitychange',function(){document.hidden?stop():start()});start();
            })();
            
