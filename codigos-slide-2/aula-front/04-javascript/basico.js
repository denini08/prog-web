// ──────────────────────────────────────────────────────────
// basico.js — Conceitos fundamentais de JavaScript
// Variáveis, funções, arrow functions e eventos
// ──────────────────────────────────────────────────────────

// ── Variáveis ────────────────────────────────────────────
// const: valor não muda (prefira sempre que possível)
const titulo = "Dom Casmurro";
// let: valor pode ser reatribuído
let preco = 39.90;

// ── Função tradicional ────────────────────────────────────
function formatar(livro) {
  return livro + " - R$ " + preco;
}

console.log(formatar(titulo)); // "Dom Casmurro - R$ 39.9"

// ── Arrow function (sintaxe moderna) ─────────────────────
// Equivalente a: function dobrar(n) { return n * 2; }
const dobrar = (n) => n * 2;

console.log(dobrar(5)); // 10

// ── Evento: reage ao clique do usuário ───────────────────
// getElementById busca o elemento pelo atributo id="btn-buscar"
const btn = document.getElementById("btn-buscar");

btn.addEventListener("click", () => {
  // executa quando o usuário clica
  carregarLivros();
});

// ── Nota ─────────────────────────────────────────────────
// carregarLivros() está definida em app-livros.js
