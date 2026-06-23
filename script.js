// ============================================================
// VARIÁVEIS GLOBAIS
// Todos os lançamentos ficam num único array.
// Cada item tem um campo "mes" (número 1-12) para separar.
// ============================================================
let lancamentos = [];
let proximoId   = 1;
let mesAtual    = 0; // mês sendo visualizado (1 = janeiro…12 = dezembro)

const NOMES_MESES = [
  'Janeiro','Fevereiro','Março','Abril',
  'Maio','Junho','Julho','Agosto',
  'Setembro','Outubro','Novembro','Dezembro'
];

// FUNÇÃO: formatar valor em moeda brasileira
function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}


// FUNÇÃO: formatar data de yyyy-mm-dd para dd/mm
function formatarData(dataStr) {
  const partes = dataStr.split('-');
  return partes[2] + '/' + partes[1];
}

// FUNÇÃO: retorna apenas os lançamentos do mês informado
function lancamentosDomes(mes) {
  let resultado = [];
  for (let i = 0; i < lancamentos.length; i++) {
    if (lancamentos[i].mes === mes) {
      resultado.push(lancamentos[i]);
    }
  }
  return resultado;
}

// FUNÇÃO: navegar para a tela de um mês específico
function abrirMes(mes) {
  mesAtual = mes;

  // Atualiza o subtítulo da capa e o rodapé com o nome do mês
  document.getElementById('capa-mes-atual').innerHTML = NOMES_MESES[mes - 1].toLowerCase() + ' de 2026';
  document.getElementById('rodape-mes').innerHTML     = NOMES_MESES[mes - 1].toLowerCase();

  // Define a data padrão do formulário como o 1º dia do mês selecionado
  const mesStr = String(mes).padStart(2, '0');
  const hoje   = new Date();
  // Se for o mês atual, usa o dia de hoje; senão usa o dia 1
  if (mes === hoje.getMonth() + 1) {
    const dia = String(hoje.getDate()).padStart(2, '0');
    document.getElementById('data').value = '2026-' + mesStr + '-' + dia;
  } else {
    document.getElementById('data').value = '2026-' + mesStr + '-01';
  }

  // Renderiza os dados do mês e troca de tela
  renderizarLista();
  atualizarResumo();
  trocarTela('tela-caderno');
}

// FUNÇÃO: voltar para a grade de meses
function voltarParaMeses() {
  mesAtual = 0;
  renderizarGrade();
  trocarTela('tela-meses');
}

// FUNÇÃO: troca qual tela está visível
function trocarTela(idTela) {
  const telas = document.querySelectorAll('.tela');
  for (let i = 0; i < telas.length; i++) {
    telas[i].classList.remove('ativa');
  }
  document.getElementById(idTela).classList.add('ativa');
}

// FUNÇÃO: renderizar a grade de meses na tela inicial
// Mostra todos os 12 meses com o saldo de cada um
function renderizarGrade() {
  const grade = document.getElementById('grade-meses');
  let html = '';

  for (let m = 1; m <= 12; m++) {
    const itens = lancamentosDomes(m);

    // Calcula o saldo do mês para exibir no card
    let entradas = 0;
    let saidas   = 0;
    for (let i = 0; i < itens.length; i++) {
      if (itens[i].tipo === 'receita') { entradas += itens[i].valor; }
      else                             { saidas   += itens[i].valor; }
    }
    const saldo = entradas - saidas;

    // Define o texto e a classe de cor do saldo
    let saldoTexto  = '&nbsp;';
    let saldoClasse = '';
    if (itens.length > 0) {
      saldoTexto  = formatarMoeda(saldo);
      saldoClasse = saldo >= 0 ? 'card-mes__saldo--positivo' : 'card-mes__saldo--negativo';
    }

    html += '<button class="card-mes" onclick="abrirMes(' + m + ')">';
    html += '  <span class="card-mes__nome">' + NOMES_MESES[m - 1].toLowerCase() + '</span>';
    html += '  <span class="card-mes__saldo ' + saldoClasse + '">' + saldoTexto + '</span>';
    html += '</button>';
  }

  grade.innerHTML = html;
}

