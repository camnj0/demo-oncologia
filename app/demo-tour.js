/* Tour guiado da demonstração: passa pelas telas e destaca os pontos principais. Sem dependências. */
(function () {
  var CHAVE = 'demo-onco-tour-visto';
  var PASSOS = [
    { tela: 'Agenda do dia', titulo: 'Bem-vindo à demonstração', texto: 'Um tour rápido, de cerca de um minuto, pelo Sistema da Farmácia da oncologia, na versão do app de tablet: da agenda ao rótulo, do mapa de produção ao gerencial. Os dados são fictícios e nada é gravado.' },
    { tela: 'Agenda do dia', alvo: 'PROTOCOLO', subir: 2, titulo: 'Agenda do dia', texto: 'Os pacientes do dia, vindos do prontuário, por poltrona e horário. A cor e a etiqueta mostram se está agendado, atendido, faltou ou cancelou. O botão Rótulos leva direto ao paciente.' },
    { tela: 'Agenda do dia', alvo: 'Abrir menu', rotulo: true, titulo: 'Menu', texto: 'As telas aparecem conforme o acesso de cada pessoa: farmácia, manipulação, gestão. O acesso vem do perfil no prontuário e pode ser ampliado por usuário.' },
    { tela: 'Rótulos', alvo: 'Bipar atendimento (Soul MV)', subir: 1, titulo: 'Rótulo: busca pelo atendimento', texto: 'A farmácia bipa o atendimento (ou informa a prescrição) e o sistema traz os itens pendentes do paciente. Para testar, digite 1234567 e toque em Buscar.' },
    { tela: 'Rótulos', alvo: 'PREPARO (CALCULADO; PODE AJUSTAR)', subir: 1, titulo: 'Diluição calculada pela regra', texto: 'Diluente, tempo de infusão, volume total e vazão saem da regra cadastrada para o medicamento. Dá para ajustar, e nada precisa ser redigitado em planilha.' },
    { tela: 'Rótulos', alvo: 'MÉTODO DE ADMINISTRAÇÃO', subir: 1, titulo: 'Método de administração', texto: 'Automático pela regra, ou escolhido na hora: gravitacional, bomba de infusão, elastomérica ou bolus. Alertas como proteção da luz, filtro e medicamento de alta vigilância saem em destaque na etiqueta.' },
    { tela: 'Rótulos', alvo: 'Responsável', subir: 2, titulo: 'Prévia e geração', texto: 'Veja a prévia da etiqueta e gere o rótulo (preencha "Ordem no protocolo" com 1). Cada rótulo gerado entra sozinho no mapa de produção.' },
    { tela: 'Mapa de Produção', alvo: 'Recebido', subir: 2, titulo: 'Mapa de produção', texto: 'As ordens andam por Recebido, Manipulando, Liberado e Cancelado. Farmácia e enfermagem acompanham em tempo real, sem papel.' },
    { tela: 'Mapa de Produção', alvo: 'Bipar', subir: 1, titulo: 'Avançar pelo código de barras', texto: 'Quem manipula bipa o código da etiqueta para avançar a etapa. O sistema registra horário e responsável, e a liberação fica com o farmacêutico.' },
    { tela: 'Regras', alvo: 'Regras de Medicamentos', subir: 0, topo: true, titulo: 'Regras de medicamento', texto: 'A farmácia mantém as regras de diluição. A aba "Sem regra" lista o que foi prescrito e ainda não tem regra cadastrada, antes que isso trave um rótulo.' },
    { tela: 'Gerencial', alvo: 'Geradas', subir: 2, titulo: 'Gerencial', texto: 'Ordens geradas, liberadas, canceladas, em andamento e o tempo médio de manipulação no período escolhido.' },
    { tela: 'Gerencial', alvo: 'Medicamentos', subir: 2, titulo: 'Por medicamento, pessoa e dia', texto: 'Toque numa linha para filtrar o painel inteiro, combine filtros no topo e exporte o período para Excel ou PDF.' },
    { tela: 'Controle de acesso', alvo: 'Controle de acesso', subir: 0, topo: true, titulo: 'Controle de acesso', texto: 'Libere módulos a mais para um usuário e crie logins próprios para quem só precisa olhar o mapa, como a enfermagem.' },
    { tela: 'Agenda do dia', titulo: 'Agora é com você', texto: 'Experimente: gere um rótulo, bipe uma ordem no mapa, mude o período do gerencial. Para rever este tour, use o botão "Ver o tour", no canto inferior esquerdo.', fim: true }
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

  function achar(p) {
    if (!p.alvo) return null;
    var root = document.getElementById('root'), el = null;
    if (p.rotulo) el = document.querySelector('[aria-label="' + p.alvo + '"]');
    else {
      var all = root.querySelectorAll('div,span'), melhor = null;
      for (var k = 0; k < all.length; k++) {
        var n = all[k];
        if (n.children.length === 0 && n.textContent.trim().toUpperCase() === p.alvo.toUpperCase() && n.offsetParent !== null) {
          var r = n.getBoundingClientRect();
          if (r.width > 0 && r.right > 0 && r.left < window.innerWidth && (!melhor || r.top < melhor.getBoundingClientRect().top)) melhor = n;
        }
      }
      el = melhor;
      for (var u = 0; el && u < (p.subir || 0); u++) if (el.parentElement && el.parentElement.id !== 'root') el = el.parentElement;
    }
    return el;
  }
  function esperar(p, ms, cb) {
    var t0 = Date.now();
    (function volta() {
      var el = achar(p);
      if (!p.alvo || el || Date.now() - t0 > ms) return cb(el);
      tempo = setTimeout(volta, 150);
    })();
  }
  var telaAtual = 'Agenda do dia';
  function irParaRota(tela, cb) {
    if (tela === telaAtual) return cb();
    var m = document.querySelector('[aria-label="Abrir menu"]');
    if (!m) return cb();
    m.click();
    setTimeout(function () {
      var itens = document.querySelectorAll('div'), alvo = null;
      for (var k = 0; k < itens.length; k++) if (itens[k].children.length === 0 && itens[k].textContent.trim() === tela) alvo = itens[k];
      if (alvo) { alvo.click(); telaAtual = tela; }
      else { var f = document.querySelector('[aria-label="Fechar menu"]'); if (f) f.click(); }
      setTimeout(cb, 700);
    }, 450);
  }

  function desenhar(alvoEl) {
    var p = PASSOS[i], vw = window.innerWidth, vh = window.innerHeight;
    if (raiz) raiz.remove();
    raiz = document.createElement('div'); raiz.className = 'tour'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Tour guiado');
    var rect = null;
    if (alvoEl) {
      var alto = alvoEl.getBoundingClientRect().height > vh * 0.6 || p.topo;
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
    irParaRota(p.tela, function () { esperar(p, 4000, function (el) { if (!fechado) desenhar(el); }); });
  }
  function fechar() { fechado = true; clearTimeout(tempo); document.body.classList.remove('tour-aberto'); if (raiz) { raiz.remove(); raiz = null; } try { sessionStorage.setItem(CHAVE, '1'); } catch (e) {}  }
  function iniciar() { if (!fechado) return; ir(0); }

  document.addEventListener('keydown', function (e) {
    if (fechado) return;
    if (e.key === 'Escape') fechar();
    else if (e.key === 'ArrowRight' && i < PASSOS.length - 1) ir(i + 1);
    else if (e.key === 'ArrowLeft' && i > 0) ir(i - 1);
  });
  window.addEventListener('resize', function () { if (!fechado) { var p = PASSOS[i]; desenhar(achar(p)); } });

  document.addEventListener('DOMContentLoaded', function () {
    var chip = document.createElement('div'); chip.className = 'demo-chip';
    chip.innerHTML = '<span>Demonstração · dados fictícios · nada é gravado</span><button type="button">▶ Ver o tour</button>';
    chip.querySelector('button').onclick = iniciar;
    document.body.appendChild(chip);
    // abre sozinho uma vez por sessão, só quando a pessoa chegou pela página inicial (não por um link direto para uma tela)
    var direto = '';
    var visto = false; try { visto = !!sessionStorage.getItem(CHAVE); } catch (e) {}
    if (!direto && !visto && !(window.__giroAtivo && window.__giroAtivo())) setTimeout(iniciar, 1400);
    window.addEventListener('demo-giro-saiu', function () { var v = false; try { v = !!sessionStorage.getItem(CHAVE); } catch (e) {} if (!v && fechado) setTimeout(iniciar, 700); });
  });
})();
