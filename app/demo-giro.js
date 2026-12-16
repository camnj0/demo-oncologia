/* Celular em pé: aviso para virar o aparelho. Só some ao girar. */
(function () {
  function retrato() { return window.matchMedia('(orientation: portrait)').matches && Math.min(screen.width, screen.height) < 700; }
  var st = document.createElement('style');
  st.textContent = '.giro{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100001;background:#0f1928;color:#fff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:28px;text-align:center;font-family:system-ui,sans-serif}' +
    '.giro.on{display:flex}.giro-aberto #root{display:none!important}.giro-aberto{overflow:hidden}.giro b{font-size:20px}.giro p{margin:0;font-size:15px;line-height:1.5;max-width:320px;color:#cfd8e3}.giro .icone{font-size:58px;line-height:1;display:inline-block;animation:gira 2.4s ease-in-out infinite}' +
    '@keyframes gira{0%,25%{transform:rotate(0)}60%,100%{transform:rotate(90deg)}}';
  document.head.appendChild(st);
  var g = null, vp = null, antes = false;
  function atualizar() {
    if (!g) return;
    var agora = retrato();
    vp.setAttribute('content', agora ? 'width=device-width,initial-scale=1' : 'width=960,viewport-fit=cover');
    g.classList.toggle('on', agora); document.body.classList.toggle('giro-aberto', agora);
    if (antes && !agora) window.dispatchEvent(new Event('demo-giro-saiu'));
    antes = agora;
  }
  window.__giroAtivo = retrato;
  document.addEventListener('DOMContentLoaded', function () {
    vp = document.querySelector('meta[name=viewport]');
    g = document.createElement('div'); g.className = 'giro';
    g.innerHTML = '<div class="icone">📱</div><b>Gire o aparelho</b><p>Para melhor visualização em telas pequenas, vire o celular para a horizontal. Esta tela some assim que você girar.</p>';
    document.body.appendChild(g); atualizar();
  });
  window.addEventListener('resize', atualizar);
  window.addEventListener('orientationchange', function () { setTimeout(atualizar, 250); });
})();
