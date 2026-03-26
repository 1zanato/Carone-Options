// Extensão FLUIG - Normalização + sugestão automática de categoria
//
// Objetivo:
// - Manter e evoluir o motor de normalização/keywords.
// - Preservar recursos de UX (botão + painel de abreviações customizadas).
// - Adicionar sugestão de categoria com múltiplas fontes:
//   1) regra_local (default)
//   2) site_semelhante
//   3) api_externa

// ===============================
// ABREVIAÇÕES (BASE)
// ===============================
window.ABREVIACOES = {
  // =========================
  // CORES
  // =========================
  "VM": "Vermelho", "AZ": "Azul", "PR": "Preto", "AM": "Amarelo",
  "LR": "Laranja", "VD": "Verde", "ROX": "Roxo", "CZ": "Cinza",
  "MR": "Marrom", "TRANS": "Transparente", "BCO": "Branco",

  // =========================
  // UNIDADES (PADRÃO TÉCNICO)
  // =========================
  "G": "g", "GR": "g", "KG": "kg", "ML": "ml", "M": "ml", "L": "l",
  "UN": "un", "OZ": "Onça", "LB": "Libra", "LBS": "Libras", "TON": "Tonelada",

  // =========================
  // PAPELARIA
  // =========================
  "ESF": "Esferográfica", "CD": "Capa Dura", "UNIV": "Universitário",
  "MAT": "Matérias", "FLS": "Folhas",

  // =========================
  // ALIMENTOS
  // =========================
  "ARROZ": "Arroz", "INT": "Integral", "TRIGO": "Trigo", "FAR": "Farinha",
  "AMIDO": "Amido", "MILHO": "Milho", "RISOTO": "Para Risoto",

  "MAS": "Massa", "ALETRIA": "Aletria", "JOELHO": "Joelho",
  "FUSILLI": "Fusilli", "LINGUINE": "Linguine", "TALHARIM": "Talharim", "PENNE": "Penne",

  "BISC": "Biscoito", "RECH": "Recheado", "SALG": "Salgadinho",
  "ACHOC": "Achocolatado", "CHOC": "Chocolate", "CHOCOL": "Chocolate",

  "MOR": "Morango", "BAN": "Banana", "MACA": "Maçã", "UVA": "Uva",
  "LAR": "Laranja", "LIM": "Limão", "COCO": "Coco", "BAUN": "Baunilha",
  "MARACUJA": "Maracujá",

  // =========================
  // LATICÍNIOS
  // =========================
  "MUSS": "Mussarela", "MUSSAREL": "Mussarela", "QUEIJ": "Queijo",
  "PRAT": "Prato", "COAL": "Coalho", "MINAS": "Minas",
  "RICOTA": "Ricota", "REQUEIJ": "Requeijão", "LEIT": "Leite",
  "DESN": "Desnatado", "DESNT": "Desnatado", "SEMI": "Semidesnatado",
  "MANTEIG": "Manteiga", "MARG": "Margarina", "IOGUR": "Iogurte", "IOG": "Iogurte",

  // =========================
  // CARNES
  // =========================
  "PRES": "Presunto", "MORT": "Mortadela", "SALCH": "Salsicha",
  "LING": "Linguiça", "FRANG": "Frango", "BOV": "Bovino",
  "SUIN": "Suíno", "PEIX": "Peixe", "FILE": "Filé",

  // =========================
  // BEBIDAS
  // =========================
  "REF": "Refrigerante", "REFRI": "Refrigerante",
  "CERVEJ": "Cerveja", "VIN": "Vinho", "TTO": "Tinto",
  "ROS": "Rosé",

  // =========================
  // LIMPEZA
  // =========================
  "DET": "Detergente", "DESF": "Desinfetante", "DESINF": "Desinfetante",
  "AMAC": "Amaciante", "ALVEJ": "Alvejante", "CLOR": "Cloro",
  "DESOB": "Desobstruinte", "SAN": "Sanitário",
  "INS": "Inseticida", "RAT": "Raticida",

  // =========================
  // HIGIENE
  // =========================
  "SAB": "Sabonete", "SH": "Shampoo", "COND": "Condicionador",
  "DES": "Desodorante Antitranspirante",
  "MASC": "Máscara", "ABSORV": "Absorvente", "FRALD": "Fralda",

  // =========================
  // CARACTERÍSTICAS
  // =========================
  "CONC": "Concentrado", "PROF": "Profissional",
  "ANTIB": "Antibacteriano", "DEL": "Delicado",
  "FORTE": "Forte", "SUAVE": "Suave", "NEUTRO": "Neutro",
  "ORIG": "Original", "PREM": "Premium", "MEGA": "Mega",
  "SUPER": "Super", "MAX": "Máximo", "ECO": "Econômico",
  "FAM": "Família", "NATUR": "Natural",

  // =========================
  // CONSERVAÇÃO
  // =========================
  "DEF": "Defumado", "DEFUMADO": "Defumado",
  "CONG": "Congelado", "RESF": "Resfriado", "FRES": "Fresco",

  // =========================
  // EMBALAGEM
  // =========================
  "PCT": "Pacote", "PCTE": "Pacote", "CX": "Caixa",
  "FR": "Frasco", "SACH": "Sachê", "GAL": "Galão",
  "BALD": "Balde", "SACO": "Saco", "LATA": "Lata",
  "GARRAFA": "Garrafa", "POTE": "Pote", "REFIL": "Refil",

  // =========================
  // PROMO / COMERCIAL
  // =========================
  "DESC": "Descartável", "PROMO": "Promoção",
  "OFE": "Oferta", "L+P": "Leve Mais Pague Menos",
  "LV+ PG-": "Leve Mais Pague Menos",

  // =========================
  // SUPLEMENTOS
  // =========================
  "SUPL": "Suplemento", "ALIM": "Alimentar", "POW": "Power",

  // =========================
  // OUTROS
  // =========================
  "COD": "Código", "KIT": "Kit", "PURO": "Puro",
  "TRAD": "Tradicional", "ORG": "Orgânico",
  "NAT": "Natural", "ZERO": "Zero", "DIET": "Diet",
  "SEM": "Sem", "COM": "Com"
};

