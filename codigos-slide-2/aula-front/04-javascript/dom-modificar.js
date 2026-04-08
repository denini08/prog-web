// ──────────────────────────────────────────────────────────
// dom-modificar.js — Modificar elementos do DOM
// ──────────────────────────────────────────────────────────

// Primeiro seleciona o elemento
const titulo = document.querySelector("h1");

// ── Alterar texto ─────────────────────────────────────────
titulo.textContent = "Novo Título";

// ── Alterar estilo inline ─────────────────────────────────
titulo.style.color = "#003366";

// ── Adicionar/remover classes CSS ─────────────────────────
titulo.classList.add("destaque");    // adiciona a classe
titulo.classList.remove("destaque"); // remove a classe
titulo.classList.toggle("destaque"); // alterna (add/remove)

// ── Alterar atributo HTML ─────────────────────────────────
const link = document.querySelector("a");
link.setAttribute("href", "/catalogo");

// ── Fluxo padrão de interação com o DOM ──────────────────
// 1. SELECIONAR o elemento no DOM
// 2. ESCUTAR um evento (click, submit, keydown...)
// 3. MODIFICAR o DOM na resposta ao evento
const btn = document.getElementById("btn-buscar");

btn.addEventListener("click", () => {
  titulo.textContent = "Buscando...";
  titulo.style.color = "gray";
});
