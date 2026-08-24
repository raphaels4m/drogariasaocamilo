/* ------------------------------------------------------------------
 * loja.js — comportamento do protótipo
 * Na implementação real, cada função abaixo corresponde a um endpoint
 * do WooCommerce (ver README.md, seção "De protótipo a produção").
 * ------------------------------------------------------------------ */

const STORAGE_KEY = 'sc_filial_selecionada';
const $  = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

let filialAtual = null;   // id da filial escolhida
let carrinho = [];        // [{ id, qtd }]

/* ---------- ícones (inline SVG, sem dependência externa) ---------- */
const ICO = {
  pin:    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user:   '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
  cart:   '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.55L21 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>',
  truck:  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16V6h11v10M14 9h4l3 3.5V16h-3"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  bag:    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  chat:   '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12Z"/></svg>',
  pix:    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 3 4.2 4.2H19L12 14.2 5 7.2h2.8L12 3Z"/><path d="m12 21-4.2-4.2H5L12 9.8l7 7h-2.8L12 21Z"/></svg>',
  pill:   '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="2.5" y="8" width="19" height="8" rx="4"/><path d="M12 8v8"/></svg>',
  tag:    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 12V4h8l9 9-8 8-9-9Z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg>',
  drop:   '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3c4 5 6 7.6 6 10.4A6 6 0 0 1 6 13.4C6 10.6 8 8 12 3Z"/></svg>',
  leaf:   '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c0-8 5-14 16-15 1 11-4 16-11 16H4Z"/><path d="M9 15c2-3 5-5 8-6"/></svg>',
  sparkle:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/></svg>',
  baby:   '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="9" r="5"/><path d="M10 8.5h.01M14 8.5h.01M10.5 11c.9.7 2.1.7 3 0"/><path d="M5 21c1.3-3 4-4.5 7-4.5s5.7 1.5 7 4.5"/></svg>',
  heart:  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-9.3A4 4 0 0 1 12 8a4 4 0 0 1 7 2.7c0 4.9-7 9.3-7 9.3Z"/></svg>',
  device: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M6 12h3l1.5-3 2 6 1.5-3h3"/></svg>',
  box:    '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z"/><path d="m3.5 7.5 8.5 4.6 8.5-4.6M12 12.1V21"/></svg>',
  check:  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12.5 5 5L20 6.5"/></svg>',
  layers: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>'
};

/* ---------- estoque ---------- */
function estoqueDe(prod, filialId) {
  if (!filialId) return null;
  return prod.estoque[filialId] ?? 0;
}
function filiaisComEstoque(prod) {
  return FILIAIS.filter(f => (prod.estoque[f.id] ?? 0) > 0);
}
function statusEstoque(prod) {
  const q = estoqueDe(prod, filialAtual);
  if (q === null) return { cls: 'none', txt: 'Escolha uma unidade para ver o estoque', acao: 'Escolher' };
  if (q === 0)    return { cls: 'out',  txt: 'Indisponível nesta unidade', acao: `Ver ${filiaisComEstoque(prod).length} unidades` };
  if (q <= 5)     return { cls: 'low',  txt: `Últimas ${q} unidades`, acao: null };
  return { cls: 'in', txt: `Em estoque · ${q} un.`, acao: null };
}

/* ---------- render: produtos ---------- */
function cardProduto(p) {
  const st = statusEstoque(p);
  const q  = estoqueDe(p, filialAtual);
  const semEstoque = filialAtual !== null && q === 0;
  const desconto = p.precoDe ? Math.round((1 - p.preco / p.precoDe) * 100) : 0;

  const badges = [];
  if (p.tags.includes('receita'))  badges.push('<span class="wc-badge wc-badge--rx">Sob prescrição</span>');
  if (p.tags.includes('generico')) badges.push('<span class="wc-badge wc-badge--generic">Genérico</span>');
  if (p.tags.includes('popular'))  badges.push('<span class="wc-badge wc-badge--popular">Farmácia Popular</span>');

  return `
  <li class="product type-product post-${p.id}" data-produto="${p.id}">
    <div class="product-thumb" style="background:${p.cor}">
      ${desconto ? `<span class="onsale">-${desconto}%</span>` : ''}
      <div class="product-badges">${badges.join('')}</div>
      <div class="product-thumb__glyph">${ICO.box}</div>
    </div>
    <div class="product-body">
      <span class="product-brand">${p.marca}</span>
      <h3 class="woocommerce-loop-product__title">${p.nome}</h3>
      <div class="star-rating">
        <span class="stars">${'★'.repeat(Math.round(p.nota))}${'☆'.repeat(5 - Math.round(p.nota))}</span>
        <span>${p.nota.toFixed(1)} (${p.avaliacoes})</span>
      </div>
      <div class="price">
        ${p.precoDe ? `<del>${brl(p.precoDe)}</del>` : ''}
        <ins><span class="woocommerce-Price-amount">${brl(p.preco)}</span></ins>
        <span class="parcelas">ou 3x de ${brl(p.preco / 3)} sem juros</span>
      </div>
      <div class="product-foot">
        <div class="wc-stock wc-stock--${st.cls}">
          <span class="wc-stock__dot"></span>
          <span>${st.txt}</span>
          ${st.acao ? `<button class="wc-stock__link" data-ver-estoque="${p.id}">${st.acao}</button>` : ''}
        </div>
        <button class="ast-button add_to_cart_button ast-button--block ${semEstoque ? '' : 'ast-button--red'}"
                data-add="${p.id}" ${semEstoque ? 'disabled' : ''}>
          ${semEstoque ? 'Sem estoque aqui' : 'Adicionar ao carrinho'}
        </button>
      </div>
    </div>
  </li>`;
}