const BOTAO_ID = "normalizador-fluig-btn";
const BOTAO_ABA_ID = "normalizador-fluig-abrevs-btn";
const STORAGE_KEY_ABREVS = "normalizador_fluig_abreviacoes_custom";

const CONFIG_FONTE_CATEGORIA = {
  modo: "site_semelhante", // regra_local | site_semelhante | api_externa
  endpointApi: "", // ex.: https://seu-servico/categorizar?descricao=
  timeoutMs: 5000,
  cepPadrao: "29102195",

  // Se o seu ecommerce tiver busca pública, configure para modo "site_semelhante".
  // Ex.: https://www.seusite.com.br/busca?q=
  urlBuscaSite: "https://www.carone.com.br/busca?q=",
  limiteComparacaoImpar: 5, // usar 3 ou 5 para evitar empate

  // Seletores CSS do seu site (ajuste conforme HTML real)
  seletorPrimeiroProduto: ".product-item a, .produto a, a.product-link",
  seletorCategoriaNoProduto: "[data-testid='breadcrumb'].vtex-breadcrumb-1-x-container",
  seletorItensBreadcrumb: ".vtex-breadcrumb-1-x-link"
};

const MAPA_CATEGORIAS = [
  { categoria: "Alimentos > Massas", termos: ["massa", "penne", "fusilli", "talharim", "linguine", "aletria"] },
  { categoria: "Alimentos > Biscoitos e Snacks", termos: ["biscoito", "salgadinho", "recheado"] },
  { categoria: "Alimentos > Laticínios", termos: ["queijo", "mussarela", "ricota", "iogurte", "leite", "margarina"] },
  { categoria: "Bebidas > Energéticos", termos: ["energetico", "energético", "red bull", "monster", "fusion"] },
  { categoria: "Bebidas", termos: ["refrigerante", "cerveja", "vinho"] },
  { categoria: "Limpeza", termos: ["detergente", "desinfetante", "amaciante", "alvejante", "cloro"] },
  { categoria: "Higiene", termos: ["sabonete", "shampoo", "condicionador", "desodorante", "fralda"] },
  { categoria: "Suplementos", termos: ["suplemento", "whey", "creatina", "protein", "power"] }
];

