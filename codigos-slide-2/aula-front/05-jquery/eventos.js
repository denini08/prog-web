// ──────────────────────────────────────────────────────────
// eventos.js — jQuery: click, hide, show e toggle
//
// Requer jQuery carregado no HTML antes deste script:
// <script src="https://code.jquery.com/jquery-3.7.0.min.js"></script>
// ──────────────────────────────────────────────────────────

// $(document).ready() garante que o HTML já foi carregado
// antes de o código tentar selecionar elementos.
$(document).ready(function () {

  // ── Evento de clique ─────────────────────────────────
  // JS puro: btn.addEventListener("click", fn)
  $("#btn-buscar").click(function () {
    alert("Botão clicado!");
  });

  // ── Esconder elemento (display: none) ────────────────
  // JS puro: el.style.display = "none"
  $("#btn-ocultar").click(function () {
    $("#lista-livros").hide();
  });

  // ── Mostrar elemento ─────────────────────────────────
  // JS puro: el.style.display = ""
  $("#btn-mostrar").click(function () {
    $("#lista-livros").show();
  });

  // ── Toggle (alterna entre oculto e visível) ───────────
  // JS puro: el.classList.toggle("hidden")
  $("#btn-toggle").click(function () {
    $(".detalhes").toggle();
  });

});

// ── Comparação: JS puro vs jQuery ────────────────────────
//
//  JS puro                      jQuery
//  ─────────────────────────    ────────────────────────
//  .addEventListener("click",   .click(fn)
//    fn)                        .on("click", fn)
//  el.style.display = "none"    .hide()
//  el.style.display = ""        .show()
//  el.classList.toggle(...)     .toggle()