function renderProdutos() {
  const ofertas = PRODUTOS.filter(p => p.precoDe).slice(0, 4);
  const restante = PRODUTOS.filter(p => !ofertas.includes(p)).slice(0, 8);
  $('#loop-ofertas').innerHTML  = ofertas.map(cardProduto).join('');
  $('#loop-vendidos').innerHTML = restante.map(cardProduto).join('');
}

/* ---------- render: categorias ---------- */
function renderCategorias() {
  $('#grade-categorias').innerHTML = CATEGORIAS.map(c => `
    <a class="sc-cat" href="#loja">
      <span class="sc-cat__ico">${ICO[c.icone]}</span>
      <span><strong>${c.nome}</strong><span>${c.qtd.toLocaleString('pt-BR')} itens</span></span>
    </a>`).join('');
}

/* ---------- render: filiais ---------- */
function renderFiliais() {
  $('#grade-filiais').innerHTML = FILIAIS.map(f => `
    <article class="sc-store-card ${f.id === filialAtual ? 'is-active' : ''}">
      <div class="sc-store-card__top">
        <h3>${f.nome}</h3>
        <span class="sc-store-card__tag">${f.destaque}</span>
      </div>
      <div class="sc-store-card__meta">
        <span>${f.endereco}</span>
        <span>${f.horario}</span>
        <span>${f.tel}</span>
      </div>
      <button class="ast-button ast-button--sm ${f.id === filialAtual ? 'ast-button--ghost' : ''}" data-set-filial="${f.id}">
        ${f.id === filialAtual ? '✓ Unidade selecionada' : 'Comprar desta unidade'}
      </button>
    </article>`).join('');
}

/* ---------- seletor de filial ---------- */
function opcaoFilial(f, extra = '') {
  return `
  <button class="sc-store-option ${f.id === filialAtual ? 'is-active' : ''}" data-set-filial="${f.id}">
    <span class="sc-store-option__pin">${ICO.pin}</span>
    <span style="flex:1">
      <strong>${f.nome}</strong>
      <span>${f.endereco}</span>
    </span>
    ${extra}
  </button>`;
}

function renderSeletores() {
  $('#hero-filiais').innerHTML = FILIAIS.map(f => opcaoFilial(f)).join('');
  $('#modal-filiais').innerHTML = FILIAIS.map(f => opcaoFilial(f)).join('');
}

function definirFilial(id) {
  filialAtual = id;
  try { localStorage.setItem(STORAGE_KEY, id); } catch (e) { /* modo privado */ }
  const f = FILIAIS.find(x => x.id === id);
  const alvo = $('#header-filial');
  alvo.classList.add('is-set');
  alvo.querySelector('small').textContent = 'Comprando da unidade';
  alvo.querySelector('strong').textContent = f.nome;
  fecharModais();
  renderTudo();
  notificar(`Unidade ${f.nome} selecionada — estoque e frete atualizados.`);
}

/* ---------- disponibilidade em outras unidades ---------- */
function verDisponibilidade(id) {
  const p = PRODUTOS.find(x => x.id === id);
  const com = filiaisComEstoque(p);
  $('#modal-disp-titulo').textContent = 'Disponibilidade por unidade';
  $('#modal-disp-sub').textContent = p.nome;
  $('#modal-disp-lista').innerHTML = com.length
    ? com.map(f => opcaoFilial(f, `<span class="wc-stock wc-stock--${p.estoque[f.id] <= 5 ? 'low' : 'in'}" style="margin:0"><span class="wc-stock__dot"></span>${p.estoque[f.id]} un.</span>`)).join('')
    : '<p class="muted">Sem estoque em nenhuma unidade no momento. Avise-me quando chegar.</p>';
  abrirModal('#modal-disponibilidade');
}