// FUNÇÃO: atualizar os carimbos de resumo do mês atual
function atualizarResumo() {
  const itens = lancamentosDomes(mesAtual);
  let totalEntradas = 0;
  let totalSaidas   = 0;

  for (let i = 0; i < itens.length; i++) {
    if (itens[i].tipo === 'receita') {
      totalEntradas = totalEntradas + itens[i].valor;
    } else {
      totalSaidas = totalSaidas + itens[i].valor;
    }
  }

  const saldo = totalEntradas - totalSaidas;

  document.getElementById('total-entradas').innerHTML = formatarMoeda(totalEntradas);
  document.getElementById('total-saidas').innerHTML   = formatarMoeda(totalSaidas);
  document.getElementById('saldo').innerHTML          = formatarMoeda(saldo);

  // Cor do saldo: vermelho se negativo, azul se positivo
  if (saldo < 0) {
    document.getElementById('saldo').style.color = 'var(--vermelho)';
  } else {
    document.getElementById('saldo').style.color = 'var(--azul-margem)';
  }

  // Contador de lançamentos
  const total = itens.length;
  if (total === 1) {
    document.getElementById('contagem').innerHTML = '1 lançamento';
  } else {
    document.getElementById('contagem').innerHTML = total + ' lançamentos';
  }
}

// FUNÇÃO: renderizar a lista de lançamentos do mês atual
function renderizarLista() {
  const lista = document.getElementById('lista-lancamentos');
  const itens = lancamentosDomes(mesAtual);

  if (itens.length === 0) {
    lista.innerHTML = '<p class="historico-vazio">Nenhum lançamento registrado ainda.</p>';
    return;
  }

  let html = '';
  for (let i = 0; i < itens.length; i++) {
    const item      = itens[i];
    const classeVal = item.tipo === 'receita' ? 'registro__valor--entrada' : 'registro__valor--saida';
    const sinal     = item.tipo === 'receita' ? '+' : '−';
    const cat       = item.categoria !== '' ? item.categoria : '—';

    html += '<div class="registro" id="registro-' + item.id + '">';
    html += '  <span class="registro__data">'  + formatarData(item.data) + '</span>';
    html += '  <span class="registro__desc">'  + item.descricao          + '</span>';
    html += '  <span class="registro__cat">'   + cat                     + '</span>';
    html += '  <span class="registro__valor '  + classeVal + '">' + sinal + ' ' + formatarMoeda(item.valor) + '</span>';
    html += '  <button class="btn-excluir" onclick="excluirLancamento(' + item.id + ')" aria-label="Excluir">✕</button>';
    html += '</div>';
  }

  lista.innerHTML = html;
  lista.scrollTop = 0;
}

// FUNÇÃO: excluir um lançamento pelo ID
function excluirLancamento(id) {
  let novaLista = [];
  for (let i = 0; i < lancamentos.length; i++) {
    if (lancamentos[i].id !== id) {
      novaLista.push(lancamentos[i]);
    }
  }
  lancamentos = novaLista;
  salvarNoStorage();
  renderizarLista();
  atualizarResumo();
  renderizarGrade();
}

// FUNÇÃO: limpar mensagens de erro do formulário
function limparErros() {
  const erros  = ['erro-descricao', 'erro-valor', 'erro-data'];
  const campos = ['campo-descricao', 'campo-valor', 'campo-data'];
  for (let i = 0; i < erros.length; i++) {
    document.getElementById(erros[i]).classList.remove('visivel');
    document.getElementById(campos[i]).classList.remove('campo-erro');
  }
}

// FUNÇÃO: exibir mensagem de sucesso temporária
function exibirSucesso() {
  const msg = document.getElementById('sucesso-msg');
  msg.classList.add('visivel');
  setTimeout(function() {
    msg.classList.remove('visivel');
  }, 2500);
}

// FUNÇÃO: salvar lançamentos no localStorage
function salvarNoStorage() {
  localStorage.setItem('caderno-financeiro', JSON.stringify(lancamentos));
  localStorage.setItem('caderno-proximo-id', String(proximoId));
}

