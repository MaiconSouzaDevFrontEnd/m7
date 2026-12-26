/* M7 - suporte */
                    (function(){
                        var r=document.getElementById('sr-card'),sl=r.querySelectorAll('.sr-slide'),tx=r.querySelectorAll('.sr-text'),dt=r.querySelectorAll('.sr-dot'),i=0,t=null;
                        var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
                        function show(n){i=(n+sl.length)%sl.length;[sl,tx,dt].forEach(function(g){g.forEach(function(e,k){e.classList.toggle('is-active',k===i)})})}
                        function stop(){clearInterval(t);t=null} function start(){if(!red&&!t)t=setInterval(function(){show(i+1)},4000)}
                        dt.forEach(function(d,k){d.addEventListener('click',function(){show(k);stop();start()})});
                        r.addEventListener('mouseenter',stop);r.addEventListener('mouseleave',start);r.addEventListener('focusin',stop);r.addEventListener('focusout',start);
                        document.addEventListener('visibilitychange',function(){document.hidden?stop():start()});start();
                    })();
                    
