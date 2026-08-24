# Drogaria São Camilo — protótipo de e-commerce

Landing page navegável simulando a stack proposta: **WordPress + WooCommerce (back) + tema Astra (front)**,
com a identidade visual da drogaria e o diferencial do projeto: **estoque separado por unidade**.

```
são camilo/
├── index.html                      página completa
├── assets/css/astra-sao-camilo.css child theme conceitual do Astra
├── assets/js/dados.js              "payload" da WooCommerce REST API + estoque por filial
└── assets/js/loja.js               comportamento (seletor de filial, estoque, mini-cart)
```

Para abrir: dê duplo clique em `index.html`, ou rode um servidor local:

```bash
python -m http.server 4173
```

---

## 1. Identidade visual aplicada

Extraída do logo e traduzida para os **Global Colors do Astra** (Customizer → Global → Colors),
o que faz o site inteiro herdar a paleta sem CSS espalhado:

| Token Astra | Cor | Uso |
|---|---|---|
| `--ast-global-color-0` | `#12276b` | azul da marca — menu, títulos, links |
| `--ast-global-color-1` | `#0b1740` | azul profundo — topbar, footer |
| `--ast-global-color-2` | `#ce0e2d` | vermelho da cruz — CTAs, ofertas, destaques |
| `--ast-global-color-6` | `#f4f6fb` | fundo alternado de seções |
| `--ast-global-color-8` | `#101828` | quase-preto do contorno do logo |

A cruz do logo foi redesenhada em **SVG inline** (`<symbol id="sc-mark">`), então escala sem perder
qualidade e serve de favicon. No WordPress, ela vira o *Site Logo* do Astra.

## 2. O que é Astra e o que é WooCommerce

O botão flutuante **"Ver camadas Astra / Woo"** (canto inferior direito) liga um overlay que rotula
cada bloco da página. Útil na reunião de apresentação.

| Camada | Componentes no protótipo |
|---|---|
| **Astra** | Above Header, Header Builder (logo + busca + ações), Primary Menu, containers `.ast-container`, botões `.ast-button`, Footer Builder com 4 widgets |
| **WooCommerce** | `.woocommerce-product-search`, `ul.products > li.product`, `.onsale`, `.woocommerce-Price-amount`, `.add_to_cart_button`, mini-cart (`widget_shopping_cart`), `.woocommerce-message` |

As classes usadas são propositalmente as **reais** do Astra e do Woo — o CSS deste protótipo é
aproveitável quase direto como *child theme*.

## 3. O diferencial: estoque por filial

Fluxo demonstrado na página:

1. O visitante escolhe a unidade (card do hero, botão no header ou modal). A escolha fica no `localStorage`.
2. Cada card de produto passa a mostrar o estoque **daquela loja**: `Em estoque · 42 un.`, `Últimas 3 unidades` ou `Indisponível nesta unidade`.
3. Sem estoque na unidade escolhida → o botão de compra desabilita e aparece **"Ver N unidades"**, que abre um modal listando onde tem, com a quantidade de cada loja.
4. O mini-cart informa de qual unidade o pedido será separado e o prazo de retirada/entrega.

## 4. De protótipo a produção

O que hoje é JavaScript de demonstração, no WordPress vira:

| No protótipo | Em produção |
|---|---|
| `PRODUTOS` em `dados.js` | catálogo do WooCommerce (`/wp-json/wc/v3/products`) |
| `estoque: { f01: 42, ... }` | plugin de multi-inventário |
| `FILIAIS` | CPT "Unidade" + páginas próprias (SEO local) |
| seleção em `localStorage` | cookie/sessão que filtra catálogo, frete e checkout |

**Plugins candidatos para o multi-estoque** (a decidir junto com o cliente, conforme o ERP):

- **ATUM Multi-Inventory** — mais completo, estoque por localização com regras de prioridade;
- **WooCommerce Multiple Locations Inventory** (Bizswoop) — mais simples e barato;
- **solução sob medida** — filtro `woocommerce_product_get_stock_quantity` lendo uma tabela própria,
  alimentada pelo ERP da farmácia (Trier, Inovafarma, Big Farma etc.) via cron ou webhook.

**Demais itens do escopo a levantar na reunião:**

- integração com o ERP/PDV (é o ponto crítico — define se o estoque é online ou sincronizado a cada X minutos);
- upload e validação de receita no checkout, com retenção conforme legislação;
- "Retire na loja" como método de entrega por unidade + frete por CEP/raio;
- pagamentos: Pix (Woovi/Mercado Pago), cartão, e crediário próprio se houver;
- SNGPC / controlados: definir o que **não** entra no catálogo online;
- LGPD: política de privacidade, consentimento e tratamento de dados de saúde;
- página individual por unidade + Google Business Profile (10 unidades = 10 entradas no mapa).

## 5. Dados fictícios — trocar antes de apresentar

- nomes das 10 unidades, endereços, telefones e horários (`FILIAIS` em `dados.js`);
- produtos, marcas e preços (`PRODUTOS`);
- farmacêutico responsável, CRF, CNPJ, razão social e AFE/ANVISA no rodapé — estão como
  `[placeholder]` de propósito, porque são dados legais reais que só o cliente pode fornecer.
