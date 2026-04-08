// ──────────────────────────────────────────────────────────
// dom-selecao.js — Selecionar elementos no DOM
// ──────────────────────────────────────────────────────────

// ── getElementById ────────────────────────────────────────
// Retorna exatamente 1 elemento com id="lista-livros"
const lista = document.getElementById("lista-livros");

// ── querySelector ─────────────────────────────────────────
// Aceita qualquer seletor CSS; retorna o PRIMEIRO que casar
const titulo = document.querySelector("h1");

// Exemplos com outros seletores:
const primeiroBotao = document.querySelector("button");
const destaque      = document.querySelector(".destaque");  // por classe
const enviar        = document.querySelector("#btn-enviar"); // por id

// ── querySelectorAll ──────────────────────────────────────
// Retorna TODOS os elementos que casam (NodeList)
const itens = document.querySelectorAll("li");

// Para percorrer:
itens.forEach((item) => {
  console.log(item.textContent);
});