function carregarAbreviacoesCustomizadas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ABREVS);
    if (!raw) return;

    const custom = JSON.parse(raw);
    if (!custom || typeof custom !== "object") return;

    Object.assign(window.ABREVIACOES, custom);
  } catch (e) {
    console.warn("Não foi possível carregar abreviações customizadas:", e);
  }
}

function salvarAbreviacaoCustomizada(abreviacao, textoCompleto) {
  const chave = abreviacao.trim().toUpperCase();
  const valor = textoCompleto.trim();

  if (!chave || !valor) return false;

  window.ABREVIACOES[chave] = valor;

  try {
    const raw = localStorage.getItem(STORAGE_KEY_ABREVS);
    const custom = raw ? JSON.parse(raw) : {};
    custom[chave] = valor;
    localStorage.setItem(STORAGE_KEY_ABREVS, JSON.stringify(custom));
    return true;
  } catch (e) {
    console.warn("Falha ao persistir abreviação customizada:", e);
    return false;
  }
}

function criarBotao() {
  if (document.getElementById(BOTAO_ID)) return;

  const btn = document.createElement("button");
  btn.id = BOTAO_ID;
  btn.textContent = "Normalizar Produto";

  Object.assign(btn.style, {
    position: "fixed",
    bottom: "120px",
    right: "30px",
    zIndex: "999999",
    padding: "12px 18px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    boxShadow: "0 4px 10px rgba(0,0,0,.3)"
  });

  btn.onclick = executarMotor;
  document.body.appendChild(btn);
}

function criarBotaoAbreviacoes() {
  if (document.getElementById(BOTAO_ABA_ID)) return;

  const btn = document.createElement("button");
  btn.id = BOTAO_ABA_ID;
  btn.textContent = "Aba Abreviações";

  Object.assign(btn.style, {
    position: "fixed",
    bottom: "70px",
    right: "30px",
    zIndex: "999999",
    padding: "10px 14px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    boxShadow: "0 4px 10px rgba(0,0,0,.3)"
  });

  btn.onclick = abrirPainelAbreviacoes;
  document.body.appendChild(btn);
}

