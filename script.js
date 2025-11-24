// Seleção de elementos
const nome = document.getElementById('nome');
const quantidade = document.getElementById('quantidade');
const valor = document.getElementById('valor');
const addProduto = document.getElementById('addProduto');
const listaProdutos = document.getElementById('listaProdutos');
const apagarTodos = document.getElementById('apagarTodos');
const salvarLista = document.getElementById('salvarLista');
const abrirListas = document.getElementById('abrirListas');
const listasSalvasContainer = document.getElementById('listasSalvasContainer');
const listasSalvas = document.getElementById('listasSalvas');

let produtos = JSON.parse(localStorage.getItem('produtos')) || [];

// Função para renderizar lista de produtos
function renderProdutos() {
  listaProdutos.innerHTML = '<li class="collection-header"><h5>Produtos</h5></li>';
  produtos.forEach((p, index) => {
    const li = document.createElement('li');
    li.className = 'collection-item';
    li.innerHTML = `
      ${p.nome} - Qtd: ${p.quantidade} - Valor Unitário: R$ ${p.valor.toFixed(2)} - Total: R$ ${(p.quantidade*p.valor).toFixed(2)}
      <a class="btn red small" onclick="apagarProduto(${index})">Apagar</a>
    `;
    listaProdutos.appendChild(li);
  });
  localStorage.setItem('produtos', JSON.stringify(produtos));
}

// Adicionar produto
addProduto.addEventListener('click', () => {
  if(nome.value && quantidade.value > 0 && valor.value >= 0){
    produtos.push({
      nome: nome.value,
      quantidade: parseInt(quantidade.value),
      valor: parseFloat(valor.value)
    });
    nome.value = '';
    quantidade.value = 1;
    valor.value = 0;
    renderProdutos();
  } else {
    M.toast({html: 'Preencha todos os campos corretamente!', classes: 'red'});
  }
});

// Apagar produto individual
function apagarProduto(index){
  produtos.splice(index,1);
  renderProdutos();
}

// Apagar todos
apagarTodos.addEventListener('click', () => {
  produtos = [];
  renderProdutos();
});

// Salvar lista
salvarLista.addEventListener('click', () => {
  if(produtos.length === 0){
    M.toast({html: 'Lista vazia!', classes: 'red'});
    return;
  }
  const savedLists = JSON.parse(localStorage.getItem('listasSalvas')) || [];
  const data = new Date().toLocaleString();
  savedLists.push({data, produtos});
  localStorage.setItem('listasSalvas', JSON.stringify(savedLists));
  M.toast({html: 'Lista salva!', classes: 'green'});
});

// Abrir listas salvas
abrirListas.addEventListener('click', () => {
  listasSalvasContainer.style.display = 'block';
  renderListasSalvas();
});

function renderListasSalvas(){
  listasSalvas.innerHTML = '<li class="collection-header"><h5>Listas Salvas</h5></li>';
  const savedLists = JSON.parse(localStorage.getItem('listasSalvas')) || [];
  savedLists.forEach((lista, index) => {
    const li = document.createElement('li');
    li.className = 'collection-item';
    li.innerHTML = `
      <strong>${lista.data}</strong> - ${lista.produtos.length} produtos
      <a class="btn red small" onclick="apagarLista(${index})">Apagar</a>
      <a class="btn blue small" onclick="abrirLista(${index})">Abrir</a>
    `;
    listasSalvas.appendChild(li);
  });
}

// Apagar lista salva
function apagarLista(index){
  const savedLists = JSON.parse(localStorage.getItem('listasSalvas')) || [];
  savedLists.splice(index,1);
  localStorage.setItem('listasSalvas', JSON.stringify(savedLists));
  renderListasSalvas();
}

// Abrir lista salva
function abrirLista(index){
  const savedLists = JSON.parse(localStorage.getItem('listasSalvas')) || [];
  produtos = savedLists[index].produtos;
  renderProdutos();
  M.toast({html: 'Lista aberta!', classes: 'green'});
}

// Inicialização
renderProdutos();
