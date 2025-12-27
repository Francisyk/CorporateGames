let amigos = [];

const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');

function abrirModal(texto) {
  modalText.textContent = texto;
  modal.classList.add('active');
}

function fecharModal() {
  modal.classList.remove('active');
}

function normalizarNome(nome) {
  return nome.trim().toLowerCase();
}

function adicionar() {
  const input = document.getElementById('nome-amigo');
  const nome = input.value;

  if (!nome.trim()) {
    abrirModal('Please provide a name.');
    return;
  }

  const nomeNormalizado = normalizarNome(nome);

  const jaExiste = amigos.some(
    amigo => normalizarNome(amigo) === nomeNormalizado
  );

  if (jaExiste) {
    abrirModal('This name is already on the list.');
    return;
  }

  amigos.push(nome);
  renderizarLista();
  input.value = '';
}

function renderizarLista() {
  const lista = document.getElementById('lista-amigos');
  lista.innerHTML = '';

  amigos.forEach(amigo => {
    const li = document.createElement('li');
    li.textContent = amigo;
    lista.appendChild(li);
  });
}

function sortear() {
  if (amigos.length < 4) {
    abrirModal('Please add at least four names.');
    return;
  }

  embaralhar(amigos);

  const resultado = document.getElementById('lista-sorteio');
  resultado.innerHTML = '';

  amigos.forEach((amigo, index) => {
    const proximo =
      index === amigos.length - 1 ? amigos[0] : amigos[index + 1];

    const linha = document.createElement('div');
    linha.textContent = `${amigo} → ${proximo}`;
    resultado.appendChild(linha);
  });
}

function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
}

function voltar() {
  window.location.href = 'index.html';
}