function abrirPainelAbreviacoes() {
  if (document.getElementById("normalizador-abrevs-modal")) return;

  const overlay = document.createElement("div");
  overlay.id = "normalizador-abrevs-modal";
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    background: "rgba(0,0,0,.45)",
    zIndex: "1000000",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  });

  const box = document.createElement("div");
  Object.assign(box.style, {
    width: "min(560px, 92vw)",
    background: "#fff",
    borderRadius: "10px",
    padding: "16px",
    boxShadow: "0 10px 20px rgba(0,0,0,.2)",
    fontFamily: "Arial, sans-serif"
  });

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <h3 style="margin:0;">Adicionar abreviação</h3>
      <button id="normalizador-abrevs-close" style="border:none;background:#eee;padding:6px 10px;border-radius:6px;cursor:pointer;">Fechar</button>
    </div>

    <p style="margin:10px 0 8px; color:#555; font-size:13px;">
      Formato: <strong>ABREVIAÇÃO → Palavra completa</strong>
    </p>

    <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;">
      <input id="normalizador-abrev-input" placeholder="Ex: IOG" style="padding:10px;border:1px solid #ddd;border-radius:6px;" />
      <input id="normalizador-texto-input" placeholder="Ex: Iogurte" style="padding:10px;border:1px solid #ddd;border-radius:6px;" />
      <button id="normalizador-add-abrev" style="padding:10px 12px;background:#007bff;color:#fff;border:none;border-radius:6px;cursor:pointer;">Salvar</button>
    </div>

    <p id="normalizador-abrevs-feedback" style="margin:10px 0 0;font-size:12px;color:#555;"></p>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  const close = () => overlay.remove();
  box.querySelector("#normalizador-abrevs-close").onclick = close;
  overlay.onclick = (e) => {
    if (e.target === overlay) close();
  };

  box.querySelector("#normalizador-add-abrev").onclick = () => {
    const abreviacao = box.querySelector("#normalizador-abrev-input").value;
    const texto = box.querySelector("#normalizador-texto-input").value;
    const feedback = box.querySelector("#normalizador-abrevs-feedback");

    if (!abreviacao.trim() || !texto.trim()) {
      feedback.textContent = "Preencha abreviação e descrição.";
      feedback.style.color = "#d9534f";
      return;
    }

    const ok = salvarAbreviacaoCustomizada(abreviacao, texto);
    if (!ok) {
      feedback.textContent = "Não foi possível salvar.";
      feedback.style.color = "#d9534f";
      return;
    }

    feedback.textContent = `Salvo: ${abreviacao.trim().toUpperCase()} → ${texto.trim()}`;
    feedback.style.color = "#28a745";

    box.querySelector("#normalizador-abrev-input").value = "";
    box.querySelector("#normalizador-texto-input").value = "";
  };
}

carregarAbreviacoesCustomizadas();
setInterval(() => {
  criarBotao();
  criarBotaoAbreviacoes();
}, 1000);

function dispararEventos(el) {
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
}

function reordenarTokensEspecificos(tokens) {
  const bloqueados = new Set(["gl"]); // remove códigos internos irrelevantes no título final
  const words = tokens.filter((t) => !bloqueados.has(t.toLowerCase()));

  const take = (word) => {
    const idx = words.findIndex((w) => w.toLowerCase() === word.toLowerCase());
    if (idx === -1) return null;
    return words.splice(idx, 1)[0];
  };

  const ordered = [];

  const suplemento = take("Suplemento");
  const alimentar = take("Alimentar");
  if (suplemento) ordered.push(suplemento);
  if (alimentar) ordered.push(alimentar);

  const jungle = take("Jungle");
  if (jungle && (suplemento || alimentar)) ordered.push(jungle);

  const plant = take("Plant");
  const power = take("Power");
  if (plant) ordered.push(plant);
  if (power) ordered.push(power);

  return [...ordered, ...words];
}

