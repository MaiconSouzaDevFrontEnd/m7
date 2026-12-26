/* M7 - orcamento */
        // Lista de serviços para o orçamento rápido
        const quoteServicesList = [
            'Infraestrutura de Redes',
            'Roteadores',
            'Switches',
            'Firewall',
            'Suporte de TI',
            'Backup',
            'Servidor de Arquivos',
            'Manutenção / Upgrade de Computador',
            'Manutenção / Upgrade de Notebook',
            'Câmeras IP / CFTV',
            'Acesso às Câmeras pelo Celular',
            'Alarme Residencial',
            'Alarme Comercial',
            'Cerca Elétrica',
            'Concertina',
            'Motores para Portões',
            'Câmera IP Intelbras',
            'NVD Intelbras (Gravador de Vídeo em Rede)',
            'Motor Automatizador Basculante de Alta Performance',
            'Central de Alarme AMT 2018 E SMART Intelbras',
            'Câmeras Multi HD Intelbras',
            'Câmeras Wi-Fi Mibo Intelbras',
            'Software S.I.M. Play Intelbras',
            'Videoporteiro XPE 3200 Plus IP Intelbras',
            'Sensor IVP 7000 SMART EX Intelbras',
            'Racks de Parede Intelbras',
            'Roteador Intelbras',
            'Switch Gerenciável Intelbras',
            'Rack Fechado Enterprise 44U 1160mm',
            'Conexão Sem Fio (Par de Rádios Outdoor Intelbras)'
        ];

        let selectedQuoteServices = ['Infraestrutura de Redes'];

        // Renderiza checkboxes do orçamento
        function renderQuoteCheckboxes() {
            const container = document.getElementById('services-checkboxes');
            container.innerHTML = quoteServicesList.map(service => {
                const isSelected = selectedQuoteServices.includes(service);
                return `
                    <button type="button" data-service="${service}" aria-pressed="${isSelected}"
                            class="flex items-center gap-3 p-3.5 rounded-xl border text-left text-sm font-medium transition-all cursor-pointer ${
                                isSelected ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                            }">
                        <div class="w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                            isSelected ? 'bg-blue-600 text-white' : 'bg-white border border-slate-300'
                        }">
                            ${isSelected ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
                        </div>
                        <span>${service}</span>
                    </button>
                `;
            }).join('');
        }

        function toggleQuoteService(service) {
            if (selectedQuoteServices.includes(service)) {
                selectedQuoteServices = selectedQuoteServices.filter(s => s !== service);
            } else {
                selectedQuoteServices.push(service);
            }
            renderQuoteCheckboxes();
        }

        function addEquipmentToQuote(label) {
            if (!selectedQuoteServices.includes(label)) {
                selectedQuoteServices.push(label);
            }
            renderQuoteCheckboxes();
            const section = document.getElementById('orcamento');
            section.scrollIntoView({ behavior: 'smooth' });
        }

        function sendQuickQuote(e) {
            e.preventDefault();
            const clientName = document.getElementById('clientName').value.trim();
            const clientType = document.getElementById('clientType').value;
            const details = document.getElementById('details').value.trim();

            const servicesText = selectedQuoteServices.length > 0
                ? selectedQuoteServices.map(s => `• ${s}`).join('\n')
                : '• Orçamento Geral';

            const message = [
                `Olá Maicon! Vim pelo site da *M7 Tecnologia & Segurança* e gostaria de solicitar um orçamento.`,
                clientName ? `*Nome:* ${clientName}` : null,
                `*Local:* ${clientType}`,
                `\n*Serviços de interesse:*\n${servicesText}`,
                details ? `\n*Detalhes:* ${details}` : null
            ].filter(Boolean).join('\n');

            window.open(`https://wa.me/5516991780786?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
        }
