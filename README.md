# VerKids Óptica Infantil — site institucional

Site de uma óptica infantil em Matinhos (PR), dirigido aos pais e
responsáveis. Marca temporária **VerKids** (logo em SVG inline, sem
arquivo de imagem) — trocar nome/logo pelos definitivos quando houver.

## Direção visual (conforme guia de site profissional para o segmento)

- **Cores pastel suaves:** azul claro de fundo, menta, amarelo suave e
  pêssego nos destaques; azul-petróleo como cor principal de ação
- **Tipografia arredondada e limpa:** Quicksand (títulos) + Nunito (texto)
- **Botões grandes** (mín. 52px) — pensados para os pais no celular
- Mascote leve: corujinha de óculos em SVG no hero
- Fotos de crianças usando óculos (ilustrativas) em hero, idades,
  sobre e blog

## Estrutura

1. **Início** — especialização em infantil, CTAs, selos de confiança
2. **Por idade** — cards com foto que filtram o catálogo
3. **Catálogo** — filtros por **idade, material e cor** (combinados),
   favoritos salvos no navegador, preços com lente inclusa
4. **Monte o seu** — simulador de formato/cor/lente com resumo de valores
5. **Serviços** — exame infantil, ajuste/manutenção, lentes para
   crianças, orientação aos pais, entrega e garantia
6. **Guia de medidas** — abas por idade (aro/ponte/haste) + guias para
   download em `assets/guia-de-medidas.txt` e
   `assets/guia-de-cuidados.txt`
7. **Sobre** — história, missão e diferenciais
8. **Blog dos pais** — artigos educativos com leitura em modal
   ("5 sinais de que seu filho precisa de uma consulta" etc.)
9. **Depoimentos** — substituir por avaliações reais (Google etc.)
10. **Contato e agendamento** — WhatsApp, endereço, horários, **mapa**
    (Google Maps) e formulário simples com escolha de dia/horário em
    botões grandes, confirmação com protocolo via WhatsApp
11. **Dúvidas frequentes** e rodapé completo
12. **Botão fixo de WhatsApp** em toda a página

## Como rodar

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Antes de publicar (dados de exemplo, marcados com *)

- Nome/logo temporários "VerKids"
- Telefone/WhatsApp `(41) 99999-9999`, endereço em Matinhos/PR, e-mail
- Produtos, materiais, medidas e preços em `PRODUCTS` (`js/script.js`)
- Depoimentos: trocar por avaliações reais de pais/clientes
- Fotos: substituir por fotos reais da loja/equipe quando disponíveis
- Condições comerciais (10x, Pix −5%, 12 meses, 7 dias): confirmar
