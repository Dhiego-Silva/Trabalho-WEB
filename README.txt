================================================================
  CADERNO FINANCEIRO — Documentação do Projeto
================================================================

NOME DO PROJETO
---------------
Caderno Financeiro — Controle de Receitas e Despesas


INTEGRANTES DA EQUIPE
----------------------
[Dhiego Felisberto da Silva]
[Lorran Ney Silva dos Santos]
[Kaio Vinicius Soares Luiz]


OBJETIVO DA APLICAÇÃO
----------------------
O Caderno Financeiro é um sistema de controle financeiro pessoal
desenvolvido em HTML, CSS e JavaScript. Seu objetivo é permitir
que o usuário registre suas receitas e despesas mês a mês, 
acompanhe o saldo de cada período e visualize o histórico de
lançamentos de forma simples e organizada.

A identidade visual foi inspirada em um caderno físico de
anotações, com papel creme, linhas pautadas, tipografia
manuscrita e carimbos — tornando a experiência mais familiar
e intuitiva para o usuário.


PRINCIPAIS FUNCIONALIDADES DESENVOLVIDAS
-----------------------------------------
- Tela inicial com grade dos 12 meses do ano
- Exibição do saldo de cada mês diretamente nos cards
- Navegação entre a tela de meses e o caderno do mês
- Registro de lançamentos com tipo (entrada/saída),
  descrição, valor, data e categoria
- Validação de campos obrigatórios com mensagens de erro
  exibidas diretamente no formulário (sem popups)
- Mensagem de confirmação ao registrar um lançamento
- Cálculo automático de entradas, saídas e saldo do mês
- Histórico de lançamentos com scroll para até 4 itens visíveis
- Exclusão individual de lançamentos
- Persistência de dados via localStorage (os dados são
  mantidos mesmo após fechar e reabrir o navegador)
- Layout responsivo para dispositivos móveis


DIFICULDADES ENCONTRADAS
-------------------------
- Separar os lançamentos por mês dentro de um único array,
  garantindo que cada tela exiba apenas os dados corretos
- Implementar a navegação entre telas sem uso de múltiplos
  arquivos HTML, controlando visibilidade via CSS e JS
- Substituir os alertas de validação por mensagens inline
  sem interferir no layout do formulário
- Integrar o localStorage de forma que os dados de teste
  sejam carregados apenas na primeira abertura do sistema


TECNOLOGIAS UTILIZADAS
-----------------------
- HTML5
- CSS3 (variáveis, grid, flexbox, media queries, transições)
- JavaScript (manipulação do DOM, eventos, localStorage)
- Google Fonts: Caveat e Special Elite
