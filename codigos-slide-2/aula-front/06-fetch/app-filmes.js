// ──────────────────────────────────────────────────────────
// app-filmes.js — Exercício 6 (Solução)
// Fetch POST para criar um filme na API
// ──────────────────────────────────────────────────────────

const API = "https://api.cinema.com/filmes";

// ── POST — Criar novo filme ───────────────────────────────
async function criarFilme(nome) {
  const resposta = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      nome: nome
    })
  });

  if (resposta.status === 201) {
    const novoFilme = await resposta.json();
    console.log("Filme criado:", novoFilme);
    carregarFilmes(); // recarrega a lista (definida abaixo)
  } else {
    console.log("Erro:", resposta.status);
  }
}

// ── GET — Buscar e exibir lista de filmes ─────────────────
async function carregarFilmes() {
  const lista = document.getElementById("lista-filmes");

  const resposta = await fetch(API);

  if (!resposta.ok) {
    lista.textContent = "Erro " + resposta.status;
    return;
  }

  const filmes = await resposta.json();

  lista.innerHTML = "";
  filmes.forEach((filme) => {
    const li = document.createElement("li");
    li.textContent = filme.nome;
    lista.appendChild(li);
  });
}

// Carregar filmes ao abrir a página
document.addEventListener("DOMContentLoaded", carregarFilmes);
