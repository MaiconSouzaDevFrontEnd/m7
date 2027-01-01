/* M7 - loja */
    // Catálogo de preços: lê os produtos do Supabase (editados pelo admin-m7.html)
    (function () {
        // PREENCHA com os dados do Supabase (Project Settings → API). A chave anon é pública por natureza.
        var SB_URL = window.M7_CONF.url, SB_KEY = window.M7_CONF.key;
        var NUM = "5516991780786", items = [], cats = [], cur = "all", wa = NUM;
        var $ = function (i) { return document.getElementById(i); };
        var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
        var brl = function (n) { return Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); };
        var PH = "https://placehold.co/600x450/f8fafc/0f172a?text=M7+Tecnologia";

        var cart = {}, q = "", sortBy = "rel", PMIN = 50, PMAX = 12, PMODE = "auto", PFIX = 1, grp = "all";
        function parc(v) { if (PMODE === "avista") return 1; if (PMODE === "fixo") return PFIX; return Math.max(1, Math.min(PMAX, Math.floor((v || 0) / PMIN))); }
        function parcTxt(v) { var n = parc(v); return n > 1 ? "em até " + n + "x no cartão · Pix · boleto" : "Pix, boleto ou cartão à vista"; }
        function qty(id) { return cart[id] || 0; }
        function setQty(id, n) { n = Math.max(0, Math.min(20, n)); if (n) cart[id] = n; else delete cart[id]; }
        function nz(x) { return String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
        function safeUrl(u, https) { try { var x = new URL(u, location.href); if (x.protocol === "https:" || (!https && x.protocol === "http:")) return x.href; } catch (e) {} return ""; }
        function mk(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
        var STEP = 'w-9 h-9 text-lg font-bold text-blue-700 hover:bg-blue-50';

        var IC = {
            cart: '<svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',
            trash: '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M10 11v6M14 11v6"/></svg>'
        };
        function buyBlock(p) {
            var n = qty(p.id), pr = p.price > 0;
            if (n === 0) return '<button type="button" data-act="add" class="mt-2.5 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl font-bold text-[13px] sm:text-sm bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-sm transition-colors">' + IC.cart + '<span class="sm:hidden">' + (pr ? "Adicionar" : "Orçar") + '</span><span class="hidden sm:inline">' + (pr ? "Adicionar ao carrinho" : "Adicionar ao orçamento") + "</span></button>";
            return '<div class="mt-2.5 flex items-center gap-2"><div class="flex flex-1 items-center justify-between border-2 border-blue-600 rounded-xl overflow-hidden"><button type="button" data-act="dec" aria-label="Diminuir quantidade" class="w-10 h-10 text-lg font-bold text-blue-700 hover:bg-blue-50 active:bg-blue-100">−</button><span class="font-bold text-slate-900" aria-live="polite">' + n + '</span><button type="button" data-act="inc" aria-label="Aumentar quantidade" class="w-10 h-10 text-lg font-bold text-blue-700 hover:bg-blue-50 active:bg-blue-100">+</button></div>' +
                '<button type="button" data-act="rm" aria-label="Remover do carrinho" title="Remover" class="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-xl border-2 border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-300 transition-colors">' + IC.trash + "</button></div>" +
                (pr ? '<div class="mt-1.5 text-[11px] sm:text-xs text-slate-500">' + n + " × " + brl(p.price) + " = <b class=\"text-slate-800\">" + brl(p.price * n) + "</b></div>" : "");
        }
        function card(p) {
            var im = p.imgs && p.imgs.length ? p.imgs : [PH], n = qty(p.id), pr = p.price > 0;
            return '<article data-id="' + esc(p.id) + '" class="group bg-white rounded-2xl overflow-hidden border ' + (n ? "border-blue-500 ring-2 ring-blue-100" : "border-slate-200") + ' shadow-sm hover:shadow-xl transition-shadow flex flex-col">' +
                '<div class="relative bg-slate-50"><div class="cat-car flex overflow-x-auto snap-x snap-mandatory">' +
                im.map(function (s) { return '<img src="' + esc(s) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" class="w-full shrink-0 snap-center aspect-[4/3] object-cover">'; }).join("") + "</div>" +
                (im.length > 1 ? '<button type="button" data-d="-1" aria-label="Foto anterior" class="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900/60 text-white text-lg leading-none">‹</button><button type="button" data-d="1" aria-label="Próxima foto" class="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900/60 text-white text-lg leading-none">›</button>' : "") + "</div>" +
                '<div class="p-2.5 sm:p-4 flex flex-col flex-1 gap-1">' +
                (p.catName ? '<span class="self-start max-w-full truncate text-[9px] sm:text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">' + esc(p.catName) + "</span>" : "") +
                '<h3 class="font-bold text-[13px] sm:text-base text-slate-900 leading-snug line-clamp-2 sm:min-h-[2.6em]">' + esc(p.name) + "</h3>" +
                '<div class="mt-auto pt-1.5"><div class="text-lg sm:text-2xl font-extrabold text-slate-900 leading-none">' + (pr ? brl(p.price) : "Consulte") + "</div>" +
                (pr ? '<div class="mt-0.5 text-[10px] sm:text-xs text-green-700 font-semibold leading-snug">' + parcTxt(p.price) + "</div>" : '<div class="mt-0.5 text-[11px] text-slate-500">Valor sob consulta</div>') +
                '<button type="button" data-act="det" class="mt-1 inline-flex items-center min-h-[32px] text-xs font-bold text-blue-700 hover:text-blue-900 underline underline-offset-2">CLIQUE PARA VER DETALHES</button>' + buyBlock(p) + "</div></div></article>";
        }

        function render() {
            window.M7_ITEMS = items;
            // Departamentos (grupos) e divisões: Grupo > Divisão > Produto
            var ci = {}, gname = {}, gorder = [];
            cats.forEach(function (c, k) { ci[c.id] = k; var g = (c.grupo || "").trim() || "Outros"; gname[c.id] = g; if (gorder.indexOf(g) < 0) gorder.push(g); });
            var gOf = function (p) { return p.cat && gname[p.cat] ? gname[p.cat] : "Outros"; };
            var groups = gorder.filter(function (g) { return items.some(function (p) { return gOf(p) === g; }); });
            if (items.some(function (p) { return gOf(p) === "Outros"; }) && groups.indexOf("Outros") < 0) groups.push("Outros");
            if (grp !== "all" && groups.indexOf(grp) < 0) grp = "all";
            var multi = groups.length > 1, inGrp = function (p) { return grp === "all" || gOf(p) === grp; };
            var tabs = cats.filter(function (c) { return (grp === "all" || gname[c.id] === grp) && items.some(function (p) { return p.cat === c.id; }); }).map(function (c) { return [c.id, c.nome]; });
            if (tabs.length && items.some(function (p) { return !ci.hasOwnProperty(p.cat) && inGrp(p); })) tabs.push(["none", "Outros"]);
            if (cur !== "all" && !tabs.some(function (t) { return t[0] === cur; })) cur = "all";
            var shown = items.filter(function (p) { return inGrp(p) && (cur === "all" || (p.cat || "none") === cur) && (!q || nz(p.name + " " + p.desc + " " + p.catName + " " + gOf(p)).indexOf(nz(q)) > -1); });
            var gi = function (p) { var k = groups.indexOf(gOf(p)); return k < 0 ? 99 : k; }, ck = function (p) { return gi(p) * 1000 + (ci[p.cat] === undefined ? 999 : ci[p.cat]); };
            if (sortBy === "rel") shown.sort(function (a, b) { return ck(a) - ck(b); });
            else if (sortBy === "az") shown.sort(function (a, b) { return a.name.localeCompare(b.name, "pt-BR"); });
            else shown.sort(function (a, b) { var x = a.price > 0 ? a.price : 1e12, y = b.price > 0 ? b.price : 1e12; return sortBy === "menor" ? x - y : (b.price || 0) - (a.price || 0); });
            $("cat-groups").classList.toggle("hidden", !multi);
            $("cat-groups").innerHTML = multi ? [["all", "Todos", items.length]].concat(groups.map(function (g) { return [g, g, items.filter(function (p) { return gOf(p) === g; }).length]; })).map(function (t) {
                var on = grp === t[0];
                return '<button type="button" data-gf="' + esc(t[0]) + '" aria-pressed="' + on + '" class="shrink-0 inline-flex items-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-extrabold border-2 transition-colors ' + (on ? "bg-slate-900 border-slate-900 text-white" : "bg-white border-slate-300 text-slate-800 hover:border-slate-500") + '">' + esc(t[1]) + '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full ' + (on ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600") + '">' + t[2] + "</span></button>";
            }).join("") : "";
            $("cat-chips").classList.toggle("hidden", !tabs.length);
            $("cat-chips").innerHTML = tabs.length ? [["all", "Todas as divisões"]].concat(tabs).map(function (t) { var on = cur === t[0]; return '<button type="button" data-cf="' + esc(t[0]) + '" aria-pressed="' + on + '" class="px-4 min-h-[36px] rounded-full text-sm font-bold border-2 transition-colors ' + (on ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-slate-300 text-slate-700 hover:border-blue-500") + '">' + esc(t[1]) + "</button>"; }).join("") : "";
            $("cat-count").textContent = shown.length + (shown.length === 1 ? " produto" : " produtos");
            var blocks = cur === "all" && sortBy === "rel" && !q && (tabs.length || multi), lastC = "~", lastG = "~", html = "";
            shown.forEach(function (p) {
                if (blocks && multi && grp === "all" && gOf(p) !== lastG) {
                    lastG = gOf(p); lastC = "~";
                    html += '<h2 class="col-span-full mt-6 first:mt-0 pb-2 border-b-2 border-slate-900 text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-900">' + esc(lastG) + "</h2>";
                }
                if (blocks && (p.cat || "none") !== lastC) {
                    lastC = p.cat || "none";
                    var n = shown.filter(function (x) { return (x.cat || "none") === lastC && gOf(x) === gOf(p); }).length;
                    html += '<h3 class="col-span-full flex items-center gap-3 mt-3 first:mt-0 text-base sm:text-lg font-extrabold text-slate-800"><span class="w-1.5 h-5 rounded bg-blue-600"></span>' + esc(p.catName || "Outros") + '<span class="text-sm font-semibold text-slate-500">(' + n + ")</span></h3>";
                }
                html += card(p);
            });
            $("cat-grid").innerHTML = html || '<p class="col-span-full text-center text-slate-500 py-10">Nenhum produto encontrado. Tente outra busca ou fale com a M7 pelo WhatsApp.</p>';
            var its = items.filter(function (p) { return qty(p.id) > 0; }), un = its.reduce(function (a, p) { return a + qty(p.id); }, 0);
            $("cat-bar").classList.toggle("hidden", !its.length); document.body.classList.toggle("has-cart", its.length > 0);
            $("cat-cnt").textContent = "Carrinho: " + un + (un === 1 ? " unidade" : " unidades") + " · " + its.length + (its.length === 1 ? " produto" : " produtos");
            var t = its.reduce(function (a, p) { return a + (p.price || 0) * qty(p.id); }, 0);
            $("cat-tot").textContent = t > 0 ? "Subtotal: " + brl(t) : "";
            var msg = "Olá Maicon! Gostaria de cotação dos itens do carrinho da loja:\n" +
                its.map(function (p) { return "• " + qty(p.id) + "× " + p.name + (p.price > 0 ? " – " + brl(p.price) + " cada" : ""); }).join("\n") +
                (t > 0 ? "\nSubtotal: " + brl(t) : "");
            $("cat-wa").href = "https://wa.me/" + String(wa).replace(/\D/g, "") + "?text=" + encodeURIComponent(msg);
        }

        // Pequenos banners de propaganda da loja (cadastrados e configurados no admin; imagem ou vídeo SEM áudio)
        var bannerList = null;
        function mkVideo(src, poster, alt) {
            var v = document.createElement("video"); v.className = "w-full h-full object-cover";
            v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = "metadata"; v.disablePictureInPicture = true;
            v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("controlslist", "nodownload noremoteplayback"); v.setAttribute("aria-label", alt || "Vídeo de anúncio");
            if (poster) v.poster = poster; v.src = src;
            if (!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) { v.autoplay = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
            return v;
        }
        function renderBanners(list) {
            var C = window.M7_CFG || {}, T = window.M7_TXT || {}, box = $("cat-banners"); box.textContent = "";
            var wl = "https://wa.me/" + NUM + "?text=" + encodeURIComponent("Olá Maicon! Tenho interesse em anunciar na loja da M7.");
            var has = Array.isArray(list) && list.length;
            var arr = has ? list : (C.loja_convite_visivel === "false" ? [] : [
                { titulo: T["loja.convite1.titulo"] || "Anuncie aqui", texto: T["loja.convite1.texto"] || "Seu banner na loja da M7", link: wl, ph: 1 },
                { titulo: T["loja.convite2.titulo"] || "Espaço para promoção", texto: T["loja.convite2.texto"] || "Divulgue sua marca para quem compra tecnologia", link: wl, ph: 1 }]);
            arr = arr.slice(0, 3);
            box.classList.toggle("hidden", C.loja_banners_visivel === "false" || !arr.length);
            var h = parseInt(C.loja_banners_altura, 10); box.style.setProperty("--lb-h", (h >= 64 && h <= 240 ? h : 112) + "px");
            arr.forEach(function (a) {
                var link = safeUrl(a.link, false), img = safeUrl(a.imagem_url, true), vid = safeUrl(a.video_url, true), el = link ? mk("a") : mk("div");
                el.className = "lb-h relative block rounded-2xl overflow-hidden border " + (a.ph ? "border-dashed border-slate-300 bg-white" : "border-slate-200 bg-slate-900");
                if (link) { el.href = link; el.target = "_blank"; el.rel = "sponsored noopener noreferrer"; }
                if (vid) el.appendChild(mkVideo(vid, img, a.titulo));
                else if (img) { var im = mk("img", "w-full h-full object-cover"); im.src = img; im.alt = a.titulo || "Anúncio"; im.loading = "lazy"; im.decoding = "async"; el.appendChild(im); }
                else { var w = mk("div", "h-full flex flex-col justify-center px-4 sm:px-5"); w.appendChild(mk("p", "font-mono text-[10px] font-bold uppercase tracking-wider " + (a.ph ? "text-slate-400" : "text-cyan-300"), a.ph ? "Publicidade" : "Anúncio")); w.appendChild(mk("p", "font-extrabold text-base sm:text-lg leading-tight " + (a.ph ? "text-slate-700" : "text-white"), a.titulo || "")); if (a.texto) w.appendChild(mk("p", "text-xs mt-0.5 " + (a.ph ? "text-slate-500" : "text-slate-300"), a.texto)); el.appendChild(w); }
                box.appendChild(el);
            });
        }
        document.addEventListener("m7config", function () { if (bannerList !== null) renderBanners(bannerList); });

        $("cat-groups").addEventListener("click", function (e) { var b = e.target.closest("[data-gf]"); if (b) { grp = b.dataset.gf; cur = "all"; render(); } });
        $("cat-chips").addEventListener("click", function (e) { var b = e.target.closest("[data-cf]"); if (b) { cur = b.dataset.cf; render(); } });

        // ---- Detalhes do produto, compartilhar e link direto (?p=ID)
        var pmId = null, pmFocus = null, zoomFocus = null;
        function pmUrl(id) { return location.origin + location.pathname + "?p=" + encodeURIComponent(id) + "#catalogo"; }
        function pmText(p) { return p.name + (p.price > 0 ? " — " + brl(p.price) : "") + "\nM7 Tecnologia & Segurança · Ribeirão Preto"; }
        function pmBuyRender() { var p = items.filter(function (x) { return x.id === pmId; })[0]; if (p) $("pm-buy").innerHTML = buyBlock(p); }
        function openProd(id) {
            var p = items.filter(function (x) { return x.id === id; })[0]; if (!p) return;
            pmId = id; pmFocus = document.activeElement;
            var imgs = p.imgs && p.imgs.length ? p.imgs : [PH], car = $("pm-car"), th = $("pm-thumbs"); car.textContent = ""; th.textContent = "";
            imgs.forEach(function (u, k) {
                var trigger = mk("button", "relative inline-flex w-full shrink-0 snap-center aspect-[4/3] cursor-zoom-in border-0 bg-white p-0"); trigger.type = "button"; trigger.setAttribute("aria-label", "Ampliar foto " + (k + 1) + " de " + imgs.length + " de " + p.name); trigger.setAttribute("aria-haspopup", "dialog");
                var im = mk("img", "w-full h-full object-contain"); im.src = u; im.alt = ""; im.decoding = "async"; trigger.appendChild(im);
                trigger.appendChild(mk("span", "absolute bottom-2 right-2 rounded-lg bg-slate-900/75 px-2.5 py-1.5 text-xs font-semibold text-white", "Ampliar imagem"));
                trigger.addEventListener("click", function () { openZoom(u, p.name + " (foto " + (k + 1) + " de " + imgs.length + ")", trigger); });
                car.appendChild(trigger);
                if (imgs.length > 1) { var b = mk("button", "shrink-0 w-14 h-14 rounded-lg border-2 border-slate-200 overflow-hidden bg-white"); b.type = "button"; b.setAttribute("aria-label", "Ver foto " + (k + 1)); var t = mk("img", "w-full h-full object-cover"); t.src = u; t.alt = ""; b.appendChild(t); b.addEventListener("click", function () { car.scrollTo({ left: car.clientWidth * k, behavior: "smooth" }); }); th.appendChild(b); }
            });
            $("pm-prev").classList.toggle("hidden", imgs.length < 2); $("pm-next").classList.toggle("hidden", imgs.length < 2); car.scrollLeft = 0;
            $("pm-cat").textContent = p.catName || ""; $("pm-cat").classList.toggle("hidden", !p.catName);
            $("pm-title").textContent = p.name; $("pm-price").textContent = p.price > 0 ? brl(p.price) : "Consulte";
            $("pm-parc").textContent = p.price > 0 ? parcTxt(p.price) : "Valor sob consulta";
            $("pm-desc").textContent = p.desc || ""; $("pm-desc").classList.toggle("hidden", !p.desc);
            $("pm-wa").href = "https://wa.me/" + String(wa).replace(/\D/g, "") + "?text=" + encodeURIComponent("Olá Maicon! Tenho interesse em: " + p.name + (p.price > 0 ? " (" + brl(p.price) + ")" : "") + "\n" + pmUrl(id));
            $("pm-msg").textContent = ""; pmBuyRender();
            $("prod-modal").classList.remove("hidden"); document.body.style.overflow = "hidden"; $("pm-x").focus();
            try { history.replaceState(null, "", "?p=" + encodeURIComponent(id) + "#catalogo"); } catch (e) {}
            if (window.lucide) lucide.createIcons();
        }
        function openZoom(src, alt, trigger) {
            zoomFocus = trigger;
            $("pm-zoom-img").src = src; $("pm-zoom-img").alt = alt;
            $("pm-image-zoom").classList.remove("hidden"); $("pm-zoom-x").focus();
        }
        function closeZoom() {
            if ($("pm-image-zoom").classList.contains("hidden")) return;
            $("pm-image-zoom").classList.add("hidden"); $("pm-zoom-img").removeAttribute("src");
            if (zoomFocus && zoomFocus.focus) zoomFocus.focus();
            zoomFocus = null;
        }
        function closeProd() {
            if ($("prod-modal").classList.contains("hidden")) return;
            closeZoom();
            $("prod-modal").classList.add("hidden"); document.body.style.overflow = ""; pmId = null;
            try { history.replaceState(null, "", location.pathname + "#catalogo"); } catch (e) {}
            if (pmFocus && pmFocus.focus) pmFocus.focus();
        }
        $("pm-x").addEventListener("click", closeProd);
        $("pm-wrap").addEventListener("click", function (e) { var inside = e.composedPath ? e.composedPath().indexOf($("pm-box")) > -1 : !!e.target.closest("#pm-box"); if (!inside) closeProd(); });
        $("pm-zoom-x").addEventListener("click", closeZoom);
        $("pm-image-zoom").addEventListener("click", function (e) { if (e.target === $("pm-image-zoom")) closeZoom(); });
        document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (!$("pm-image-zoom").classList.contains("hidden")) closeZoom(); else closeProd(); } });
        $("pm-prev").addEventListener("click", function () { $("pm-car").scrollBy({ left: -$("pm-car").clientWidth, behavior: "smooth" }); });
        $("pm-next").addEventListener("click", function () { $("pm-car").scrollBy({ left: $("pm-car").clientWidth, behavior: "smooth" }); });
        $("pm-buy").addEventListener("click", function (e) {
            var a = e.target.closest("[data-act]"); if (!a || !pmId) return; var n = qty(pmId);
            if (a.dataset.act === "add") setQty(pmId, 1); else if (a.dataset.act === "inc") setQty(pmId, n + 1); else if (a.dataset.act === "dec") setQty(pmId, n - 1); else if (a.dataset.act === "rm") setQty(pmId, 0);
            render(); pmBuyRender();
        });
        function pmFallback(p) { window.open("https://wa.me/?text=" + encodeURIComponent(pmText(p) + "\n" + pmUrl(p.id)), "_blank", "noopener"); }
        $("pm-copy").addEventListener("click", function () {
            var u = pmUrl(pmId), ok = function () { $("pm-msg").textContent = "Link copiado!"; };
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok).catch(function () { $("pm-msg").textContent = u; }); else $("pm-msg").textContent = u;
        });
        $("pm-share").addEventListener("click", async function () {
            var p = items.filter(function (x) { return x.id === pmId; })[0]; if (!p) return;
            var data = { title: p.name, text: pmText(p) + "\n" + pmUrl(p.id) };
            try {
                var u = p.imgs && p.imgs[0];
                if (u && navigator.canShare) {
                    var b = await (await fetch(u)).blob(), ext = (b.type.split("/")[1] || "jpg").replace("jpeg", "jpg").slice(0, 4), f = new File([b], "produto-m7." + ext, { type: b.type || "image/jpeg" });
                    if (navigator.canShare({ files: [f] })) data.files = [f];
                }
            } catch (e) { /* compartilha sem a foto */ }
            if (navigator.share) { try { await navigator.share(data); } catch (e) { if (e && e.name !== "AbortError") pmFallback(p); } return; }
            pmFallback(p);
        });
        function openFromUrl() { var id = new URLSearchParams(location.search).get("p"); if (id && items.some(function (x) { return x.id === id; })) openProd(id); }

        $("cat-clear").addEventListener("click", function () { if (!confirm("Esvaziar o carrinho?")) return; cart = {}; render(); if (pmId) pmBuyRender(); });
        $("cat-q").addEventListener("input", function () { q = this.value.slice(0, 60); render(); });
        $("cat-sort").addEventListener("change", function () { sortBy = this.value; render(); });
        $("cat-grid").addEventListener("click", function (e) {
            var c = e.target.closest("article"); if (!c) return;
            var d = e.target.closest("[data-d]");
            if (d) { var car = c.querySelector(".cat-car"); car.scrollBy({ left: car.clientWidth * Number(d.dataset.d), behavior: "smooth" }); return; }
            var a = e.target.closest("[data-act]");
            if (!a) { if (!e.target.closest("button,a")) openProd(c.dataset.id); return; }
            var id = c.dataset.id, n = qty(id);
            if (a.dataset.act === "det") { openProd(id); return; }
            if (a.dataset.act === "add") setQty(id, 1); else if (a.dataset.act === "inc") setQty(id, n + 1); else if (a.dataset.act === "dec") setQty(id, n - 1); else if (a.dataset.act === "rm") setQty(id, 0);
            render();
        });

        var H = { headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY } };
        fetch(SB_URL + "/rest/v1/config_site?select=chave,valor&chave=in.(parcela_minima,parcelas_max,parcelas_modo,parcelas_fixas)", H).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows) { (Array.isArray(rows) ? rows : []).forEach(function (x) { var n = Number(x.valor); if (x.chave === "parcela_minima" && n >= 1) PMIN = n; if (x.chave === "parcelas_max" && n >= 1 && n <= 12) PMAX = n; if (x.chave === "parcelas_fixas" && n >= 1 && n <= 12) PFIX = n; if (x.chave === "parcelas_modo" && ["auto", "fixo", "avista"].indexOf(x.valor) > -1) PMODE = x.valor; }); if (items.length) render(); }).catch(function () {});
        fetch(SB_URL + "/rest/v1/anuncios?select=titulo,texto,imagem_url,video_url,link&ativo=eq.true&local=eq.catalogo&order=ordem.asc", H).then(function (r) { return r.ok ? r.json() : []; }).then(function (l) { bannerList = Array.isArray(l) ? l : []; renderBanners(bannerList); }).catch(function () { bannerList = []; renderBanners([]); });
        // ---- Pagamento online: CEP -> área de atendimento -> Mercado Pago (valores são recalculados no servidor)
        var area = null, pay = { areas: [] };
        function payItems() { return items.filter(function (p) { return qty(p.id) > 0; }); }
        function payTotals() { var sub = payItems().reduce(function (a, p) { return a + (p.price || 0) * qty(p.id); }, 0); return { sub: sub, taxa: area ? area.taxa : 0 }; }
        function payRender() {
            var its = payItems(), bad = its.some(function (p) { return !(p.price > 0); });
            $("pay-list").innerHTML = its.map(function (p) { return '<li data-id="' + esc(p.id) + '" class="flex items-center justify-between gap-3 px-3 py-2"><span class="min-w-0 flex-1">' + esc(p.name) + '</span><span class="flex items-center border border-slate-300 rounded-lg overflow-hidden shrink-0"><button type="button" data-m="dec" aria-label="Diminuir quantidade" class="w-7 h-7 font-bold text-blue-700 hover:bg-blue-50">−</button><span class="w-7 text-center font-bold">' + qty(p.id) + '</span><button type="button" data-m="inc" aria-label="Aumentar quantidade" class="w-7 h-7 font-bold text-blue-700 hover:bg-blue-50">+</button></span><b class="w-24 text-right shrink-0">' + (p.price > 0 ? brl(p.price * qty(p.id)) : "Consulte") + "</b></li>"; }).join("");
            var t = payTotals();
            $("pay-tot").textContent = area ? "Total: " + brl(t.sub + t.taxa) + (t.taxa > 0 ? " (inclui deslocamento " + brl(t.taxa) + ")" : "") + " · " + (parc(t.sub + t.taxa) > 1 ? "cartão em até " + parc(t.sub + t.taxa) + "x" : "cartão à vista") : (t.sub > 0 ? "Subtotal: " + brl(t.sub) : "");
            $("pay-err").textContent = bad ? 'Itens marcados como "Consulte" não podem ser pagos online. Remova-os ou peça orçamento pelo WhatsApp.' : "";
            $("pay-go").disabled = bad || !area || !its.length;
        }
        $("pay-list").addEventListener("click", function (e) {
            var b = e.target.closest("[data-m]"), li = e.target.closest("li"); if (!b || !li) return;
            var id = li.dataset.id; setQty(id, qty(id) + (b.dataset.m === "inc" ? 1 : -1)); render();
            if (!payItems().length) $("pay-modal").classList.add("hidden"); else payRender();
        });
        function payCep() {
            var c = $("pay-cep").value.replace(/\D/g, ""); area = null; $("pay-area").textContent = ""; payRender();
            if (c.length !== 8) return;
            $("pay-area").className = "mt-3 text-sm font-semibold text-slate-500"; $("pay-area").textContent = "Consultando CEP…";
            fetch("https://viacep.com.br/ws/" + c + "/json/").then(function (r) { return r.json(); }).then(function (v) {
                var n = function (x) { return String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); };
                if (v.erro) { $("pay-area").className = "mt-3 text-sm font-semibold text-red-600"; $("pay-area").textContent = "CEP não encontrado."; return; }
                var a = pay.areas.filter(function (x) { return n(x.cidade) === n(v.localidade) && x.uf === v.uf; })[0];
                if (!a) { $("pay-area").className = "mt-3 text-sm font-semibold text-red-600"; $("pay-area").textContent = "Ainda não atendemos " + v.localidade + "/" + v.uf + " pela loja online. Fale com a M7 pelo WhatsApp."; return; }
                area = { taxa: Number(a.taxa) || 0 };
                $("pay-area").className = "mt-3 text-sm font-semibold text-green-700";
                $("pay-area").textContent = "Atendemos " + a.cidade + (area.taxa > 0 ? " · adicional de deslocamento: " + brl(area.taxa) : " · sem adicional de deslocamento") + (v.logradouro ? " · " + v.logradouro : "");
                payRender();
            }).catch(function () { $("pay-area").textContent = "Não foi possível consultar o CEP agora."; });
        }
        // CAPTCHA (Cloudflare Turnstile): só aparece se a Site Key estiver em js/m7-config.js
        var TS_KEY = window.M7_CONF.turnstile || "", tsId = null;
        function tsRender() {
            if (!TS_KEY || tsId !== null || !window.turnstile) return;
            var box = document.createElement("div"); box.className = "mt-3";
            $("pay-go").parentNode.insertBefore(box, $("pay-go"));
            tsId = window.turnstile.render(box, { sitekey: TS_KEY, language: "pt-br", size: "flexible" });
        }
        function tsLoad() {
            if (!TS_KEY) return;
            if (window.turnstile) { tsRender(); return; }
            if (document.getElementById("ts-api")) return;
            var s = document.createElement("script"); s.id = "ts-api";
            s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
            s.onload = tsRender;
            s.onerror = function () { s.remove(); $("pay-err").textContent = "Não foi possível carregar a verificação de segurança. Feche e abra o pagamento novamente."; };
            document.head.appendChild(s);
        }
        function tsToken() { return tsId !== null ? window.turnstile.getResponse(tsId) || "" : ""; }
        function tsReset() { if (tsId !== null) window.turnstile.reset(tsId); }
        $("cat-pay").addEventListener("click", function () {
            fetch(SB_URL + "/rest/v1/areas_atendimento?select=cidade,uf,taxa&ativo=eq.true", H).then(function (r) { return r.ok ? r.json() : []; }).then(function (a) { pay.areas = a; if ($("pay-cep").value) payCep(); }).catch(function () {});
            $("pay-modal").classList.remove("hidden"); payRender(); tsLoad();
        });
        $("pay-x").addEventListener("click", function () { $("pay-modal").classList.add("hidden"); });
        $("pay-cep").addEventListener("input", function () { var d = this.value.replace(/\D/g, "").slice(0, 8); this.value = d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d; payCep(); });
        $("pay-go").addEventListener("click", function () {
            var b = $("pay-go"), err = $("pay-err"); err.textContent = "";
            var captcha = tsToken();
            if (TS_KEY && !captcha) { err.textContent = "Aguarde ou conclua a verificação de segurança e tente novamente."; tsLoad(); return; }
            b.disabled = true; b.textContent = "Aguarde…";
            fetch(SB_URL + "/functions/v1/criar-pagamento", { method: "POST", headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, "Content-Type": "application/json" },
                body: JSON.stringify({ cep: $("pay-cep").value, nome: $("pay-nome").value, whatsapp: $("pay-zap").value, captcha: captcha, numero: $("pay-num").value, complemento: $("pay-comp").value, itens: payItems().map(function (p) { return { id: p.id, qtd: qty(p.id) }; }) }) })
                .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
                .then(function (x) { if (x.ok && x.j.url) { location.href = x.j.url; return; } tsReset(); err.textContent = x.j.erro || "Não foi possível iniciar o pagamento."; b.disabled = false; b.textContent = "Ir para o pagamento"; })
                .catch(function () { tsReset(); err.textContent = "Falha de conexão. Tente novamente."; b.disabled = false; b.textContent = "Ir para o pagamento"; });
        });
        (function () {
            var m = new URLSearchParams(location.search).get("pagamento"); if (!m) return;
            var T = { sucesso: ["Pagamento recebido! A M7 entra em contato pelo WhatsApp para agendar a instalação.", "border-green-500 text-green-800"], pendente: ["Pagamento pendente. Assim que for confirmado, a M7 entra em contato pelo WhatsApp.", "border-amber-500 text-amber-800"], falhou: ["O pagamento não foi concluído. Você pode tentar novamente ou falar com a M7 pelo WhatsApp.", "border-red-500 text-red-700"] }[m]; if (!T) return;
            var el = $("pay-msg"); el.textContent = T[0]; el.className = "fixed top-24 inset-x-4 z-[70] max-w-xl mx-auto bg-white border-2 rounded-xl shadow-2xl p-4 text-sm font-semibold " + T[1];
            setTimeout(function () { el.classList.add("hidden"); }, 12000);
        })();

        Promise.all([
            fetch(SB_URL + "/rest/v1/produtos?select=id,nome,preco,descricao,fotos,categoria_id,atualizado_em&ativo=eq.true&order=ordem.asc,nome.asc", H).then(function (r) { return r.ok ? r.json() : null; }),
            fetch(SB_URL + "/rest/v1/categorias?select=id,nome,grupo&ativo=eq.true&order=ordem.asc,nome.asc", H).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; })
        ])
            .then(function (res) { cats = Array.isArray(res[1]) ? res[1] : []; return res[0]; })
            .then(function (rows) {
                if (!Array.isArray(rows) || !rows.length) return;
                items = rows.map(function (r) { return { id: r.id, name: r.nome, price: Number(r.preco) || 0, desc: r.descricao, imgs: r.fotos || [], cat: r.categoria_id || null, catName: (cats.filter(function (c) { return c.id === r.categoria_id; })[0] || {}).nome || "" }; });
                var up = rows.reduce(function (m, r) { return r.atualizado_em > m ? r.atualizado_em : m; }, "");
                if (up) $("cat-upd").textContent = "Preços atualizados em " + new Date(up).toLocaleDateString("pt-BR") + ".";
                $("catalogo").classList.remove("hidden");
                document.querySelectorAll("[data-cat-link]").forEach(function (a) { a.classList.remove("hidden"); a.classList.add(a.classList.contains("mobile-link") ? "block" : "inline"); });
                render();
                openFromUrl();
                if (window.lucide) lucide.createIcons();
            })
            .catch(function () {});
    })();
    
