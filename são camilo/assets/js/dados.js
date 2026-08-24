/* ------------------------------------------------------------------
 * dados.js
 * Simula o payload que viria da WooCommerce REST API (/wp-json/wc/v3/)
 * acrescido do campo `estoque_por_filial`, que na implementação real
 * vem do plugin de multi-inventário (ver README.md).
 * ------------------------------------------------------------------ */

const FILIAIS = [
  { id: 'f01', nome: 'Matriz — Centro',      cidade: 'Centro',            endereco: 'Av. Principal, 1200 — Centro',        tel: '(00) 0000-0001', horario: 'Seg a Sáb 7h–22h | Dom 8h–20h', destaque: '24h aos sábados' },
  { id: 'f02', nome: 'Jardim Aeroporto',     cidade: 'Jardim Aeroporto',  endereco: 'R. das Acácias, 45 — Jd. Aeroporto',  tel: '(00) 0000-0002', horario: 'Seg a Sáb 7h–22h | Dom 8h–14h', destaque: 'Drive-thru' },
  { id: 'f03', nome: 'Vila Nova',            cidade: 'Vila Nova',         endereco: 'R. Sete de Setembro, 830 — Vila Nova', tel: '(00) 0000-0003', horario: 'Seg a Sáb 8h–20h',              destaque: 'Sala de aplicação' },
  { id: 'f04', nome: 'Santa Luzia',          cidade: 'Santa Luzia',       endereco: 'Av. Santa Luzia, 77 — Santa Luzia',   tel: '(00) 0000-0004', horario: 'Seg a Sáb 8h–20h | Dom 9h–13h', destaque: 'Aferição de pressão' },
  { id: 'f05', nome: 'Parque Industrial',    cidade: 'Parque Industrial', endereco: 'Rod. BR-000, km 12 — Pq. Industrial', tel: '(00) 0000-0005', horario: 'Seg a Sex 7h–19h',              destaque: 'Convênio empresas' },
  { id: 'f06', nome: 'São Benedito',         cidade: 'São Benedito',      endereco: 'R. São Benedito, 210 — S. Benedito',  tel: '(00) 0000-0006', horario: 'Seg a Sáb 8h–21h',              destaque: 'Farmácia Popular' },
  { id: 'f07', nome: 'Bela Vista',           cidade: 'Bela Vista',        endereco: 'Al. dos Ipês, 900 — Bela Vista',      tel: '(00) 0000-0007', horario: 'Seg a Sáb 8h–22h | Dom 9h–15h', destaque: 'Dermocosméticos' },
  { id: 'f08', nome: 'Cidade Jardim',        cidade: 'Cidade Jardim',     endereco: 'R. das Palmeiras, 55 — Cid. Jardim',  tel: '(00) 0000-0008', horario: 'Seg a Sáb 8h–20h',              destaque: 'Retire em 1h' },
  { id: 'f09', nome: 'Alto da Colina',       cidade: 'Alto da Colina',    endereco: 'R. Projetada A, 12 — Alto da Colina', tel: '(00) 0000-0009', horario: 'Seg a Sáb 8h–19h',              destaque: 'Manipulação parceira' },
  { id: 'f10', nome: 'Novo Horizonte',       cidade: 'Novo Horizonte',    endereco: 'Av. Brasil, 3400 — Novo Horizonte',   tel: '(00) 0000-0010', horario: 'Seg a Dom 7h–23h',              destaque: 'Aberta 7 dias' }
];

const CATEGORIAS = [
  { slug: 'medicamentos',   nome: 'Medicamentos',    icone: 'pill',    qtd: 1842 },
  { slug: 'genericos',      nome: 'Genéricos',       icone: 'tag',     qtd: 964 },
  { slug: 'dermocosmeticos',nome: 'Dermocosméticos', icone: 'drop',    qtd: 512 },
  { slug: 'vitaminas',      nome: 'Vitaminas',       icone: 'leaf',    qtd: 388 },
  { slug: 'higiene',        nome: 'Higiene & Beleza',icone: 'sparkle', qtd: 1130 },
  { slug: 'infantil',       nome: 'Mamãe & Bebê',    icone: 'baby',    qtd: 405 },
  { slug: 'saude',          nome: 'Saúde & Bem-estar',icone: 'heart',  qtd: 276 },
  { slug: 'equipamentos',   nome: 'Equipamentos',    icone: 'device',  qtd: 98 }
];

