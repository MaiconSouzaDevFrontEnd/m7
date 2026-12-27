/* M7 - equipamentos */
        // Dados dos Equipamentos Intelbras e Motores
        const equipmentsData = [
            {
                id: 'camera-ip',
                category: 'Segurança',
                tag: 'Segurança & CFTV',
                title: 'Câmeras IP Intelbras',
                description: 'O futuro do monitoramento: melhor qualidade de imagem, inteligências que surpreendem e instalação mais simples do que parece. Do acessível ao superprofissional.',
                highlights: ['Full HD', 'Visão Noturna', 'App Mobile'],
                images: ['img/camera-ip-ambiente.webp', 'img/camera-ip-produto.webp'],
                quoteLabel: 'Câmera IP Intelbras'
            },
            {
                id: 'camera-multihd',
                category: 'Segurança',
                tag: 'Segurança & CFTV',
                title: 'Câmeras Multi HD®',
                description: 'Linha 4 em 1: instale e monitore com a tecnologia de sua escolha, com inteligências para profissionalizar o projeto.',
                highlights: ['HDCVI', 'AHD', 'HDTVI', 'Analógica'],
                images: ['img/camera-multihd.webp'],
                quoteLabel: 'Câmeras Multi HD Intelbras'
            },
            {
                id: 'camera-wifi',
                category: 'Segurança',
                tag: 'Segurança & CFTV',
                title: 'Câmeras Wi-Fi (linha Mibo)',
                description: 'Cuide da sua segurança dentro ou fora de casa, de qualquer lugar pelo smartphone: da instalação e gravação aos alertas de movimento.',
                highlights: ['Controle pelo celular', 'Alerta de movimento', 'Gravação'],
                images: ['img/camera-wifi.webp'],
                quoteLabel: 'Câmeras Wi-Fi Mibo Intelbras'
            },
            {
                id: 'simplay',
                category: 'Segurança',
                tag: 'Software de Monitoramento',
                title: 'Intelbras S.I.M. Play',
                description: 'Visualize as imagens de suas câmeras, ao vivo e sem complicações. Tudo em um software gratuito.',
                highlights: ['Software gratuito', 'Visualizações favoritas', 'Exporta em MP4'],
                images: ['img/simplay-notebook.webp', 'img/simplay-camera.webp', 'img/simplay-monitor.webp'],
                quoteLabel: 'Software S.I.M. Play Intelbras'
            },
            {
                id: 'nvd-intelbras',
                category: 'Segurança',
                tag: 'Armazenamento IP',
                title: 'NVD Intelbras (Gravador de Vídeo em Rede)',
                description: 'Central inteligente para gravação contínua das câmeras IP com alta capacidade de armazenamento, detecção de movimento e acesso remoto.',
                highlights: ['Gravação 24/7', 'Gestão IP', 'Backup Seguro'],
                image: 'img/produto-nvd.webp',
                quoteLabel: 'NVD Intelbras (Gravador de Vídeo em Rede)'
            },
            {
                id: 'xpe-3200-plus',
                category: 'Segurança',
                tag: 'Controle de Acesso',
                title: 'XPE 3200 Plus IP',
                description: 'Videoporteiro com reconhecimento facial e QR Code.',
                highlights: ['Reconhecimento facial', 'QR Code', 'Videoporteiro IP'],
                images: ['img/xpe-3200-frontal.webp', 'img/xpe-3200-perspectiva.webp'],
                quoteLabel: 'Videoporteiro XPE 3200 Plus IP Intelbras'
            },
            {
                id: 'motor_basculante',
                category: 'Segurança',
                tag: 'Automação de Portões',
                title: 'Motor Automatizador Basculante de Alta Performance',
                description: 'Abertura rápida, silenciosa e segura para portões basculantes residenciais e comerciais, com central eletrônica inteligente, fim de curso preciso e controles anticlonagem.',
                highlights: ['Abertura rápida', 'Destravamento manual', 'Central com rampa suave'],
                image: 'img/produto-motor-basculante.webp' ,
                quoteLabel: 'Motor Automatizador Basculante de Alta Performance'
            },
            {
                id: 'amt-2018-e-smart',
                category: 'Segurança',
                tag: 'Central de alarme monitorada',
                title: 'AMT 2018 E SMART',
                description: 'A central AMT 2018 E Smart agora conta com supervisionamento dos dispositivos sem fio, tornando a solução ainda mais segura.',
                highlights: ['Sistema Smart', 'Monitorada', 'Supervisão sem fio'],
                image: 'img/produto-amt-2018-e-smart.webp',
                quoteLabel: 'Central de Alarme AMT 2018 E SMART Intelbras'
            },
            {
                id: 'ivp-7000-smart-ex',
                category: 'Segurança',
                tag: 'Alarmes',
                title: 'IVP 7000 SMART EX',
                description: 'Sensor infravermelho sem fio externo.',
                highlights: ['Infravermelho', 'Sem fio', 'Uso externo'],
                images: ['img/ivp-7000-ambiente.webp', 'img/ivp-7000-produto.webp'],
                quoteLabel: 'Sensor IVP 7000 SMART EX Intelbras'
            },
            {
                id: 'roteador-intelbras',
                category: 'Redes',
                tag: 'Conectividade Wi-Fi',
                title: 'Roteador Intelbras',
                description: 'Sinal Wi-Fi estável e de alto alcance para escritórios e residências, suportando múltiplos dispositivos conectados sem quedas.',
                highlights: ['Alta Velocidade', 'Sinal Estável', 'Controle de Banda'],
                image: 'img/produto-roteador.webp',
                quoteLabel: 'Roteador Intelbras'
            },
            {
                id: 'switch-gerenciavel',
                category: 'Redes',
                tag: 'Infraestrutura de Rede',
                title: 'Switch Gerenciável',
                description: 'Tráfego de dados profissional com segmentação por VLANs, portas Gigabit e priorização inteligente para empresas e racks estruturados.',
                highlights: ['Portas Gigabit', 'Gestão VLAN', 'Padrão Rack'],
                image: 'img/produto-switch-gerenciavel.webp' ,
                quoteLabel: 'Switch Gerenciável Intelbras'
            },
            {
                id: 'rack-parede',
                category: 'Redes',
                tag: 'Infraestrutura',
                title: 'Racks de Parede',
                description: 'Proteja seus equipamentos e otimize a área útil utilizando os racks de parede montados e desmontados.',
                highlights: ['Montados ou desmontados', 'Protege equipamentos', 'Otimiza espaço'],
                images: ['img/rack-parede.webp'],
                quoteLabel: 'Racks de Parede Intelbras'
            },
            {
                id: 'rack-enterprise',
                category: 'Redes',
                tag: 'Data Center & Racks',
                title: 'Rack Fechado Enterprise 44U 1160mm',
                description: 'O Rack Fechado Enterprise (RFE) é ideal para DataCenters, oferecendo robustez e maior profundidade para acomodar servidores.',
                highlights: ['44U', '1160 mm de profundidade', 'Ideal p/ DataCenter'],
                image: 'img/produto-rack-44u.webp',
                quoteLabel: 'Rack Fechado Enterprise 44U 1160mm'
            },
            {
                id: 'radios-outdoor',
                category: 'Redes',
                tag: 'Enlace Ponto a Ponto',
                title: 'Conexão Sem Fio (Par de Rádios Outdoor)',
                description: 'Interliga matriz e filial, galpões ou câmeras remotas a longa distância sem precisar passar cabos, usando dois rádios externos.',
                highlights: ['Longa Distância', 'Sem Cabos', 'Uso Externo (IP65)'],
                image: 'img/produto-radios-outdoor.webp',
                quoteLabel: 'Conexão Sem Fio (Par de Rádios Outdoor Intelbras)'
            }
        ];

        // Mídia do card: uma foto, ou um bloco de fotos do mesmo tipo que alterna a cada 4s
        function equipmentMedia(item) {
            const badge = `<span class="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 shadow-sm">${item.tag}</span>`;
            if (item.images && item.images.length) {
                const multi = item.images.length > 1;
                const slides = item.images.map((src, i) => `<img src="${src}" alt="${item.title} (foto ${i + 1} de ${item.images.length})" width="640" height="366" loading="lazy" decoding="async" class="eq-slide absolute inset-0 w-full h-full object-contain${i === 0 ? ' is-active' : ''}">`).join('');
                const dots = multi ? `<div class="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-white/70 backdrop-blur-sm">${item.images.map((_, i) => `<button type="button" class="eq-dot${i === 0 ? ' is-active' : ''}" aria-label="Ver foto ${i + 1} de ${item.images.length}"></button>`).join('')}</div>` : '';
                return `<div class="eq-media relative h-56 bg-white border-b border-slate-100 overflow-hidden"${multi ? ' data-multi="1" role="group" aria-roledescription="carrossel" aria-label="Fotos de ' + item.title + '"' : ''}>${slides}${dots}</div>`;
            }
            return `<div class="relative bg-white h-56 p-6 flex items-center justify-center border-b border-slate-100 overflow-hidden"><img src="${item.image}" alt="${item.title}" width="400" height="300" loading="lazy" decoding="async" class="max-h-40 max-w-full object-contain transition-transform duration-300 group-hover:scale-105" onerror="this.onerror=null;this.src='https://placehold.co/400x300/f8fafc/0f172a?text=M7+Tecnologia'"></div>`;
        }

        // Alterna as fotos dos blocos a cada 4 segundos (pausa com mouse/foco; sem autoplay se o usuário reduz animações)
        let eqTimers = [];
        function initEquipmentCarousels(grid) {
            eqTimers.forEach(clearInterval); eqTimers = [];
            const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            grid.querySelectorAll('.eq-media[data-multi]').forEach(box => {
                const slides = [...box.querySelectorAll('.eq-slide')], dots = [...box.querySelectorAll('.eq-dot')];
                let cur = 0, timer = null;
                const show = n => {
                    cur = (n + slides.length) % slides.length;
                    slides.forEach((el, i) => el.classList.toggle('is-active', i === cur));
                    dots.forEach((d, i) => { d.classList.toggle('is-active', i === cur); d.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
                };
                const stop = () => { clearInterval(timer); timer = null; };
                const start = () => { if (reduce || timer) return; timer = setInterval(() => show(cur + 1), 4000); eqTimers.push(timer); };
                dots.forEach((d, i) => d.addEventListener('click', () => { show(i); stop(); start(); }));
                box.addEventListener('mouseenter', stop); box.addEventListener('mouseleave', start);
                box.addEventListener('focusin', stop); box.addEventListener('focusout', start);
                start();
            });
        }


        // ---- Conteúdo editável pelo admin (equipamentos e controle de acesso). Tudo vindo do banco é escapado/validado.
        const M7_SB = { u: window.M7_CONF.url, k: window.M7_CONF.key };
        const escH = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
        const unescH = (v) => String(v || "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
        function safeImg(u) { u = String(u || "").trim(); if (/^img\/[A-Za-z0-9._-]{1,120}$/.test(u)) return u; try { const x = new URL(u); if (x.protocol === "https:") return x.href; } catch (e) {} return ""; }
        function mapEq(r) {
            const imgs = (Array.isArray(r.imagens) ? r.imagens : []).map(safeImg).filter(Boolean).slice(0, 8);
            return { id: String(r.id), category: r.categoria === "Redes" ? "Redes" : "Segurança", tag: escH(r.tag), title: escH(r.titulo), raw: String(r.titulo || ""), description: escH(r.descricao),
                highlights: (Array.isArray(r.destaques) ? r.destaques : []).map((h) => escH(String(h).slice(0, 40))).slice(0, 8),
                images: imgs.length ? imgs.map(escH) : ["img/logo-m7.svg"], quoteLabel: String(r.quote_label || r.titulo || "").replace(/[<>&"'`]/g, "").slice(0, 120) };
        }
        function acessoCard(it) {
            const multi = it.images.length > 1;
            const slides = it.images.map((s, i) => `<img src="${s}" alt="${it.title} (foto ${i + 1} de ${it.images.length})" width="640" height="366" loading="lazy" decoding="async" class="eq-slide absolute inset-0 w-full h-full object-contain${i === 0 ? " is-active" : ""}">`).join("");
            const dots = multi ? `<div class="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-white/70 backdrop-blur-sm">${it.images.map((_, i) => `<button type="button" class="eq-dot${i === 0 ? " is-active" : ""}" aria-label="Ver foto ${i + 1} de ${it.images.length}"></button>`).join("")}</div>` : "";
            const wa = "https://wa.me/5516991780786?text=" + encodeURIComponent("Olá Maicon! Gostaria de orçamento de " + it.raw + ".");
            return `<article class="m7-card rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col"><div class="eq-media relative h-64 bg-white border-b border-slate-100"${multi ? ' data-multi="1"' : ""}>${slides}${dots}</div><div class="p-6 flex flex-col flex-1"><span class="text-blue-600 font-mono text-[11px] font-bold uppercase">${it.tag}</span><h3 class="font-display font-extrabold text-xl text-slate-900 mt-1 mb-2">${it.title}</h3><p class="text-slate-600 text-sm mb-5">${it.description}</p>${it.highlights.length ? `<div class="flex flex-wrap gap-2 mb-5">${it.highlights.map((h) => `<span class="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-lg">${h}</span>`).join("")}</div>` : ""}<div class="mt-auto"><a href="${wa}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 bg-whatsapp-500 hover:bg-whatsapp-600 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all hover:-translate-y-0.5">Orçamento de ${it.title}</a></div></div></article>`;
        }
        async function loadContent() {
            try {
                const r = await fetch(M7_SB.u + "/rest/v1/equipamentos?select=*&ativo=eq.true&order=ordem.asc,atualizado_em.asc", { headers: { apikey: M7_SB.k, Authorization: "Bearer " + M7_SB.k } });
                if (!r.ok) return;
                const rows = await r.json(); if (!Array.isArray(rows) || !rows.length) return;
                const eq = rows.filter((x) => x.secao !== "acesso").map(mapEq), ac = rows.filter((x) => x.secao !== "equipamentos").map(mapEq);
                if (eq.length) {
                    equipmentsData.length = 0; eq.forEach((x) => equipmentsData.push(x));
                    eq.forEach((x) => { if (x.quoteLabel && quoteServicesList.indexOf(x.quoteLabel) < 0) quoteServicesList.push(x.quoteLabel); });
                    renderEquipments("Todos"); renderQuoteCheckboxes();
                }
                if (ac.length) {
                    const g = document.getElementById("acesso-grid");
                    if (g) { g.innerHTML = ac.map(acessoCard).join(""); initEquipmentCarousels(document); }
                }
            } catch (e) { /* mantém o conteúdo padrão do site */ }
        }

        // Renderiza os cards de equipamentos
        function renderEquipments(filter = 'Todos') {
            const grid = document.getElementById('equipments-grid');
            const filtered = filter === 'Todos' 
                ? equipmentsData 
                : equipmentsData.filter(item => item.category === filter);

            grid.innerHTML = filtered.map(item => `
                <div class="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-slate-200/90 transition-all duration-300 flex flex-col justify-between">
                    <div>
                        ${equipmentMedia(item)}

                        <div class="p-6 pb-4">
                            <span class="inline-flex items-center text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 mb-2.5">${item.tag}</span>
                            <h3 class="font-extrabold text-lg sm:text-xl text-slate-900 mb-2.5 leading-snug">${item.title}</h3>
                            <p class="text-slate-600 text-sm leading-relaxed mb-5">${item.description}</p>
                            <div class="flex flex-wrap gap-2 mb-4">
                                ${item.highlights.map(h => `
                                    <span class="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-blue-600 shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                        ${h}
                                    </span>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-2.5">
                        <a href="https://wa.me/5516991780786?text=${encodeURIComponent(`Olá Maicon! Gostaria de cotação para: *${item.title}*.`)}" 
                           target="_blank" rel="noopener noreferrer"
                           class="flex-1 inline-flex items-center justify-center gap-2 bg-whatsapp-500 hover:bg-whatsapp-600 text-slate-950 font-bold text-xs sm:text-sm py-3 px-4 rounded-xl shadow-sm transition-all">
                            <i data-lucide="message-circle" class="w-4 h-4 fill-slate-950 shrink-0"></i>
                            <span>Cotar no WhatsApp</span>
                        </a>

                        <button type="button" data-add-quote="${item.id}"
                                class="inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs py-3 px-3.5 rounded-xl transition-colors cursor-pointer"
                                title="Incluir na solicitação de orçamento">
                            <span>Incluir no Orçamento</span>
                        </button>
                    </div>
                </div>
            `).join('');

            grid.querySelectorAll('button[data-add-quote]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const item = equipmentsData.find(i => i.id === btn.dataset.addQuote);
                    if (item) addEquipmentToQuote(item.quoteLabel);
                });
            });

            initEquipmentCarousels(grid);
            if (window.lucide) lucide.createIcons();
        }

        // Filtro de equipamentos
        function filterEquipments(category) {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                if(btn.dataset.filter === category) {
                    btn.className = "filter-btn px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-blue-600 text-white shadow-md transition-all cursor-pointer";
                } else {
                    btn.className = "filter-btn px-4 py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-blue-600 transition-all cursor-pointer";
                }
            });
            renderEquipments(category);
        }