// FUNÇÃO: carregar lançamentos do localStorage
function carregarDoStorage() {
  const dados   = localStorage.getItem('caderno-financeiro');
  const idSalvo = localStorage.getItem('caderno-proximo-id');
  if (dados)   { lancamentos = JSON.parse(dados); }
  if (idSalvo) { proximoId  = Number(idSalvo); }
}

// FUNÇÃO: registrar novo lançamento no mês atual
function registrarLancamento() {
  const descricao = document.getElementById('descricao').value;
  const valor     = document.getElementById('valor').value;
  const data      = document.getElementById('data').value;
  const tipo      = document.querySelector('input[name="tipo"]:checked').value;
  const categoria = document.getElementById('categoria').value;

  // Limpa erros anteriores antes de validar
  limparErros();

  // Validação inline — marca cada campo com erro individualmente
  let temErro = false;

  if (descricao.trim() === '') {
    document.getElementById('erro-descricao').classList.add('visivel');
    document.getElementById('campo-descricao').classList.add('campo-erro');
    temErro = true;
  }

  if (valor === '' || Number(valor) <= 0) {
    document.getElementById('erro-valor').classList.add('visivel');
    document.getElementById('campo-valor').classList.add('campo-erro');
    temErro = true;
  }

  if (data === '') {
    document.getElementById('erro-data').classList.add('visivel');
    document.getElementById('campo-data').classList.add('campo-erro');
    temErro = true;
  }

  // Se houver qualquer erro, interrompe sem registrar
  if (temErro) { return; }

  // Cria o objeto do lançamento com o mês atual
  const novoLancamento = {
    id:        proximoId,
    mes:       mesAtual,
    descricao: descricao.trim(),
    valor:     Number(valor),
    data:      data,
    tipo:      tipo,
    categoria: categoria
  };

  lancamentos.push(novoLancamento);
  proximoId = proximoId + 1;

  // Persiste no localStorage
  salvarNoStorage();

  renderizarLista();
  atualizarResumo();
  renderizarGrade();
  exibirSucesso();

  // Limpa o formulário
  document.getElementById('descricao').value = '';
  document.getElementById('valor').value     = '';
  document.getElementById('categoria').value = '';
  document.getElementById('descricao').focus();
}

// Carrega dados salvos do localStorage. Se não houver nada
// salvo ainda, insere os dados de teste para demonstração.
carregarDoStorage();

if (lancamentos.length === 0) {
  const dadosTeste = [
    { mes: 6, descricao: 'Salário junho',      valor: 3200.00, data: '2026-06-01', tipo: 'receita', categoria: 'Salário'      },
    { mes: 6, descricao: 'Aluguel',            valor:  950.00, data: '2026-06-02', tipo: 'despesa', categoria: 'Moradia'      },
    { mes: 6, descricao: 'Freelance site',     valor:  800.00, data: '2026-06-03', tipo: 'receita', categoria: 'Freelance'    },
    { mes: 6, descricao: 'Supermercado',       valor:  320.50, data: '2026-06-05', tipo: 'despesa', categoria: 'Alimentação'  },
    { mes: 6, descricao: 'Conta de luz',       valor:  187.30, data: '2026-06-07', tipo: 'despesa', categoria: 'Moradia'      },
    { mes: 6, descricao: 'Uber',               valor:   45.00, data: '2026-06-09', tipo: 'despesa', categoria: 'Transporte'   },
    { mes: 6, descricao: 'Dividendos',         valor:  210.00, data: '2026-06-10', tipo: 'receita', categoria: 'Investimento' },
    { mes: 6, descricao: 'Academia',           valor:   99.90, data: '2026-06-11', tipo: 'despesa', categoria: 'Saúde'        },
    { mes: 6, descricao: 'Jantar aniversário', valor:  130.00, data: '2026-06-13', tipo: 'despesa', categoria: 'Lazer'        },
    { mes: 6, descricao: 'Curso online',       valor:   79.90, data: '2026-06-15', tipo: 'despesa', categoria: 'Educação'     }
  ];

  for (let i = 0; i < dadosTeste.length; i++) {
    lancamentos.push({ id: proximoId, ...dadosTeste[i] });
    proximoId = proximoId + 1;
  }

  salvarNoStorage();
}

renderizarGrade();