/* ---------- carrinho ---------- */
function addCarrinho(id) {
  const item = carrinho.find(i => i.id === id);
  if (item) item.qtd++; else carrinho.push({ id, qtd: 1 });
  renderCarrinho();
  notificar('Produto adicionado ao carrinho.');
  abrirCarrinho();
}
function removerCarrinho(id) {
  carrinho = carrinho.filter(i => i.id !== id);
  renderCarrinho();
}
function renderCarrinho() {
  const total = carrinho.reduce((s, i) => s + PRODUTOS.find(p => p.id === i.id).preco * i.qtd, 0);
  const itens = carrinho.reduce((s, i) => s + i.qtd, 0);
  $('#cart-count').textContent = itens;
  $('#cart-count').style.display = itens ? 'grid' : 'none';
  $('#cart-total').textContent = brl(total);

  const f = FILIAIS.find(x => x.id === filialAtual);
  $('#cart-fulfilment').innerHTML = f
    ? `${ICO.pin} <strong>Separado por:</strong> ${f.nome}<br>Retirada em 1h ou entrega em até 2h nesta região.`
    : `${ICO.pin} Escolha uma unidade para calcular frete e retirada.`;

  $('#cart-items').innerHTML = carrinho.length ? carrinho.map(i => {
    const p = PRODUTOS.find(x => x.id === i.id);
    return `
    <div class="woocommerce-mini-cart-item">
      <span class="woocommerce-mini-cart-item__thumb" style="background:${p.cor}">${ICO.bag}</span>
      <span style="flex:1">
        <strong>${p.nome}</strong>
        <span>${i.qtd} × ${brl(p.preco)}</span><br>
        <button data-remove="${p.id}">Remover</button>
      </span>
    </div>`;
  }).join('') : '<div class="sc-cart-empty">Seu carrinho está vazio.</div>';
}

/* ---------- UI: modais, carrinho, notice ---------- */
function abrirModal(sel) { $(sel).classList.add('is-open'); }
function fecharModais() { $$('.sc-modal').forEach(m => m.classList.remove('is-open')); }
function abrirCarrinho() { $('#cart-panel').classList.add('is-open'); $('#overlay').classList.add('is-open'); }
function fecharCarrinho() { $('#cart-panel').classList.remove('is-open'); $('#overlay').classList.remove('is-open'); }

let noticeTimer;
function notificar(msg) {
  const n = $('#wc-notice');
  n.innerHTML = `${ICO.check}<span>${msg}</span>`;
  n.classList.add('is-visible');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => n.classList.remove('is-visible'), 3200);
}

/* ---------- bootstrap ---------- */
function renderTudo() {
  renderCategorias();
  renderProdutos();
  renderFiliais();
  renderSeletores();
  renderCarrinho();
}

function montarIcones() {
  $('#ico-search').innerHTML = ICO.search;
  $('#ico-user').innerHTML   = ICO.user;
  $('#ico-cart').innerHTML   = ICO.cart;
  $('#ico-pin').innerHTML    = ICO.pin;
  $('#usp-1').innerHTML = ICO.truck;
  $('#usp-2').innerHTML = ICO.bag;
  $('#usp-3').innerHTML = ICO.chat;
  $('#usp-4').innerHTML = ICO.pix;
  $('#ico-layers').innerHTML = ICO.layers;
}

document.addEventListener('click', e => {
  const t = e.target;

  const setFilial = t.closest('[data-set-filial]');
  if (setFilial) { definirFilial(setFilial.dataset.setFilial); return; }

  const add = t.closest('[data-add]');
  if (add && !add.disabled) {
    if (!filialAtual) { abrirModal('#modal-filial'); notificar('Escolha a unidade antes de comprar.'); return; }
    addCarrinho(Number(add.dataset.add)); return;
  }

  const ver = t.closest('[data-ver-estoque]');
  if (ver) {
    if (!filialAtual) { abrirModal('#modal-filial'); return; }
    verDisponibilidade(Number(ver.dataset.verEstoque)); return;
  }

  const rem = t.closest('[data-remove]');
  if (rem) { removerCarrinho(Number(rem.dataset.remove)); return; }

  if (t.closest('[data-abrir-filial]')) { abrirModal('#modal-filial'); return; }
  if (t.closest('[data-abrir-carrinho]')) { abrirCarrinho(); return; }
  if (t.closest('[data-fechar-modal]') || t.classList.contains('sc-modal')) { fecharModais(); return; }
  if (t.closest('[data-fechar-carrinho]') || t.id === 'overlay') { fecharCarrinho(); return; }
  if (t.closest('#toggle-layers')) { document.body.classList.toggle('show-layers'); return; }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { fecharModais(); fecharCarrinho(); }
});

$$('form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  notificar('Formulário enviado (demonstração).');
}));

(function init() {
  montarIcones();
  // deep link: ?filial=f03 abre o site já na unidade (útil para links de campanha)
  const viaUrl = new URLSearchParams(location.search).get('filial');
  let salva = null;
  try { salva = localStorage.getItem(STORAGE_KEY); } catch (e) { /* noop */ }
  if (viaUrl && FILIAIS.some(f => f.id === viaUrl)) salva = viaUrl;
  if (salva && FILIAIS.some(f => f.id === salva)) {
    filialAtual = salva;
    const f = FILIAIS.find(x => x.id === salva);
    const alvo = $('#header-filial');
    alvo.classList.add('is-set');
    alvo.querySelector('small').textContent = 'Comprando da unidade';
    alvo.querySelector('strong').textContent = f.nome;
  }
  renderTudo();
})();
