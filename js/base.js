/* M7 - base */
        // Inicialização
        document.addEventListener('DOMContentLoaded', () => {
            if (window.lucide) lucide.createIcons();
            renderEquipments('Todos');
            renderQuoteCheckboxes();
            loadContent();

            // Menu mobile toggle
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileLinks = document.querySelectorAll('.mobile-link');

            const setMenu = (open) => {
                mobileMenu.classList.toggle('hidden', !open);
                mobileMenuBtn.setAttribute('aria-expanded', String(open));
                mobileMenuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
            };

            mobileMenuBtn.addEventListener('click', () => {
                setMenu(mobileMenu.classList.contains('hidden'));
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', () => setMenu(false));
            });

            // Fecha o menu ao clicar/tocar fora dele, ao apertar Esc ou ao voltar para a tela grande
            document.addEventListener('pointerdown', (e) => {
                if (mobileMenu.classList.contains('hidden')) return;
                if (mobileMenu.contains(e.target) || mobileMenuBtn.contains(e.target)) return;
                setMenu(false);
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) { setMenu(false); mobileMenuBtn.focus(); }
            });
            window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

            // Seleção de serviços do orçamento (delegação de eventos)
            document.getElementById('services-checkboxes').addEventListener('click', (e) => {
                const btn = e.target.closest('button[data-service]');
                if (btn) toggleQuoteService(btn.dataset.service);
            });
        });
    
