// ──────────────────────────────────────────────────────────
// adicionar-filme.js — Exercício 4 (Solução)
// Cria um <li> com o nome do filme e insere em #lista-filmes
// ──────────────────────────────────────────────────────────

function adicionarFilme(nome) {
  // 1. Seleciona a lista no DOM
  const lista = document.getElementById("lista-filmes");

  // 2. Cria um novo elemento <li>
  const item = document.createElement("li");

  // 3. Define o texto do item
  item.textContent = nome;

  // 4. Insere o item no final da lista
  lista.appendChild(item);
}

// Uso:
adicionarFilme("Inception");
adicionarFilme("Interstellar");
