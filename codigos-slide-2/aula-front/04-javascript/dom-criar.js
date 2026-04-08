// ──────────────────────────────────────────────────────────
// dom-criar.js — Criar e inserir novos elementos no DOM
// ──────────────────────────────────────────────────────────

// Seleciona a lista onde os itens serão adicionados
const lista = document.getElementById("lista-livros");

// ── Cria <li>Dom Casmurro</li> e adiciona na <ul> ─────────
const item = document.createElement("li"); // cria o elemento
item.textContent = "Dom Casmurro";          // define o texto
lista.appendChild(item);                    // insere no DOM

// ── Exemplo completo: criar vários itens ─────────────────
const livros = ["Dom Casmurro", "Grande Sertão", "O Cortiço"];

livros.forEach((titulo) => {
  const li = document.createElement("li");
  li.textContent = titulo;
  lista.appendChild(li);
});

// ── Limpar a lista antes de recriar ──────────────────────
// Útil ao recarregar dados da API para evitar duplicatas
lista.innerHTML = "";
