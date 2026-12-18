/* guia.js — Alan (Bizzu), 17/12. Copiar e progresso dos guias. Nada sai do aparelho:
   o progresso fica só no localStorage do navegador de quem lê. Sem rede, sem cookie.
   Contrato com o HTML (a Musa faz o visual):
   - <body data-guia="time">                         nome do guia (chave do progresso)
   - <button data-copiar="#id" hidden>Copiar</button> copia o texto do elemento #id
   - <section data-passo="1"> … <button data-feito hidden>Marcar como feito</button>
   - <span data-feitos>0</span> de <span data-total>7</span>  (contador)
   - [data-so-js] aparece só quando o JS roda (os botões e o contador nascem com hidden)
   Estados: a seção ganha .feito; o botão ganha aria-pressed="true" e o texto "Feito ✓". */
(function () {
  "use strict";
  var guia = document.body.getAttribute("data-guia") || "guia";
  var CHAVE = "bizzu-guia:" + guia + ":feitos";
  document.querySelectorAll("[data-copiar],[data-feito],[data-so-js]").forEach(function (el) { el.hidden = false; });

  function copiar(texto) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texto);
    return new Promise(function (ok, erro) {
      var t = document.createElement("textarea");
      t.value = texto; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy") ? ok() : erro(); } catch (e) { erro(e); }
      document.body.removeChild(t);
    });
  }
  document.querySelectorAll("[data-copiar]").forEach(function (b) {
    var original = b.textContent;
    b.addEventListener("click", function () {
      var alvo = document.querySelector(b.getAttribute("data-copiar"));
      if (!alvo) return;
      copiar(alvo.innerText.trim()).then(function () {
        b.textContent = "Copiado ✓"; b.classList.add("copiado");
      }, function () { b.textContent = "Selecione e copie"; }).then(function () {
        setTimeout(function () { b.textContent = original; b.classList.remove("copiado"); }, 2000);
      });
    });
  });

  function ler() { try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { return []; } }
  function gravar(l) { try { localStorage.setItem(CHAVE, JSON.stringify(l)); } catch (e) {} }
  var passos = document.querySelectorAll("[data-passo]");
  function pintar() {
    var feitos = ler();
    passos.forEach(function (p) {
      var n = p.getAttribute("data-passo"), f = feitos.indexOf(n) >= 0, b = p.querySelector("[data-feito]");
      p.classList.toggle("feito", f);
      if (b) { b.setAttribute("aria-pressed", f ? "true" : "false"); b.textContent = f ? "Feito ✓" : "Marcar como feito"; }
    });
    document.querySelectorAll("[data-feitos]").forEach(function (s) { s.textContent = feitos.filter(function (n) { return document.querySelector('[data-passo="' + n + '"]'); }).length; });
    document.querySelectorAll("[data-total]").forEach(function (s) { s.textContent = passos.length; });
  }
  passos.forEach(function (p) {
    var b = p.querySelector("[data-feito]");
    if (!b) return;
    b.addEventListener("click", function () {
      var l = ler(), n = p.getAttribute("data-passo"), i = l.indexOf(n);
      if (i >= 0) l.splice(i, 1); else l.push(n);
      gravar(l); pintar();
    });
  });
  pintar();
})();
