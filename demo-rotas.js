/* Rotas fictícias do Sistema da Farmácia (formato de frontend/src/api). Tudo em memória, some ao recarregar. */
(function () {
  var p2 = function (n) { return String(n).padStart(2, '0') };
  var hoje = new Date();
  var iso = function (d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':00' };
  var h = function (hh, mm) { var d = new Date(hoje); d.setHours(hh, mm, 0, 0); return iso(d) };
  var agora = function () { return iso(new Date()) };
  var dataHoje = hoje.getFullYear() + '-' + p2(hoje.getMonth() + 1) + '-' + p2(hoje.getDate());

  var MEDS = [['PACLITAXEL', 'PACLITAXEL 6MG/ML'], ['CARBOPLATINA', 'CARBOPLATINA 10MG/ML'], ['ONDANSETRONA', 'ONDANSETRONA 2MG/ML'],
    ['DEXAMETASONA', 'DEXAMETASONA 4MG/ML'], ['TRASTUZUMABE', 'TRASTUZUMABE 440MG'], ['DOCETAXEL', 'DOCETAXEL 20MG/ML'],
    ['OXALIPLATINA', 'OXALIPLATINA 5MG/ML'], ['GENCITABINA', 'GENCITABINA 38MG/ML']]
    .map(function (m) { return { principioAtivo: m[0], nomeComercial: m[1], viaAdministracao: 'ENDOVENOSA' } });

  // regra de cada item: diluente, volume do fármaco, volume total, tempo, vazão, equipo e alertas
  var REGRAS = {
    901: { med: 'PACLITAXEL 6MG/ML', dose: '297,5 mg', dil: 'SF 0,9% 500 ML', volMed: 49.6, volTot: 549.6, tempo: '3h', vazao: '183,2 mL/h', equipo: 'EQUIPO FOTOSSENSÍVEL COM FILTRO 0,22µm', metodo: 'BOMBA DE INFUSÃO', bomba: true, luz: true, filtro: true, mpp: true, estab: '27 horas em temperatura ambiente', carac: 'Solução incolor a levemente amarelada', alertas: ['Medicamento de alta vigilância'], tempos: [180], vols: [250, 500] },
    902: { med: 'CARBOPLATINA 10MG/ML', dose: '450 mg', dil: 'SG 5% 250 ML', volMed: 45, volTot: 295, tempo: '1h', vazao: '295,0 mL/h', equipo: 'EQUIPO PARA BOMBA DE INFUSÃO', metodo: 'BOMBA DE INFUSÃO', bomba: true, luz: false, filtro: false, mpp: true, estab: '8 horas em temperatura ambiente', carac: 'Solução límpida e incolor', alertas: ['Medicamento de alta vigilância'], tempos: [60], vols: [250, 500] },
    903: { med: 'ONDANSETRONA 2MG/ML', dose: '8 mg', dil: 'SF 0,9% 100 ML', volMed: 4, volTot: 104, tempo: '15min', vazao: '416,0 mL/h', equipo: 'EQUIPO MACROGOTAS', metodo: 'GRAVITACIONAL', bomba: false, luz: false, filtro: false, mpp: false, estab: '24 horas em temperatura ambiente', carac: 'Solução límpida e incolor', alertas: [], tempos: [15], vols: [100] },
    904: { med: 'DEXAMETASONA 4MG/ML', dose: '20 mg', dil: 'SF 0,9% 100 ML', volMed: 5, volTot: 105, tempo: '15min', vazao: '420,0 mL/h', equipo: 'EQUIPO MACROGOTAS', metodo: 'GRAVITACIONAL', bomba: false, luz: false, filtro: false, mpp: false, estab: '24 horas em temperatura ambiente', carac: 'Solução límpida e incolor', alertas: [], tempos: [15], vols: [100] }
  };
  function item(n, desc, pa, dose, dur, classe) {
    return { codigoPrescricao: 4410021, codigoItemPrescricao: 900 + n, descricaoItem: desc, principioAtivo: pa, viaAdministracao: 'ENDOVENOSA',
      doseMg: dose, dataPrescricao: h(7, 40), duracaoMinutos: dur, codigoTipPrescricao: 1, codigoClasse: 1, descricaoClasse: classe || 'ANTINEOPLASICO', semRegra: false };
  }
  var ATEND = { codigoAtendimento: 1234567, prontuario: 765432, nomePaciente: 'PACIENTE EXEMPLO', nascimentoPaciente: '1968-05-14', medicoPrescritor: 'DR. EXEMPLO',
    itensPendentes: [item(1, 'PACLITAXEL 6MG/ML FR 50ML', 'PACLITAXEL', 297.5, 180), item(2, 'CARBOPLATINA 10MG/ML FR 45ML', 'CARBOPLATINA', 450, 60),
      item(3, 'ONDANSETRONA 2MG/ML AMP 4ML', 'ONDANSETRONA', 8, 15, 'ANTIEMETICO'), item(4, 'DEXAMETASONA 4MG/ML AMP 2,5ML', 'DEXAMETASONA', 20, 15, 'CORTICOIDE')] };

  var seq = 417;
  function rotulo(b) {
    var r = REGRAS[(b && b.codigoItemPrescricao) || 901] || REGRAS[901];
    var nome = (b && b.nomePaciente) || ATEND.nomePaciente;
    return { codigoPrescricao: 4410021, prontuario: ATEND.prontuario, nomePaciente: nome, nascimentoPaciente: ATEND.nascimentoPaciente,
      medicoPrescritor: ATEND.medicoPrescritor, dataPrescricao: h(7, 40), medicamento: r.med, doseMg: parseFloat(r.dose), diluente: r.dil,
      volumeMedicamentoMl: r.volMed, volumeTotalMl: r.volTot, viaAdministracao: 'ENDOVENOSA', tempoInfusao: (b && b.tempoInfusao) || r.tempo,
      estabilidade: r.estab, caracteristica: r.carac, metodoAdministracao: r.metodo, metodoSobrescritoManualmente: false, equipo: r.equipo,
      vazao: r.vazao, requerBomba: r.bomba, requerFotoprotecao: r.luz, requerFiltro: r.filtro, medicamentoAlerta: r.mpp, observacoes: null,
      responsavel: 'Farmacêutico demo', codigoBarras: 'ONC' + dataHoje.replace(/-/g, '') + p2(0) + String(seq).padStart(3, '0'),
      alertas: r.alertas, temposDisponiveisMinutos: r.tempos, doseTexto: r.dose, volumeMedicamentoTexto: String(r.volMed).replace('.', ',') + ' mL',
      volumesTotaisDisponiveisMl: r.vols, protocolosDisponiveis: ['1'], protocoloAtual: '1' };
  }

  var idSeq = 10;
  function ordem(i, nome, med, dil, dose, st, ini, lib, criado) {
    return { id: i, codigoBarras: 'ONC' + dataHoje.replace(/-/g, '') + String(i).padStart(5, '0'), nomePaciente: nome, numeroProntuario: String(700000 + i * 37),
      medicamento: med, diluente: dil, dose: dose, ordemProtocolo: 1, nomeManipulador: ini ? 'MANIPULADOR DEMO' : null, geradoPor: 'FARMACEUTICO DEMO',
      status: st, horaInicioManipulacao: ini ? h(ini[0], ini[1]) : null, horaLiberacao: lib ? h(lib[0], lib[1]) : null, motivoCancelamento: null,
      dataCriacao: h(criado[0], criado[1]), voltas: 0, ultimaVoltaPor: null, ultimaVoltaEm: null };
  }
  var ORDENS = [
    ordem(1, 'PACIENTE EXEMPLO A', 'CARBOPLATINA 10MG/ML', 'SG 5% 250 ML', '450 mg', 'RECEBIDO', null, null, [9, 40]),
    ordem(2, 'PACIENTE EXEMPLO B', 'OXALIPLATINA 5MG/ML', 'SG 5% 500 ML', '150 mg', 'RECEBIDO', null, null, [10, 5]),
    ordem(3, 'PACIENTE EXEMPLO C', 'BEVACIZUMABE 25MG/ML', 'SF 0,9% 100 ML', '400 mg', 'RECEBIDO', null, null, [10, 20]),
    ordem(4, 'PACIENTE EXEMPLO', 'PACLITAXEL 6MG/ML', 'SF 0,9% 500 ML', '297,5 mg', 'MANIPULANDO', [9, 20], null, [9, 5]),
    ordem(5, 'PACIENTE EXEMPLO D', 'GENCITABINA 38MG/ML', 'SF 0,9% 250 ML', '1.700 mg', 'MANIPULANDO', [9, 35], null, [9, 10]),
    ordem(6, 'PACIENTE EXEMPLO E', 'DOCETAXEL 20MG/ML', 'SF 0,9% 250 ML', '127 mg', 'LIBERADO', [8, 20], [8, 50], [8, 0]),
    ordem(7, 'PACIENTE EXEMPLO F', 'TRASTUZUMABE 440MG', 'SF 0,9% 250 ML', '420 mg', 'LIBERADO', [8, 10], [8, 40], [7, 50]),
    ordem(8, 'PACIENTE EXEMPLO G', 'CISPLATINA 1MG/ML', 'SF 0,9% 1000 ML', '120 mg', 'LIBERADO', [7, 40], [8, 10], [7, 20]),
    ordem(9, 'PACIENTE EXEMPLO H', 'FLUORURACILA 50MG/ML', 'SF 0,9% 100 ML', '2.400 mg', 'LIBERADO', [7, 30], [8, 5], [7, 10])
  ];
  function ag(i, ini, st, desc, nome, prot, ciclo, atd) {
    return { codigo: i, inicio: h(ini[0], ini[1]), fim: h(ini[0] + 2, ini[1]), status: st, statusDescricao: desc, codigoRecurso: i, recurso: 'POLTRONA ' + p2(i),
      prontuario: 700000 + i, nomePaciente: nome, codigoAtendimento: atd || null, codigoProtocolo: 10 + i, protocolo: prot, ciclo: ciclo, sessao: 1, dia: 1, observacao: null };
  }
  var AGENDA = [ag(1, [7, 30], 'A', 'Atendido', 'PACIENTE EXEMPLO', 'PACLITAXEL + CARBOPLATINA', 3, 1234567), ag(2, [8, 0], 'A', 'Atendido', 'PACIENTE EXEMPLO D', 'GENCITABINA', 2, 1234570),
    ag(3, [8, 30], 'G', 'Agendado', 'PACIENTE EXEMPLO B', 'FOLFOX', 4), ag(4, [9, 0], 'G', 'Agendado', 'PACIENTE EXEMPLO C', 'BEVACIZUMABE', 6),
    ag(5, [10, 0], 'F', 'Falta', 'PACIENTE EXEMPLO I', 'AC-T', 1), ag(6, [10, 30], 'G', 'Agendado', 'PACIENTE EXEMPLO J', 'TRASTUZUMABE', 8)];

  var LOGIN = { usuario: 'DEMO', nome: 'FARMACEUTICO DEMO', papelUsuario: 'ADMIN', token: 'demo', modulos: ['AGENDA', 'ROTULOS', 'MAPA', 'MAPA_OPERAR', 'REGRAS', 'GERENCIAL', 'ACESSO'] };
  var ok = function (c) { return { status: 200, corpo: c } };
  var erro = function (s, m) { return { status: s, corpo: { erro: m, message: m } } };
  var acharOrdem = function (cod) { return ORDENS.filter(function (o) { return o.codigoBarras === cod })[0] };


  // ---------- Regras de medicamento (em memoria) ----------
  function regra(id, nome, pa, soro, vol1, mg1, conc, tempo, carac, extra) {
    var r = { id: id, nomeComercial: nome, principioAtivo: pa, viaAdministracao: 'EV', soroPadrao: soro, retirarVolume: false, diluenteComplementar: false,
      volumeDiluicao1: vol1, mgMaxDiluicao1: mg1, volumeDiluicao2: null, mgMaxDiluicao2: null, volumeDiluicao3: null, mgMaxDiluicao3: null,
      concentracaoMedicamentoMgMl: conc, volumeRetirarAdicional: null, tempoInfusao1: tempo, tempoInfusao2: null, tempoInfusao3: null, caracteristica: carac,
      estabilidade1: '24 horas em temperatura ambiente', estabilidade2: null, estabilidade3: null, concentracaoMin: null, concentracaoMax: null,
      requerBomba: false, requerFotoprotecao: false, requerFiltro: false, observacoes: null, medicamentoAlerta: false, ativo: true };
    for (var k in (extra || {})) r[k] = extra[k];
    return r;
  }
  var REGRAS_LISTA = [
    regra(1, 'Paclitaxel', 'PACLITAXEL', 'SF', 500, 300, 6, '180', 'IRRITANTE', { requerBomba: true, requerFotoprotecao: true, requerFiltro: true, medicamentoAlerta: true }),
    regra(2, 'Carboplatina', 'CARBOPLATINA', 'SG', 250, 500, 10, '60', 'NEUTRO', { requerBomba: true, medicamentoAlerta: true }),
    regra(3, 'Oxaliplatina', 'OXALIPLATINA', 'SG', 500, 200, 5, '120', 'IRRITANTE', { requerBomba: true, medicamentoAlerta: true }),
    regra(4, 'Docetaxel', 'DOCETAXEL', 'SF', 250, 200, 20, '60', 'IRRITANTE', { requerBomba: true, medicamentoAlerta: true }),
    regra(5, 'Gencitabina', 'GENCITABINA', 'SF', 250, 2000, 38, '30', 'NEUTRO'),
    regra(6, 'Trastuzumabe', 'TRASTUZUMABE', 'SF', 250, 600, 21, '90', 'NEUTRO', { requerBomba: true }),
    regra(7, 'Doxorrubicina', 'DOXORRUBICINA', 'SF', 100, 100, 2, '15', 'VESICANTE', { requerBomba: true, requerFotoprotecao: true, medicamentoAlerta: true }),
    regra(8, 'Ondansetrona', 'ONDANSETRONA', 'SF', 100, 8, 2, '15', 'NEUTRO'),
    regra(9, 'Dexametasona', 'DEXAMETASONA', 'SF', 100, 20, 4, '15', 'NEUTRO')
  ];
  var REGRAS_OFF = [regra(20, 'Medicamento descontinuado', 'EXEMPLO', 'SF', 100, 50, 10, '30', 'NEUTRO', { ativo: false })];
  var regraSeq = 100;
  var achaRegra = function (id) { return REGRAS_LISTA.concat(REGRAS_OFF).filter(function (r) { return r.id === id })[0] };

  // ---------- Medicamentos sem regra (em memoria) ----------
  var SEM_REGRA = [
    { codigoTipPrescricao: 7001, descricao: 'MEDICAMENTO NOVO EXEMPLO 100MG', principioAtivo: 'EXEMPLO A', viaAdministracao: 'EV', codigoClasse: 1, descricaoClasse: 'ANTINEOPLASICO', situacao: 'ABERTO', atendimentosVistos: 3, ultimoAtendimento: 1234567, primeiroVisto: dataHoje, ultimoVisto: dataHoje },
    { codigoTipPrescricao: 7002, descricao: 'MEDICAMENTO NOVO EXEMPLO 50MG', principioAtivo: 'EXEMPLO B', viaAdministracao: 'EV', codigoClasse: 1, descricaoClasse: 'ANTINEOPLASICO', situacao: 'ABERTO', atendimentosVistos: 1, ultimoAtendimento: 1234570, primeiroVisto: dataHoje, ultimoVisto: dataHoje },
    { codigoTipPrescricao: 7003, descricao: 'SORO FISIOLOGICO 0,9% 500ML', principioAtivo: null, viaAdministracao: null, codigoClasse: null, descricaoClasse: null, situacao: 'IGNORADO', atendimentosVistos: 12, ultimoAtendimento: 1234567, primeiroVisto: dataHoje, ultimoVisto: dataHoje }
  ];
  var acharSemRegra = function (cod) { return SEM_REGRA.filter(function (i) { return i.codigoTipPrescricao === cod })[0] };

  // ---------- Controle de acesso (em memoria) ----------
  var USUARIOS = [
    { usuario: 'DEMO', nome: 'ADMINISTRADOR DEMO', modulos: ['AGENDA', 'ROTULOS', 'MAPA', 'REGRAS', 'GERENCIAL', 'ACESSO'], fixo: true },
    { usuario: 'FARMA1', nome: 'FARMACÊUTICA EXEMPLO', modulos: ['AGENDA', 'ROTULOS', 'MAPA', 'MAPA_OPERAR'], fixo: false },
    { usuario: 'MANIP1', nome: 'MANIPULADOR EXEMPLO', modulos: ['AGENDA', 'MAPA', 'MAPA_OPERAR'], fixo: false },
    { usuario: 'GESTOR1', nome: 'GESTOR EXEMPLO', modulos: ['GERENCIAL'], fixo: false }
  ];

  // ---------- Gerencial: dados do periodo gerados a partir da data (estavel entre recarregamentos) ----------
  var MEDS_G = [['PACLITAXEL', 41], ['TRASTUZUMABE', 33], ['CARBOPLATINA', 29], ['DOCETAXEL', 21], ['GENCITABINA', 17], ['OXALIPLATINA', 14], ['ONDANSETRONA', 9]];
  var MANIPULADORES = [['ANA EXEMPLO', 70], ['BRUNO EXEMPLO', 46], ['CLARA EXEMPLO', 31]];
  var FARMACEUTICOS = [['DIANA EXEMPLO', 84], ['EDUARDO EXEMPLO', 63]];
  function gerencial(q) {
    var ini = new Date(q.get('dataInicio') + 'T12:00:00'), fim = new Date(q.get('dataFim') + 'T12:00:00');
    var medsF = q.getAll('medicamento'), manF = q.getAll('manipulador'), farF = q.getAll('farmaceutico'), stF = q.getAll('status');
    var dias = [], d = new Date(ini), n = 0;
    while (d <= fim && n < 366) {
      var dow = d.getDay(), i = Math.floor(d.getTime() / 86400000);
      var g = (dow === 0 || dow === 6) ? 0 : 8 + (i * 7) % 15;
      var l = g ? Math.max(0, g - (i % 4)) : 0, c = g ? i % 3 : 0;
      dias.push({ dia: d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()), geradas: g, liberadas: l, canceladas: c, tempoMedioMinutos: l ? 25 + (i * 3) % 18 : null });
      d.setDate(d.getDate() + 1); n++;
    }
    var fator = 1;
    function frac(lista, sel) { if (!sel.length) return 1; var t = 0, s = 0; lista.forEach(function (x) { t += x[1]; if (sel.indexOf(x[0]) >= 0) s += x[1] }); return t ? s / t : 1; }
    fator = frac(MEDS_G, medsF) * frac(MANIPULADORES, manF) * frac(FARMACEUTICOS, farF);
    dias = dias.map(function (x) { return { dia: x.dia, geradas: Math.round(x.geradas * fator), liberadas: Math.round(x.liberadas * fator), canceladas: Math.round(x.canceladas * fator), tempoMedioMinutos: x.tempoMedioMinutos }; });
    var soma = function (k) { return dias.reduce(function (a, x) { return a + x[k] }, 0) };
    var tot = { geradas: soma('geradas'), liberadas: soma('liberadas'), canceladas: soma('canceladas'), emAndamento: Math.min(3, soma('geradas') - soma('liberadas') - soma('canceladas')), tempoMedioMinutos: 31.4 };
    if (stF.length) { var m = stF.indexOf('LIBERADO') >= 0, cn = stF.indexOf('CANCELADO') >= 0, em = stF.indexOf('EM_ANDAMENTO') >= 0;
      dias = dias.map(function (x) { return { dia: x.dia, geradas: (m ? x.liberadas : 0) + (cn ? x.canceladas : 0), liberadas: m ? x.liberadas : 0, canceladas: cn ? x.canceladas : 0, tempoMedioMinutos: x.tempoMedioMinutos }; });
      tot = { geradas: soma('geradas'), liberadas: m ? soma('liberadas') : 0, canceladas: cn ? soma('canceladas') : 0, emAndamento: em ? 3 : 0, tempoMedioMinutos: 31.4 }; }
    var escala = tot.geradas / 164;
    function pess(lista, sel) { return lista.filter(function (x) { return !sel.length || sel.indexOf(x[0]) >= 0 }).map(function (x) { var qt = Math.round(x[1] * escala); return { nome: x[0], quantidade: qt, liberadas: Math.max(0, qt - 1), tempoMedioMinutos: 28 }; }).filter(function (x) { return x.quantidade > 0 }); }
    return { dataInicio: q.get('dataInicio'), dataFim: q.get('dataFim'), totais: tot, porDia: dias,
      medicamentos: MEDS_G.filter(function (x) { return !medsF.length || medsF.indexOf(x[0]) >= 0 }).map(function (x) { var qt = Math.round(x[1] * escala); return { medicamento: x[0], quantidade: qt, liberadas: Math.max(0, qt - 1), tempoMedioMinutos: 20 + x[1] % 9 }; }).filter(function (x) { return x.quantidade > 0 }),
      manipuladores: pess(MANIPULADORES, manF), farmaceuticos: pess(FARMACEUTICOS, farF),
      opcoes: { medicamentos: MEDS_G.map(function (x) { return x[0] }), manipuladores: MANIPULADORES.map(function (x) { return x[0] }), farmaceuticos: FARMACEUTICOS.map(function (x) { return x[0] }) } };
  }

  window.__demoRota = function (m, p, q, b) {
    if (p.indexOf('/api/auth/') === 0) return ok(LOGIN);
    if (p === '/api/medicamentos-sem-regra/resumo') return ok({ pendentes: SEM_REGRA.filter(function (i) { return i.situacao === 'ABERTO' }).length, ultimaVarredura: { em: agora(), dia: dataHoje, automatica: true, atendimentos: 23, comItemSemRegra: 2, erros: 0, interrompida: false } });
    if (p === '/api/medicamentos-sem-regra') return ok({ pendentes: SEM_REGRA.filter(function (i) { return i.situacao === 'ABERTO' || i.situacao === 'EXIGIDO' }), outros: SEM_REGRA.filter(function (i) { return i.situacao === 'IGNORADO' }) });
    var sr = /^\/api\/medicamentos-sem-regra\/(\d+)\/(ignorar|exigir|reabrir)$/.exec(p);
    if (sr) { var it = acharSemRegra(parseInt(sr[1], 10)); if (!it) return erro(404, 'Item não encontrado.'); it.situacao = sr[2] === 'ignorar' ? 'IGNORADO' : sr[2] === 'exigir' ? 'EXIGIDO' : 'ABERTO'; return ok(it); }
    if (p === '/api/medicamentos-sem-regra/varredura') return ok({ atendimentos: 23, consultados: 23, comItemSemRegra: 2, erros: 0, interrompida: false });
    if (p === '/api/gerencial/resumo') return ok(gerencial(q));
    if (p === '/api/regras-medicamento' && m === 'GET') return ok(REGRAS_LISTA);
    if (p === '/api/regras-medicamento/desativadas') return ok(REGRAS_OFF);
    if (p === '/api/regras-medicamento' && m === 'POST') { var nr = {}; for (var k1 in b) nr[k1] = b[k1]; nr.id = ++regraSeq; nr.ativo = true; REGRAS_LISTA.push(nr); return ok(nr); }
    var rg = /^\/api\/regras-medicamento\/(\d+)(\/reativar)?$/.exec(p);
    if (rg) {
      var r0 = achaRegra(parseInt(rg[1], 10)); if (!r0) return erro(404, 'Regra não encontrada.');
      if (rg[2]) { r0.ativo = true; REGRAS_OFF.splice(REGRAS_OFF.indexOf(r0), 1); REGRAS_LISTA.push(r0); return ok(r0); }
      if (m === 'PATCH') { for (var k2 in b) r0[k2] = b[k2]; return ok(r0); }
      if (m === 'DELETE') { r0.ativo = false; REGRAS_LISTA.splice(REGRAS_LISTA.indexOf(r0), 1); REGRAS_OFF.push(r0); return { status: 204 }; }
    }
    if (p === '/api/acesso/usuarios' && m === 'GET') return ok(USUARIOS);
    var ac = /^\/api\/acesso\/usuarios\/([^/]+)$/.exec(p);
    if (ac) {
      var us = decodeURIComponent(ac[1]).toUpperCase();
      var u0 = USUARIOS.filter(function (x) { return x.usuario === us })[0];
      if (m === 'DELETE') { if (u0) USUARIOS.splice(USUARIOS.indexOf(u0), 1); return { status: 204 }; }
      if (m === 'PUT') { if (!u0) { u0 = { usuario: us, nome: 'USUÁRIO EXEMPLO', modulos: [], fixo: false }; USUARIOS.push(u0); } u0.modulos = (b && b.modulos) || []; }
      if (!u0 && m === 'GET') return ok({ usuario: us, nome: 'USUÁRIO EXEMPLO', ativo: true, tipoPrestador: 3, papel: 'FARMACEUTICO', padrao: ['AGENDA', 'ROTULOS', 'MAPA'], extras: [], fixo: false });
      return ok({ usuario: u0.usuario, nome: u0.nome, ativo: true, tipoPrestador: 3, papel: 'FARMACEUTICO', padrao: ['AGENDA', 'ROTULOS', 'MAPA'], extras: u0.modulos.filter(function (x) { return ['AGENDA', 'ROTULOS', 'MAPA'].indexOf(x) < 0 }), fixo: u0.fixo });
    }
    if (p === '/api/medicamentos/marcas') return ok([MEDS[0]]);
    if (p === '/api/medicamentos') return ok(MEDS);
    if (p.indexOf('/api/soulmv/atendimentos') === 0) return ok(ATEND);
    if (p.indexOf('/api/rotulos/') === 0) {
      var r = rotulo(b);
      if (p.indexOf('/gerar') >= 0) {
        var n = ++idSeq; seq++;
        var o = ordem(n, r.nomePaciente, r.medicamento, r.diluente, r.doseTexto, 'RECEBIDO', null, null, [new Date().getHours(), new Date().getMinutes()]);
        o.dataCriacao = agora(); r.codigoBarras = o.codigoBarras; ORDENS.unshift(o);
      }
      return ok(r);
    }
    if (p === '/api/ordens' && m === 'GET') return ok(ORDENS);
    if (p === '/api/ordens/bipagem') {
      var o1 = acharOrdem(b && String(b.codigoBarras || '').trim());
      if (!o1) return erro(404, 'Código de barras não encontrado no mapa de hoje.');
      if (o1.status === 'RECEBIDO') { o1.status = 'MANIPULANDO'; o1.horaInicioManipulacao = agora(); o1.nomeManipulador = (b.responsavel || 'MANIPULADOR DEMO').toUpperCase() }
      else if (o1.status === 'MANIPULANDO') { o1.status = 'LIBERADO'; o1.horaLiberacao = agora() }
      else return erro(422, 'Esta ordem já foi liberada.');
      return ok(o1);
    }
    var g = /^\/api\/ordens\/([^/]+)\/(voltar|cancelar)$/.exec(p);
    if (g) {
      var o2 = acharOrdem(decodeURIComponent(g[1])); if (!o2) return erro(404, 'Ordem não encontrada.');
      if (g[2] === 'cancelar') { o2.status = 'CANCELADO'; o2.motivoCancelamento = (b && b.motivo) || 'Cancelado na demo' }
      else { o2.status = o2.status === 'LIBERADO' ? 'MANIPULANDO' : 'RECEBIDO'; o2.voltas++; o2.ultimaVoltaPor = 'DEMO'; o2.ultimaVoltaEm = agora() }
      return ok(o2);
    }
    if (p === '/api/ordens' && m === 'POST') {
      var o3 = ordem(++idSeq, b.nomePaciente, b.medicamento, b.diluente, '', 'RECEBIDO', null, null, [new Date().getHours(), new Date().getMinutes()]);
      ORDENS.unshift(o3); return ok(o3);
    }
    if (p.indexOf('/api/ordens/exportar') === 0) return erro(422, 'Exportação desativada na demonstração.');
    if (p === '/api/agenda') return ok(AGENDA);
    return ok(m === 'GET' ? [] : {});
  };
  try {
    if (!sessionStorage.getItem('sistema-farmacia-auth'))
      sessionStorage.setItem('sistema-farmacia-auth', JSON.stringify({ token: 'demo', nome: LOGIN.nome, papel: 'ADMIN', usuario: 'DEMO', origem: 'SENHA', modulos: LOGIN.modulos }));
  } catch (e) {}
})();
