/* Tour guiado da demonstração: passa pelas telas e destaca os pontos principais. Sem dependências. */
(function () {
  var CHAVE = 'demo-onco-tour-visto';
  var PASSOS = [
    { rota: '#/', titulo: 'Bem-vindo à demonstração', texto: 'Um tour rápido, de cerca de um minuto, pelo Sistema da Farmácia da oncologia: da agenda ao rótulo, do mapa de produção ao gerencial. Os dados são fictícios e nada é gravado.' },
    { rota: '#/', alvo: '.grade-moldura', titulo: 'Agenda do dia', texto: 'As poltronas e os horários do dia, vindos do prontuário. Cada bloco é um paciente; a cor mostra se está agendado, atendido, faltou ou cancelou.' },
    { rota: '#/', alvo: 'button[aria-label="Abrir menu"]', titulo: 'Menu', texto: 'As telas aparecem conforme o acesso de cada pessoa: farmácia, manipulação, gestão. O acesso vem do perfil no prontuário e pode ser ampliado por usuário.' },
    { rota: '#/rotulos?atendimento=1234567&item=901', alvo: '.rot-bipagens', titulo: 'Rótulo: busca pelo atendimento', texto: 'A farmácia bipa o atendimento (ou informa a prescrição) e o sistema traz os itens pendentes. Aqui já está carregado um paciente de exemplo.' },
    { rota: '#/rotulos?atendimento=1234567&item=901', alvo: '.rot-calculados', titulo: 'Diluição calculada pela regra', texto: 'Diluente, tempo de infusão, volume total e vazão saem da regra cadastrada para o medicamento. Dá para ajustar, e nada precisa ser redigitado em planilha.' },
    { rota: '#/rotulos?atendimento=1234567&item=901', alvo: '.rot-badges', titulo: 'Alertas de segurança', texto: 'Bomba de infusão, proteção da luz, filtro e medicamento de alta vigilância (MPP) aparecem em destaque, e também saem na etiqueta.' },
    { rota: '#/rotulos?atendimento=1234567&item=901', alvo: '.rot-botoes', titulo: 'Prévia e geração', texto: 'Veja a prévia da etiqueta e gere o rótulo (para testar aqui, preencha "Ordem no protocolo" com 1). Cada rótulo gerado entra sozinho no mapa de produção.' },
    { rota: '#/mapa', alvo: '.mapa-quadro', titulo: 'Mapa de produção', texto: 'As ordens andam por Recebido, Manipulando, Liberado e Cancelado. Farmácia e enfermagem acompanham em tempo real, sem papel.' },
    { rota: '#/mapa', alvo: '.mapa-bipar', titulo: 'Avançar pelo código de barras', texto: 'Quem manipula bipa o código da etiqueta para avançar a etapa. O sistema registra horário e responsável, e a liberação fica com o farmacêutico.' },
    { rota: '#/regras', alvo: '.regras-barra', titulo: 'Regras de medicamento', texto: 'A farmácia mantém as regras de diluição. A aba "Sem regra" lista o que foi prescrito e ainda não tem regra cadastrada, antes que isso trave um rótulo.' },
    { rota: '#/gerencial', alvo: '.ger-kpis', titulo: 'Gerencial', texto: 'Ordens geradas, liberadas, canceladas, em andamento e o tempo médio de manipulação no período escolhido.' },
    { rota: '#/gerencial', alvo: '.ger-tabela', titulo: 'Por medicamento, pessoa e dia', texto: 'Clique numa linha para filtrar o painel inteiro, combine filtros no topo e exporte o período para Excel ou PDF.' },
    { rota: '#/acesso', alvo: '.acesso', titulo: 'Controle de acesso', texto: 'Libere módulos a mais para um usuário e crie logins próprios para quem só precisa olhar o mapa, como a enfermagem.' },
    { rota: '#/', titulo: 'Agora é com você', texto: 'Experimente: gere um rótulo, bipe uma ordem no mapa, mude o período do gerencial. Para rever este tour, use o botão "Ver o tour", no canto inferior esquerdo.', fim: true }
  ];

  var css = '.tour{z-index:100000;position:fixed;top:0;right:0;bottom:0;left:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '.tour-bloqueio{position:fixed;top:0;right:0;bottom:0;left:0}' +
    '.tour-escuro{position:fixed;top:0;right:0;bottom:0;left:0;background:rgba(15,25,40,.55)}' +
    '.tour-destaque{position:fixed;pointer-events:none;border-radius:8px;box-shadow:0 0 0 9999px rgba(15,25,40,.55),inset 0 0 0 2px #fff;transition:top .2s,left .2s,width .2s,height .2s}' +
    '.tour-aberto .aviso-semregra{display:none!important}.tour-balao{position:fixed;width:340px;max-width:calc(100vw - 24px);box-sizing:border-box;background:#fff;color:#1f2a37;border-radius:10px;padding:14px 16px 12px;font-size:13.5px;line-height:1.45;box-shadow:0 8px 28px rgba(0,0,0,.28);transition:top .2s,left .2s}' +
    '.tour-seta{position:absolute;width:12px;height:12px;background:#fff;transform:translateX(-6px) rotate(45deg)}' +
    '.tour-seta.cima{top:-6px}.tour-seta.baixo{bottom:-6px}' +
    '.tour-cabeca{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:6px}' +
    '.tour-cabeca b{font-size:14.5px}.tour-cabeca span{font-size:11.5px;color:#6b7785;white-space:nowrap}' +
    '.tour-botoes{display:flex;align-items:center;gap:8px;margin-top:12px}.tour-botoes .esp{flex:1}' +
    '.tour-botoes button{font:600 12.5px system-ui,sans-serif;padding:7px 12px;border-radius:7px;border:1px solid #c9d2dc;background:#fff;color:#1f2a37;cursor:pointer}' +
    '.tour-botoes button.tour-proximo{background:#0e6b57;border-color:#0e6b57;color:#fff}' +
    '.tour-botoes button.tour-pular{border:0;background:transparent;color:#6b7785;padding-left:0}' +
    '.demo-chip{position:fixed;left:12px;bottom:12px;z-index:99999;display:flex;align-items:center;gap:6px;background:#1f2933;color:#fff;font:600 12px/1 system-ui,sans-serif;padding:7px 8px 7px 12px;border-radius:999px;opacity:.9;box-shadow:0 2px 8px rgba(0,0,0,.25)}' +
    '.demo-chip button{font:600 12px/1 system-ui,sans-serif;background:#0e6b57;color:#fff;border:0;border-radius:999px;padding:6px 10px;cursor:pointer}';
  css += '.giro{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100001;background:#0f1928;color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:28px;text-align:center;font-family:system-ui,sans-serif}' +
    '.giro.on{display:flex}.giro-aberto #root{display:none!important}.giro-aberto{overflow-x:hidden}.giro b{font-size:19px}.giro p{margin:0;font-size:14.5px;line-height:1.5;max-width:340px;color:#cfd8e3}' +
    '.giro .icone{font-size:54px;line-height:1;transform:rotate(90deg)}' +
    '.giro button{font:600 13.5px system-ui,sans-serif;background:transparent;color:#cfd8e3;border:1px solid #4b5a6c;border-radius:8px;padding:9px 14px;cursor:pointer;margin-top:6px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var raiz = null, i = 0, fechado = true, tempo = null;

  function esperar(sel, ms, cb) {
    var t0 = Date.now();
    (function volta() {
      var el = sel ? document.querySelector(sel) : null;
      if (!sel || el || Date.now() - t0 > ms) return cb(el);
      tempo = setTimeout(volta, 120);
    })();
  }
  function irParaRota(rota, cb) {
    if (location.hash === rota || (rota === '#/' && (location.hash === '' || location.hash === '#/'))) return cb();
    location.hash = rota;
    setTimeout(cb, 250);
  }

  function desenhar(alvoEl) {
    var p = PASSOS[i], vw = window.innerWidth, vh = window.innerHeight;
    if (raiz) raiz.remove();
    raiz = document.createElement('div'); raiz.className = 'tour'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Tour guiado');
    var rect = null;
    if (alvoEl) {
      var alto = alvoEl.getBoundingClientRect().height > vh * 0.6;
      alvoEl.scrollIntoView({ block: alto ? 'start' : 'center', inline: 'nearest' });
      if (alto) window.scrollBy(0, -16);
      var r = alvoEl.getBoundingClientRect();
      // alvo muito alto (ex.: o quadro do mapa): destaca so o topo, para o balao nao cobrir o conteudo
      var topoR = Math.max(r.top, 8), baseR = alto ? Math.min(r.bottom, topoR + 220) : r.bottom;
      var top = topoR, bottom = Math.min(baseR, vh - 8), left = Math.max(r.left, 8), right = Math.min(r.right, vw - 8);
      rect = { top: top, left: left, width: Math.max(right - left, 20), height: Math.max(bottom - top, 20) };
    }
    var h = '<div class="tour-bloqueio"></div>';
    h += rect ? '<div class="tour-destaque" style="top:' + (rect.top - 6) + 'px;left:' + (rect.left - 6) + 'px;width:' + (rect.width + 12) + 'px;height:' + (rect.height + 12) + 'px"></div>' : '<div class="tour-escuro"></div>';
    h += '<div class="tour-balao"><div class="tour-seta" style="display:none"></div><div class="tour-cabeca"><b></b><span>' + (i + 1) + ' de ' + PASSOS.length + '</span></div><div class="tour-texto"></div><div class="tour-botoes">' +
      '<button class="tour-pular">' + (p.fim ? 'Fechar' : 'Pular tour') + '</button><span class="esp"></span>' + (i > 0 ? '<button class="tour-ant">← Anterior</button>' : '') +
      '<button class="tour-proximo">' + (p.fim ? 'Concluir' : 'Próximo →') + '</button></div></div>';
    raiz.innerHTML = h;
    raiz.querySelector('.tour-cabeca b').textContent = p.titulo;
    raiz.querySelector('.tour-texto').textContent = p.texto;
    document.body.appendChild(raiz); document.body.classList.add('tour-aberto');

    var balao = raiz.querySelector('.tour-balao'), seta = raiz.querySelector('.tour-seta');
    var bw = balao.offsetWidth, bh = balao.offsetHeight, x, y;
    if (rect) {
      x = Math.min(Math.max(12, rect.left + rect.width / 2 - bw / 2), vw - bw - 12);
      if (rect.top + rect.height + 12 + bh + 18 < vh) { y = rect.top + rect.height + 18; seta.className = 'tour-seta cima'; seta.style.display = 'block'; }
      else if (rect.top - 12 - bh - 18 > 0) { y = rect.top - bh - 18; seta.className = 'tour-seta baixo'; seta.style.display = 'block'; }
      else { y = vh - bh - 16; x = Math.min(Math.max(12, vw - bw - 16), vw - bw - 12); }
      if (seta.style.display === 'block') seta.style.left = Math.min(Math.max(18, rect.left + rect.width / 2 - x), bw - 18) + 'px';
    } else { x = vw / 2 - bw / 2; y = vh / 2 - bh / 2; }
    balao.style.left = x + 'px'; balao.style.top = y + 'px';

    raiz.querySelector('.tour-pular').onclick = fechar;
    raiz.querySelector('.tour-proximo').onclick = function () { p.fim ? fechar() : ir(i + 1); };
    var ant = raiz.querySelector('.tour-ant'); if (ant) ant.onclick = function () { ir(i - 1); };
  }

  function ir(n) {
    clearTimeout(tempo); i = n; fechado = false;
    var p = PASSOS[i];
    irParaRota(p.rota, function () { esperar(p.alvo, 4000, function (el) { if (!fechado) desenhar(el); }); });
  }
  function fechar() { fechado = true; clearTimeout(tempo); document.body.classList.remove('tour-aberto'); if (raiz) { raiz.remove(); raiz = null; } try { sessionStorage.setItem(CHAVE, '1'); } catch (e) {} if (PASSOS[i].rota !== '#/') { /* deixa na tela atual */ } }
  function iniciar() { if (!fechado) return; ir(0); }

  document.addEventListener('keydown', function (e) {
    if (fechado) return;
    if (e.key === 'Escape') fechar();
    else if (e.key === 'ArrowRight' && i < PASSOS.length - 1) ir(i + 1);
    else if (e.key === 'ArrowLeft' && i > 0) ir(i - 1);
  });
  window.addEventListener('resize', function () { if (!fechado) { var p = PASSOS[i]; desenhar(p.alvo ? document.querySelector(p.alvo) : null); } });

  var seguir = false;
  function precisaGirar() { return !seguir && window.innerWidth < 700 && window.innerHeight > window.innerWidth; }
  function atualizarGiro() {
    var g = document.querySelector('.giro'); if (!g) return;
    var antes = g.classList.contains('on'), agora = precisaGirar();
    g.classList.toggle('on', agora); document.body.classList.toggle('giro-aberto', agora);
    if (antes && !agora) { var visto = false; try { visto = !!sessionStorage.getItem(CHAVE); } catch (e) {} if (!visto && fechado) setTimeout(iniciar, 600); }
  }
  window.addEventListener('resize', atualizarGiro);
  window.addEventListener('orientationchange', function () { setTimeout(atualizarGiro, 250); });

  document.addEventListener('DOMContentLoaded', function () {
    var giro = document.createElement('div'); giro.className = 'giro';
    giro.innerHTML = '<div class="icone">📱</div><b>Gire o aparelho</b><p>Este sistema foi feito para telas largas. Gire o celular para a horizontal, ou abra esta página no computador ou no tablet.</p><button type="button">Continuar mesmo assim</button>';
    giro.querySelector('button').onclick = function () { seguir = true; atualizarGiro(); };
    document.body.appendChild(giro); atualizarGiro();
    var chip = document.createElement('div'); chip.className = 'demo-chip';
    chip.innerHTML = '<span>Demonstração · dados fictícios · nada é gravado</span><button type="button">▶ Ver o tour</button>';
    chip.querySelector('button').onclick = iniciar;
    document.body.appendChild(chip);
    // abre sozinho uma vez por sessão, só quando a pessoa chegou pela página inicial (não por um link direto para uma tela)
    var direto = (window.__hashInicial || '').replace('#', '');
    var visto = false; try { visto = !!sessionStorage.getItem(CHAVE); } catch (e) {}
    if (!direto && !visto && !precisaGirar()) setTimeout(iniciar, 1400);
  });
})();