function normalizarTitulo(descricao) {
  if (!descricao) return "";

  let texto = descricao;

  texto = texto.replace(/\bP\/(?=[A-Za-zÀ-ÿ0-9])/gi, "para ");
  texto = texto.replace(/\bC\/(?=[A-Za-zÀ-ÿ0-9])/gi, "COM ");
  texto = texto.replace(/\//g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim();

  const keys = Object.keys(window.ABREVIACOES).sort((a, b) => b.length - a.length);
  for (const abrev of keys) {
    const regex = new RegExp(`\\b${abrev}\\b`, "gi");
    texto = texto.replace(regex, window.ABREVIACOES[abrev]);
  }

  texto = texto.replace(/\b(\d+)\s*GR\b/gi, "$1g");
  texto = texto.replace(/\b(\d+)\s*ML\b/gi, "$1ml");
  texto = texto.replace(/\b(\d+)\s*KG\b/gi, "$1kg");
  texto = texto.replace(/\b(\d+)\s*L\b/gi, "$1l");

  const regexPesoComUnidade = /\b\d+(g|ml|kg|l)\b/gi;
  const pesos = texto.match(regexPesoComUnidade) || [];
  texto = texto.replace(regexPesoComUnidade, " ");

  const regexPesoSemUnidade = /\b\d{1,4}\b/g;
  const pesosSemUnidade = texto.match(regexPesoSemUnidade) || [];
  texto = texto.replace(regexPesoSemUnidade, " ");

  const pesosNormalizados = [
    ...pesos.map((p) => p.toLowerCase()),
    ...pesosSemUnidade.map((p) => `${p}g`)
  ];

  const palavras = texto
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);

  const vistos = new Set();
  const dedup = [];

  for (const p of palavras) {
    const lower = p.toLowerCase();
    if (!vistos.has(lower)) {
      vistos.add(lower);
      dedup.push(p);
    }
  }

  const tokensReordenados = reordenarTokensEspecificos(dedup);
  const preposicoes = new Set(["de", "da", "do", "das", "dos", "e", "com", "sem", "para"]);

  let resultado = tokensReordenados
    .map((p, index) => {
      const lower = p.toLowerCase();
      if (index > 0 && preposicoes.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ")
    .trim();

  if (pesosNormalizados.length) {
    const pesoUnico = [...new Set(pesosNormalizados)];
    resultado += ` ${pesoUnico.join(" ")}`;
  }

  return resultado.trim();
}

function gerarPalavrasChave(descricao) {
  if (!descricao) return "";

  const tokens = descricao
    .replace(/[^a-zA-Z0-9áéíóúãõç ]/gi, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);

  const vistos = new Set();
  const dedup = [];

  for (const t of tokens) {
    const lower = t.toLowerCase();
    if (!vistos.has(lower)) {
      dedup.push(lower);
      vistos.add(lower);
    }
  }

  return dedup.join(", ");
}

function categorizarPorRegra(texto) {
  const base = texto.toLowerCase();
  for (const item of MAPA_CATEGORIAS) {
    if (item.termos.some((termo) => base.includes(termo))) {
      return item.categoria;
    }
  }
  return "Não classificado";
}

function extrairTermoPrincipal(tituloNormalizado) {
  const palavras = tituloNormalizado
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .filter((p) => p.length > 2)
    .filter((p) => !["com", "sem", "para", "de", "da", "do", "dos", "das", "e"].includes(p));

  return palavras[0] || "";
}

function extrairPrimeirasTresPalavras(textoBase) {
  if (!textoBase) return "";

  const palavras = textoBase
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .filter((p) => p.length > 1);

  return palavras.slice(0, 3).join(" ");
}

function extrairCategoriaBreadcrumbJsonLd(docProduto) {
  const scripts = Array.from(docProduto.querySelectorAll('script[type="application/ld+json"]'));

  for (const script of scripts) {
    try {
      const json = JSON.parse(script.textContent || "null");
      const blocos = Array.isArray(json) ? json : [json];

      for (const bloco of blocos) {
        if (!bloco || bloco["@type"] !== "BreadcrumbList" || !Array.isArray(bloco.itemListElement)) continue;

        const partes = bloco.itemListElement
          .map((item) => item?.name?.trim())
          .filter(Boolean)
          .filter((nome) => !["home", "início", "inicio"].includes(nome.toLowerCase()));

        if (partes.length) return partes.join(" > ");
      }
    } catch (_) {
      // ignora script json inválido
    }
  }

  return "";
}

function extrairCategoriaDeBreadcrumb(docProduto) {
  const categoriaJsonLd = extrairCategoriaBreadcrumbJsonLd(docProduto);
  if (categoriaJsonLd) return categoriaJsonLd;

  const containerBreadcrumb = docProduto.querySelector(CONFIG_FONTE_CATEGORIA.seletorCategoriaNoProduto || "");
  const origemItens = containerBreadcrumb || docProduto;

  const itens = Array.from(origemItens.querySelectorAll(CONFIG_FONTE_CATEGORIA.seletorItensBreadcrumb || ""))
    .map((el) => el.textContent?.trim())
    .filter(Boolean)
    .filter((txt) => txt !== "/")
    .filter((txt, idx, arr) => arr.indexOf(txt) === idx);

  if (!itens.length) return "";

  const normalizados = itens.filter((txt) => !["home", "início", "inicio"].includes(txt.toLowerCase()));
  return normalizados.join(" > ");
}

function gerarTermosBuscaProgressivos(tituloNormalizado) {
  const palavras = tituloNormalizado
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .filter((p) => p.length > 2)
    .filter((p) => !["com", "sem", "para", "de", "da", "do", "dos", "das", "e"].includes(p));

  const termos = [];
  if (palavras[0]) termos.push(palavras[0]);
  if (palavras[1]) termos.push(`${palavras[0]} ${palavras[1]}`);
  if (palavras[2]) termos.push(`${palavras[0]} ${palavras[1]} ${palavras[2]}`);
  return [...new Set(termos)];
}

function extrairLinksProdutosBusca(docBusca, urlBusca) {
  const candidatos = Array.from(
    docBusca.querySelectorAll(`${CONFIG_FONTE_CATEGORIA.seletorPrimeiroProduto}, a[href*="/p"]`)
  )
    .map((el) => el.getAttribute("href"))
    .filter(Boolean)
    .map((href) => new URL(href, urlBusca).toString())
    .filter((href) => href.includes("carone.com.br"))
    .filter((href) => href.includes("/p"));

  return [...new Set(candidatos)].slice(0, 5);
}

function escolherCategoriaPorMaioria(categorias) {
  if (!categorias.length) return "Não classificado";

  const contagem = new Map();
  for (const categoria of categorias) {
    contagem.set(categoria, (contagem.get(categoria) || 0) + 1);
  }

  let vencedora = "Não classificado";
  let maior = 0;
  for (const [categoria, qtd] of contagem.entries()) {
    if (qtd > maior) {
      maior = qtd;
      vencedora = categoria;
    }
  }

  return vencedora;
}

function ajustarLimiteComparacaoImpar(limite) {
  const valor = Number(limite) || 3;
  if (valor < 3) return 3;
  if (valor % 2 === 0) return valor - 1;
  return valor;
}

async function buscarCategoriaEmProduto(urlProduto, signal) {
  const respProduto = await fetch(urlProduto, { signal, credentials: "omit" });
  if (!respProduto.ok) return "Não classificado";

  const htmlProduto = await respProduto.text();
  const docProduto = new DOMParser().parseFromString(htmlProduto, "text/html");

  const categoriaBreadcrumb = extrairCategoriaDeBreadcrumb(docProduto);
  if (categoriaBreadcrumb) return categoriaBreadcrumb;

  const noCategoria = docProduto.querySelector(CONFIG_FONTE_CATEGORIA.seletorCategoriaNoProduto);
  const texto = noCategoria?.textContent?.trim();
  if (texto) return texto;

  const dataCategoria = noCategoria?.getAttribute?.("data-category")?.trim();
  return dataCategoria || "Não classificado";
}

async function buscarCategoriaPorSiteSemelhante(tituloNormalizado) {
  if (!CONFIG_FONTE_CATEGORIA.urlBuscaSite) return "Não classificado";

  const termoBusca = extrairPrimeirasTresPalavras(tituloNormalizado);
  if (!termoBusca) return "Não classificado";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CONFIG_FONTE_CATEGORIA.timeoutMs);

  try {
    // Observação: se o site abrir modal pedindo CEP, mantemos um CEP padrão na config
    // para documentação/uso futuro em integrações de sessão específicas.
    if (CONFIG_FONTE_CATEGORIA.cepPadrao) {
      console.info("CEP padrão configurado para busca de categoria:", CONFIG_FONTE_CATEGORIA.cepPadrao);
    }

    const limiteComparacao = ajustarLimiteComparacaoImpar(CONFIG_FONTE_CATEGORIA.limiteComparacaoImpar);
    const urlsProdutos = [];
    const urlBusca = `${CONFIG_FONTE_CATEGORIA.urlBuscaSite}${encodeURIComponent(termoBusca)}`;
    const respBusca = await fetch(urlBusca, { signal: controller.signal, credentials: "omit" });

    if (respBusca.ok) {
      const htmlBusca = await respBusca.text();
      const docBusca = new DOMParser().parseFromString(htmlBusca, "text/html");
      const links = extrairLinksProdutosBusca(docBusca, urlBusca);

      for (const link of links) {
        if (urlsProdutos.length >= limiteComparacao) break;
        if (!urlsProdutos.includes(link)) urlsProdutos.push(link);
      }
    }

    if (!urlsProdutos.length) return "Não classificado";

    const categorias = [];
    for (const urlProduto of urlsProdutos) {
      const categoria = await buscarCategoriaEmProduto(urlProduto, controller.signal);
      if (categoria && categoria !== "Não classificado") {
        categorias.push(categoria);
      }
    }

    if (!categorias.length) return "Não classificado";
    return escolherCategoriaPorMaioria(categorias);
  } catch (error) {
    console.warn("Falha ao buscar categoria por site semelhante:", error);
    return "Não classificado";
  } finally {
    clearTimeout(timer);
  }
}

async function categorizarPorApi(texto) {
  if (!CONFIG_FONTE_CATEGORIA.endpointApi) return "Não classificado";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CONFIG_FONTE_CATEGORIA.timeoutMs);

  try {
    const url = `${CONFIG_FONTE_CATEGORIA.endpointApi}${encodeURIComponent(texto)}`;
    const resp = await fetch(url, { signal: controller.signal });
    if (!resp.ok) return "Não classificado";

    const data = await resp.json();
    return data?.categoria || "Não classificado";
  } catch (error) {
    console.warn("Falha ao consultar API de categoria:", error);
    return "Não classificado";
  } finally {
    clearTimeout(timer);
  }
}

async function detectarCategoria(tituloNormalizado) {
  if (CONFIG_FONTE_CATEGORIA.modo === "site_semelhante") {
    const viaSite = await buscarCategoriaPorSiteSemelhante(tituloNormalizado);
    if (viaSite !== "Não classificado") return viaSite;
  }

  if (CONFIG_FONTE_CATEGORIA.modo === "api_externa") {
    const viaApi = await categorizarPorApi(tituloNormalizado);
    if (viaApi !== "Não classificado") return viaApi;
  }

  return categorizarPorRegra(tituloNormalizado);
}

function processarDescricao(descricao) {
  const titulo = normalizarTitulo(descricao);
  const keywords = gerarPalavrasChave(titulo);
  return { titulo, keywords };
}

function decomporCategoria(categoriaTexto) {
  if (!categoriaTexto || categoriaTexto === "Não classificado") {
    return { departamento: "", secao: "", grupo: "" };
  }

  const partes = categoriaTexto
    .split(">")
    .map((p) => p.trim())
    .filter(Boolean);

  const departamento = partes[0] || "";
  const secao = partes[1] || "";
  const grupo = partes.length >= 3 ? partes.slice(2).join(" > ") : "";

  return { departamento, secao, grupo };
}

function confirmarValorNoInputSelect2(doc, selectId, valor) {
  const searchInput = doc.querySelector(`input.select2-search__field[aria-controls="select2-${selectId}-results"]`);
  if (!searchInput || !valor) return;

  searchInput.focus();
  searchInput.value = valor;
  dispararEventos(searchInput);

  const enterDown = new KeyboardEvent("keydown", {
    key: "Enter",
    code: "Enter",
    keyCode: 13,
    which: 13,
    bubbles: true
  });
  const enterUp = new KeyboardEvent("keyup", {
    key: "Enter",
    code: "Enter",
    keyCode: 13,
    which: 13,
    bubbles: true
  });

  searchInput.dispatchEvent(enterDown);
  searchInput.dispatchEvent(enterUp);
}

function preencherCampoCategoriaDetalhado(doc, win, campoId, hiddenId, valor) {
  const span = doc.getElementById(campoId);
  const select = doc.querySelector(`select#${campoId}, select[name="${campoId}"]`);
  const hidden = doc.getElementById(hiddenId);
  const valorFinal = valor || "";

  if (select) {
    const jaExiste = Array.from(select.options || []).some((opt) => opt.value === valorFinal);
    if (valorFinal && !jaExiste) {
      const option = new Option(valorFinal, valorFinal, true, true);
      select.add(option);
    }

    if (select.multiple) {
      Array.from(select.options || []).forEach((opt) => {
        opt.selected = valorFinal && opt.value === valorFinal;
      });
    } else {
      select.value = valorFinal;
    }

    dispararEventos(select);

    if (win?.jQuery && win.jQuery(select).data("select2")) {
      win.jQuery(select).val(valorFinal ? [valorFinal] : []).trigger("change");
      win.jQuery(select).trigger({
        type: "select2:select",
        params: { data: { id: valorFinal, text: valorFinal } }
      });
    }

    confirmarValorNoInputSelect2(doc, campoId, valorFinal);
  }

  if (span) {
    span.textContent = valorFinal || "\u00a0";
    dispararEventos(span);
  }

  if (hidden) {
    hidden.value = valorFinal;
    dispararEventos(hidden);
  }
}

async function executarMotor() {
  try {
    const iframe = document.getElementById("workflowView-cardViewer");
    if (!iframe || !iframe.contentDocument) {
      alert("Iframe não encontrado.");
      return;
    }

    const doc = iframe.contentDocument;
    const frameWin = iframe.contentWindow;
    const campoComercial = doc.getElementById("descricaoProdutoAux");
    if (!campoComercial) {
      alert("Campo 'Descrição do Produto' não encontrado dentro do iframe.");
      return;
    }

    const texto = campoComercial.value.trim();
    if (!texto) {
      alert("Campo Comercial está vazio.");
      return;
    }

    const { titulo, keywords } = processarDescricao(texto);
    const categoria = await detectarCategoria(titulo);

    const campoEcommerce = doc.getElementById("produtoDescricaoECommerce");
    const campoPalavra = doc.getElementById("palavraChaveECommerce");
    const campoCategoria =
      doc.getElementById("categoriaECommerce") ||
      doc.querySelector('[name="categoriaECommerce"]') ||
      doc.getElementById("categoriaEcomm") ||
      doc.querySelector('[name="categoriaEcomm"]') ||
      doc.getElementById("produtoCategoriaEcommerce") ||
      doc.querySelector('[name="produtoCategoriaEcommerce"]');
    const { departamento, secao, grupo } = decomporCategoria(categoria);

    if (!campoEcommerce || !campoPalavra) {
      alert("Campos Ecommerce não encontrados.");
      return;
    }

    campoEcommerce.value = titulo;
    dispararEventos(campoEcommerce);

    campoPalavra.value = keywords;
    dispararEventos(campoPalavra);

    if (campoCategoria) {
      campoCategoria.value = categoria;
      dispararEventos(campoCategoria);
    }

    preencherCampoCategoriaDetalhado(doc, frameWin, "produtoDeptEcomm", "hidden_produtoDeptEcomm", departamento);
    preencherCampoCategoriaDetalhado(doc, frameWin, "produtoDeptEcommerce", "hidden_produtoDeptEcommerce", departamento);

    preencherCampoCategoriaDetalhado(doc, frameWin, "produtoSecaoEcommerce", "hidden_produtoSecaoEcommerce", secao);
    preencherCampoCategoriaDetalhado(doc, frameWin, "produtoSecaoEcomm", "hidden_produtoSecaoEcomm", secao);

    preencherCampoCategoriaDetalhado(doc, frameWin, "produtoGrupoEcommerce", "hidden_produtoGrupoEcommerce", grupo);
    preencherCampoCategoriaDetalhado(doc, frameWin, "produtoGrupoEcomm", "hidden_produtoGrupoEcomm", grupo);

    alert(`NORMALIZAÇÃO CONCLUÍDA 🚀\nCategoria sugerida: ${categoria}`);
  } catch (e) {
    console.error(e);
    alert("Erro inesperado. Veja o console.");
  }
}
