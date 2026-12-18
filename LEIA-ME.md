# Materiais do direct — site estático

Feito pela Musa em 17/12, a pedido do Jefferson (o guia TIME virou site). A construção e a hospedagem ficam com o Alan.

- Site estático puro: sem build, sem JS, sem formulário, sem cookie, sem analytics e sem fonte ou recurso externo.
- 17/12 ~23:20: o formato mudou para passo a passo (pedido do Jefferson). Agora valem `guia.css` (Musa), `guia.js` (Alan), `time/` e `_modelo/`. A versão 1 ficou em `_versao1-time/`, que usava o `estilo.css` antigo e não vai ao ar.
- `estilo.css` (v1): o modelo antigo, com as cores da marca e a Inter Tight (licença OFL) em `fontes/`.
- `time/`: o guia TIME, com as 7 partes do PDF. O texto vem da nota "2026-12-17 - Material TIME - texto do PDF" da Nina.
- `_modelo/`: o esqueleto para os próximos materiais (VOZ, CELULAR, LIMITE…). Copie a pasta para `/<palavra>/` e troque os [colchetes].
- Os caminhos são relativos: funciona em `dominio/time/` ou em qualquer subpasta.
- Depois de publicar, troque o `og:image` pelo endereço absoluto.
- Vem com `noindex`, porque o material é para quem chega pelo direct. Tirar o `noindex` é decisão do Jefferson.
- Nada vai ao ar sem a prévia e o ✅ do Jefferson (manual, item 8).
