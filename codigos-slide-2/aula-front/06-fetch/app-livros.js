// ──────────────────────────────────────────────────────────
// app-livros.js — Fetch API: GET e POST para a Livraria
//
// Conecta com index.html (01-html/index.html)
// ──────────────────────────────────────────────────────────

const API = "https://api.livraria.com/livros"; // URL da API

// ── GET — Buscar e exibir lista de livros ─────────────────
async function carregarLivros() {
  const lista = document.getElementById("lista-livros");

  // 1. Envia requisição GET para a API
  const resposta = await fetch(API);

  // 2. Verifica o status HTTP (200-299 = ok)
  if (!resposta.ok) {
    lista.textContent = "Erro " + resposta.status;
    return;
  }

  // 3. Converte o corpo da resposta de JSON → objeto JavaScript
  const livros = await resposta.json();

  // 4. Limpa a lista e preenche com os dados recebidos
  lista.innerHTML = "";
  livros.forEach((livro) => {
    const li = document.createElement("li");
    li.textContent = livro.titulo + " -- " + livro.autor;
    lista.appendChild(li);
  });
}

// Exemplo de resposta da API (200 OK):
// [
//   { "id": 1, "titulo": "Dom Casmurro",  "autor": "Machado de Assis" },
//   { "id": 2, "titulo": "Grande Sertão", "autor": "Guimarães Rosa"   }
// ]

// ── POST — Criar novo livro ───────────────────────────────
async function criarLivro(titulo, autor) {

  // Monta a requisição POST com body JSON
  const resposta = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json" // avisa o servidor sobre o formato
    },
    body: JSON.stringify({
      titulo: titulo,
      autor:  autor
    })
  });

  if (resposta.status === 201) {
    // 201 Created: livro criado com sucesso
    const novoLivro = await resposta.json();
    console.log("Criado:", novoLivro);
    carregarLivros(); // recarrega a lista para mostrar o novo item
  }
}

// ── Formulário: interceptar o submit ─────────────────────
// Sem preventDefault(), o form faria reload da página.
document.getElementById("form-livro")
  .addEventListener("submit", (e) => {

    // Cancela o comportamento padrão (reload)
    e.preventDefault();

    const t = document.getElementById("campo-titulo").value;
    const a = document.getElementById("campo-autor").value;

    criarLivro(t, a);
  });

// ── Carregar livros assim que o HTML estiver pronto ───────
document.addEventListener("DOMContentLoaded", carregarLivros);