/* estoque: quantidade por filial. 0 = sem estoque naquela unidade. */
const PRODUTOS = [
  {
    id: 101, sku: 'MED-DIP-500',
    nome: 'Dipirona Sódica 500mg — 10 comprimidos',
    marca: 'Genérico EMS', cat: 'genericos',
    preco: 6.90, precoDe: 9.90, nota: 4.8, avaliacoes: 214,
    tags: ['generico'], cor: '#e8edf7',
    estoque: { f01: 42, f02: 18, f03: 0, f04: 7, f05: 25, f06: 61, f07: 3, f08: 12, f09: 0, f10: 33 }
  },
  {
    id: 102, sku: 'VIT-D3-2000',
    nome: 'Vitamina D3 2.000UI — 60 cápsulas',
    marca: 'Vitafor', cat: 'vitaminas',
    preco: 39.90, precoDe: 54.90, nota: 4.9, avaliacoes: 128,
    tags: [], cor: '#fff3d6',
    estoque: { f01: 15, f02: 4, f03: 9, f04: 0, f05: 2, f06: 11, f07: 22, f08: 6, f09: 8, f10: 17 }
  },
  {
    id: 103, sku: 'DER-FPS-70',
    nome: 'Protetor Solar Facial FPS 70 — 50g',
    marca: 'Isdin', cat: 'dermocosmeticos',
    preco: 74.90, precoDe: 89.90, nota: 4.7, avaliacoes: 96,
    tags: [], cor: '#ffe9e0',
    estoque: { f01: 9, f02: 0, f03: 5, f04: 3, f05: 0, f06: 0, f07: 27, f08: 4, f09: 1, f10: 12 }
  },
  {
    id: 104, sku: 'INF-FRA-M42',
    nome: 'Fralda Descartável Premium M — 42 unidades',
    marca: 'Pampers', cat: 'infantil',
    preco: 49.90, precoDe: null, nota: 4.6, avaliacoes: 341,
    tags: [], cor: '#e3f2fb',
    estoque: { f01: 28, f02: 14, f03: 6, f04: 19, f05: 8, f06: 0, f07: 11, f08: 23, f09: 5, f10: 30 }
  },
  {
    id: 105, sku: 'MED-OME-20',
    nome: 'Omeprazol 20mg — 28 cápsulas',
    marca: 'Genérico Medley', cat: 'genericos',
    preco: 12.50, precoDe: 18.90, nota: 4.8, avaliacoes: 187,
    tags: ['generico', 'popular'], cor: '#eef6ec',
    estoque: { f01: 55, f02: 31, f03: 12, f04: 9, f05: 40, f06: 72, f07: 0, f08: 16, f09: 21, f10: 44 }
  },
  {
    id: 106, sku: 'MED-LOS-50',
    nome: 'Losartana Potássica 50mg — 30 comprimidos',
    marca: 'Genérico Eurofarma', cat: 'medicamentos',
    preco: 14.90, precoDe: null, nota: 4.9, avaliacoes: 402,
    tags: ['receita', 'popular'], cor: '#f0eefa',
    estoque: { f01: 33, f02: 20, f03: 4, f04: 0, f05: 15, f06: 48, f07: 7, f08: 0, f09: 13, f10: 26 }
  },
  {
    id: 107, sku: 'HIG-CRE-90',
    nome: 'Creme Dental Branqueador — 90g',
    marca: 'Colgate', cat: 'higiene',
    preco: 8.99, precoDe: 12.49, nota: 4.5, avaliacoes: 512,
    tags: [], cor: '#e6f4f7',
    estoque: { f01: 90, f02: 45, f03: 38, f04: 52, f05: 27, f06: 61, f07: 44, f08: 39, f09: 18, f10: 70 }
  },
  {
    id: 108, sku: 'EQU-APA-DIG',
    nome: 'Aparelho de Pressão Digital de Braço',
    marca: 'Omron', cat: 'equipamentos',
    preco: 189.00, precoDe: 249.00, nota: 4.8, avaliacoes: 74,
    tags: [], cor: '#eceff5',
    estoque: { f01: 6, f02: 2, f03: 0, f04: 1, f05: 0, f06: 3, f07: 4, f08: 0, f09: 0, f10: 5 }
  },
  {
    id: 109, sku: 'VIT-COL-300',
    nome: 'Colágeno Verisol + Ácido Hialurônico — 300g',
    marca: 'Sanavita', cat: 'vitaminas',
    preco: 89.90, precoDe: 119.90, nota: 4.7, avaliacoes: 156,
    tags: [], cor: '#fdeaf1',
    estoque: { f01: 12, f02: 7, f03: 3, f04: 5, f05: 0, f06: 9, f07: 18, f08: 2, f09: 0, f10: 14 }
  },
  {
    id: 110, sku: 'SAU-ALC-500',
    nome: 'Álcool em Gel 70% — 500ml',
    marca: 'Rioquímica', cat: 'saude',
    preco: 12.90, precoDe: null, nota: 4.6, avaliacoes: 289,
    tags: [], cor: '#eaf3ee',
    estoque: { f01: 120, f02: 64, f03: 41, f04: 33, f05: 58, f06: 77, f07: 29, f08: 46, f09: 22, f10: 95 }
  },
  {
    id: 111, sku: 'EQU-TER-DIG',
    nome: 'Termômetro Clínico Digital',
    marca: 'G-Tech', cat: 'equipamentos',
    preco: 24.90, precoDe: 34.90, nota: 4.4, avaliacoes: 133,
    tags: [], cor: '#f2f4f8',
    estoque: { f01: 18, f02: 9, f03: 4, f04: 6, f05: 3, f06: 12, f07: 8, f08: 5, f09: 2, f10: 15 }
  },
  {
    id: 112, sku: 'DER-SAB-200',
    nome: 'Sabonete Líquido Íntimo Suave — 200ml',
    marca: 'Dermacyd', cat: 'dermocosmeticos',
    preco: 22.90, precoDe: 29.90, nota: 4.7, avaliacoes: 201,
    tags: [], cor: '#f7ecf4',
    estoque: { f01: 24, f02: 11, f03: 8, f04: 14, f05: 6, f06: 19, f07: 31, f08: 9, f09: 4, f10: 27 }
  }
];
