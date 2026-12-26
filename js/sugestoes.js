/* M7 - sugestoes */
    (function(){
        var m=document.getElementById('fb-modal'),t=document.getElementById('fb-tipo'),x=document.getElementById('fb-msg'),g=document.getElementById('fb-go'),er=document.getElementById('fb-err');
        function upd(){var txt=(x.value||'').trim().slice(0,600);g.href='https://wa.me/5516991780786?text='+encodeURIComponent('Olá Maicon! ['+t.value+'] '+txt+'\n\nPágina: '+location.origin+location.pathname)}
        document.getElementById('fb-open').addEventListener('click',function(){m.classList.remove('hidden');upd();x.focus()});
        document.getElementById('fb-x').addEventListener('click',function(){m.classList.add('hidden')});
        m.addEventListener('click',function(e){if(e.target===m)m.classList.add('hidden')});
        document.addEventListener('keydown',function(e){if(e.key==='Escape')m.classList.add('hidden')});
        t.addEventListener('change',upd);x.addEventListener('input',upd);
        g.addEventListener('click',function(e){if(!(x.value||'').trim()){e.preventDefault();er.textContent='Escreva uma mensagem antes de enviar.';x.focus()}else{er.textContent=''}});
    })();
    
