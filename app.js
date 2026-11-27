const menuItems = [
  {name:"Croissant Tradicional",category:"Croissants",price:18.9,description:"Massa feita com farinha e manteiga francesa.",source:"pvnt"},
  {name:"Croissant Integral",category:"Croissants",price:31.9,description:"Recheado com queijo branco e tomate cereja confitado.",source:"pvnt"},
  {name:"Croissant do Chef",category:"Croissants",price:34.9,description:"Recheado com queijo mussarela e presunto, finalizado com mostarda e mel.",source:"pvnt"},
  {name:"Croissant Brie e Geleia de Pimenta",category:"Croissants",price:38.9,description:"Recheado com brie e finalizado com geleia de pimenta.",source:"pvnt"},
  {name:"Croissant Brie e Parma",category:"Croissants",price:38.9,description:"Recheado com queijo brie e presunto de Parma.",source:"pvnt"},
  {name:"Croissant do Reino",category:"Croissants",price:38.9,description:"Recheado com queijo do reino.",source:"pvnt"},
  {name:"Croissant Cabra e Frutas Vermelhas",category:"Croissants",price:38.9,description:"Queijo de cabra com geleia de frutas vermelhas.",source:"pvnt"},
  {name:"Croissant Brie e Vinho do Porto",category:"Croissants",price:36.9,description:"Recheado com brie e redução de vinho do Porto.",source:"pvnt"},
  {name:"Croissant Primma Donna",category:"Croissants",price:40.9,description:"Queijo Primma Donna com um toque de mel trufado.",source:"pvnt"},
  {name:"Croissant Mortadela",category:"Croissants",price:38.9,description:"Mortadela, brie, pistache e um toque de mel.",source:"pvnt"},
  {name:"Ruca Pork",category:"Croissants",price:28.9,description:"Massa de croissant, salsicha Ceratti, ketchup, mostarda e abacaxi caramelizado.",source:"pvnt"},
  {name:"Croissant aux Amandes",category:"Croissants doces",price:30.9,description:"Croissant tradicional recheado com creme de amêndoas.",source:"pvnt"},
  {name:"Pain au Chocolat",category:"Croissants doces",price:30.9,source:"pvnt"},
  {name:"Pain au Chocolat Tostado",category:"Croissants doces",price:30.9,description:"Croissant tradicional coberto com chocolate branco tostado.",source:"pvnt"},
  {name:"Cruffin de Nutella",category:"Croissants doces",price:34.9,description:"Massa de croissant em formato de muffin, recheada com Nutella.",source:"pvnt"},
  {name:"Cruffin de Doce de Leite",category:"Croissants doces",price:34.9,description:"Massa de croissant em formato de muffin, recheada com doce de leite argentino.",source:"pvnt"},
  {name:"Kouign Amann",category:"Croissants doces",price:20.9,description:"Disco de massa de croissant caramelizada.",source:"pvnt"},
  {name:"Palmier",category:"Croissants doces",price:16.9,source:"pvnt"},
  {name:"Palmier de Chocolate",category:"Croissants doces",price:20.9,source:"pvnt"},
  {name:"Pain Suisse",category:"Croissants doces",price:28.9,description:"Massa de croissant com creme de confeiteiro e gotas de chocolate belga.",source:"pvnt"},
  {name:"Tortilete Ruca",category:"Croissants doces",price:22.9,source:"pvnt"},
  {name:"Baguete do Reino",category:"Baguetes",price:36.9,description:"Baguete francesa recheada com queijo do reino.",source:"pvnt"},
  {name:"Baguete Clássica",category:"Baguetes",price:36.9,description:"Queijo emmental, presunto e mel trufado.",source:"pvnt"},
  {name:"Brioche Brie e Geleia",category:"Brioches",price:34.9,source:"pvnt"},
  {name:"Brioche Brie e Parma",category:"Brioches",price:34.9,source:"pvnt"},
  {name:"Brioche do Chef",category:"Brioches",price:32.9,source:"pvnt"},
  {name:"Bostok",category:"Brioches",price:30.9,description:"Brioche de amêndoas com um toque de laranja.",source:"pvnt"},
  {name:"Brioche Tostado com Mel Trufado",category:"Brioches",price:14.9,source:"pvnt"},
  {name:"Brioche com Nutella na Chapa",category:"Brioches",price:18.9,source:"pvnt"},
  {name:"Brioche com Ovo de Codorna e Bacon",category:"Brioches",price:28.9,source:"pvnt"},
  {name:"Brioche com Ovos e Queijo de Cabra",category:"Brioches",price:28.9,source:"pvnt"},
  {name:"Tart de Camarão",category:"Salgados",price:19.9,source:"pvnt"},
  {name:"Tart de Frango",category:"Salgados",price:18.9,source:"pvnt"},
  {name:"Tart de Bacalhau",category:"Salgados",price:18.9,source:"pvnt"},
  {name:"Tart de Costela Suína com Abacaxi",category:"Salgados",price:18.9,source:"pvnt"},
  {name:"Tart de Queijo do Reino",category:"Salgados",price:18.9,source:"pvnt"},
  {name:"Quiche de Brie com Geleia de Pimenta",category:"Salgados",price:18.9,source:"pvnt"},
  {name:"Tart de Queijo",category:"Salgados",price:18.9,source:"pvnt"},
  {name:"Tart de Queijo e Tomate Confitado",category:"Salgados",price:18.9,source:"pvnt"},
  {name:"Empanada de Carne",category:"Salgados",price:18.9,source:"pvnt"},
  {name:"Waffle de Pão de Queijo",category:"Waffles",price:22.9,source:"pvnt"},
  {name:"Waffle de Pão de Queijo com Nutella",category:"Waffles",price:30.9,source:"pvnt"},
  {name:"Waffle de Pão de Queijo com Goiabada",category:"Waffles",price:26.9,source:"pvnt"},
  {name:"Waffle Fit",category:"Waffles",price:30.9,description:"Batata-doce, salmão, goma de tapioca, ovos, creme de ricota e queijo padrão.",source:"pvnt"},
  {name:"Waffle Proteico com Banana",category:"Waffles · Cumbuca",price:39.9,description:"Finalizado com banana e doce de leite argentino · 23 g de proteína.",source:"cumbuca"},
  {name:"Waffle Proteico com Morangos",category:"Waffles · Cumbuca",price:39.9,description:"Finalizado com morangos e brigadeiro mole · 23 g de proteína.",source:"cumbuca"},
  {name:"Entremet de Morango",category:"Entremets",price:32.9,source:"pvnt"},
  {name:"Entremet de Maçã Caramelizada",category:"Entremets",price:32.9,source:"pvnt"},
  {name:"Entremet de Ovo",category:"Entremets",price:32.9,source:"pvnt"},
  {name:"Entremet de Chocolate",category:"Entremets",price:32.9,source:"pvnt"},
  {name:"Entremet de Doce de Leite",category:"Entremets",price:32.9,source:"pvnt"},
  {name:"Entremet de Chocolate Belga",category:"Entremets",price:32.9,source:"pvnt"},
  {name:"Brigadeiro Churros",category:"Brigadeiros",price:6.5,source:"pvnt"},
  {name:"Brigadeiro de Chocolate e Caramelo",category:"Brigadeiros",price:6.5,source:"pvnt"},
  {name:"Brigadeiro de Ninho e Nutella",category:"Brigadeiros",price:6.5,source:"pvnt"},
  {name:"Brigadeiro de Chocolate Belga",category:"Brigadeiros",price:6.5,source:"pvnt"},
  {name:"Brigadeiro de Pistache",category:"Brigadeiros",price:6.5,source:"pvnt"},
  {name:"Brigadeiro de Amendoim",category:"Brigadeiros",price:6.5,source:"pvnt"},
  {name:"Brigadeiro de Palha Italiana",category:"Brigadeiros · Cumbuca",price:6.5,tags:["sem glúten","sem lactose"],source:"cumbuca"},
  {name:"Macaron de Limão Siciliano",category:"Macarons",price:6.9,source:"pvnt"},
  {name:"Macaron de Baunilha",category:"Macarons",price:6.9,source:"pvnt"},
  {name:"Macaron de Chocolate",category:"Macarons",price:6.9,source:"pvnt"},
  {name:"Macaron de Caramelo Salgado",category:"Macarons",price:6.9,source:"pvnt"},
  {name:"Macaron de Pistache",category:"Macarons",price:6.9,source:"pvnt"},
  {name:"Macaron de Framboesa",category:"Macarons",price:6.9,source:"pvnt"},
  {name:"Chocolate Crocante de Nutella",category:"Chocolates",price:6.9,source:"pvnt"},
  {name:"Chocolate Cheesecake",category:"Chocolates",price:6.9,source:"pvnt"},
  {name:"Chocolate Torta de Limão",category:"Chocolates",price:6.9,source:"pvnt"},
  {name:"Chocolate de Pistache",category:"Chocolates",price:6.9,source:"pvnt"},
  {name:"Chocolate Donut",category:"Chocolates",price:6.9,source:"pvnt"},
  {name:"Chocolate Cacau",category:"Chocolates",price:6.9,source:"pvnt"},
  {name:"Cookie Tradicional",category:"Cookies",price:18.9,tags:["sem glúten","sem lactose"],source:"both"},
  {name:"Cookie de Chocolate",category:"Cookies",price:20.9,source:"pvnt"},
  {name:"Cookie de Pistache",category:"Cookies",price:20.9,source:"pvnt"},
  {name:"Cookie de Amendoim e Doce de Leite",category:"Cookies",price:20.9,source:"pvnt"},
  {name:"Brownie de Chocolate com Brigadeiro Mole",category:"Brownies & tortas · Cumbuca",price:32.9,tags:["sem glúten","sem lactose"],source:"cumbuca"},
  {name:"Tortilete Ruca Fit",category:"Brownies & tortas · Cumbuca",price:20.9,tags:["sem glúten","sem lactose"],source:"cumbuca"},
  {name:"Tortinha de Limão",category:"Brownies & tortas · Cumbuca",price:24.9,tags:["sem glúten","sem lactose"],source:"cumbuca"},
  {name:"Bolo de Cenoura com Calda de Chocolate",category:"Bolos",price:20.9,source:"pvnt"},
  {name:"Bolo de Laranja",category:"Bolos",price:20.9,source:"pvnt"},
  {name:"Bolo de Chocolate",category:"Bolos",price:20.9,source:"pvnt"},
  {name:"Bolo de Banana, Nozes e Caramelo",category:"Bolos",price:20.9,source:"pvnt"},
  {name:"Bolo de Queijo com Goiabada",category:"Bolos",price:20.9,source:"pvnt"},
  {name:"Espresso Pequeno",category:"Cafés",price:8.9,source:"pvnt"},
  {name:"Espresso Grande",category:"Cafés",price:15.9,source:"pvnt"},
  {name:"Ristretto Pequeno",category:"Cafés",price:8.9,source:"pvnt"},
  {name:"Ristretto Grande",category:"Cafés",price:15.9,source:"pvnt"},
  {name:"Carioca Pequeno",category:"Cafés",price:8.9,source:"pvnt"},
  {name:"Carioca Grande",category:"Cafés",price:15.9,source:"pvnt"},
  {name:"Latte Macchiato Pequeno",category:"Cafés",price:11.9,source:"pvnt"},
  {name:"Latte Macchiato Grande",category:"Cafés",price:17.9,source:"pvnt"},
  {name:"Cappuccino Pequeno",category:"Cafés",price:11.9,source:"pvnt"},
  {name:"Cappuccino Grande",category:"Cafés",price:17.9,source:"pvnt"},
  {name:"Cappuccino Brulée Pequeno",category:"Cafés",price:16.9,source:"pvnt"},
  {name:"Cappuccino Brulée Grande",category:"Cafés",price:21.9,source:"pvnt"},
  {name:"Chococcino Pequeno",category:"Cafés",price:13.9,source:"pvnt"},
  {name:"Chococcino Grande",category:"Cafés",price:22.9,source:"pvnt"},
  {name:"Vienense",category:"Cafés",price:19.9,source:"pvnt"},
  {name:"Mocaccino",category:"Cafés",price:22.9,source:"pvnt"},
  {name:"Frappê",category:"Cafés",price:24.9,source:"pvnt"},
  {name:"Chocolate Quente Pequeno",category:"Cafés",price:16.9,source:"pvnt"},
  {name:"Chocolate Quente Grande",category:"Cafés",price:22.9,source:"pvnt"},
  {name:"Latte Vanilla",category:"Cafés",price:22.9,source:"pvnt"},
  {name:"Affogato",category:"Cafés",price:26.9,description:"Bola de gelato vanilla, caramelo e dose de espresso.",source:"pvnt"},
  {name:"Iced Vanilla",category:"Cafés gelados",price:26.9,description:"Leite de baunilha, calda de chocolate, espresso e gelo.",source:"pvnt"},
  {name:"Iced Chocolate",category:"Cafés gelados",price:26.9,description:"Leite de avelã, calda de chocolate, espresso e gelo.",source:"pvnt"},
  {name:"Orange Coffee",category:"Cafés gelados",price:26.9,description:"Suco de laranja com dose de espresso.",source:"pvnt"},
  {name:"Chá de Camomila Dammann",category:"Chás",price:18.9,source:"pvnt"},
  {name:"Chá Rooibos e Baunilha Dammann",category:"Chás",price:18.9,source:"pvnt"},
  {name:"Chá Verde com Hortelã Dammann",category:"Chás",price:18.9,source:"pvnt"},
  {name:"Chá de Frutas Dammann",category:"Chás",price:18.9,source:"pvnt"},
  {name:"Suco (sabor a consultar)",category:"Sucos & bebidas",price:9.9,source:"pvnt"},
  {name:"Suco de Laranja",category:"Sucos & bebidas",price:11.9,source:"pvnt"},
  {name:"Suco de Limão",category:"Sucos & bebidas",price:9.9,source:"pvnt"},
  {name:"Suco de Morango",category:"Sucos & bebidas",price:13.9,source:"pvnt"},
  {name:"Chá Gelado de Capim-Santo e Limão",category:"Sucos & bebidas",price:16.9,source:"pvnt"},
  {name:"Chá Gelado de Capim-Santo e Maracujá",category:"Sucos & bebidas",price:16.9,source:"pvnt"},
  {name:"Chá Gelado de Capim-Santo e Laranja",category:"Sucos & bebidas",price:16.9,source:"pvnt"},
  {name:"Chá Gelado de Capim-Santo e Abacaxi",category:"Sucos & bebidas",price:16.9,source:"pvnt"},
  {name:"Água Mineral 500 mL",category:"Sucos & bebidas",price:7.9,source:"pvnt"},
  {name:"Água Mineral com Gás 500 mL",category:"Sucos & bebidas",price:7.9,source:"pvnt"},
  {name:"Refrigerante em Lata",category:"Sucos & bebidas",price:9.9,source:"pvnt"},
  {name:"Taça de Vinho Tinto ou Branco",category:"Sucos & bebidas",price:23.9,source:"pvnt"},
  {name:"Milkshake de Morango",category:"Milkshakes",price:24.9,source:"pvnt"},
  {name:"Milkshake Crocante de Nutella",category:"Milkshakes",price:24.9,source:"pvnt"},
  {name:"Milkshake de Caramelo Salgado",category:"Milkshakes",price:24.9,source:"pvnt"},
  {name:"Milkshake de Pistache",category:"Milkshakes",price:28.9,source:"pvnt"},
  {name:"Salada de Frutas Completa",category:"Café da manhã",price:26.9,source:"pvnt"},
  {name:"Mini Salada de Frutas",category:"Café da manhã",price:14.9,source:"pvnt"},
  {name:"Pão na Chapa com Catupiry",category:"Café da manhã",price:17.9,source:"pvnt"},
  {name:"Croissant com Ovos e Queijo de Cabra",category:"Café da manhã",price:34.9,source:"pvnt"},
  {name:"Ovos com Queijo de Cabra e Parma Crocante",category:"Café da manhã",price:27.9,source:"pvnt"},
  {name:"Ovos Mexidos com Brie e Parma",category:"Café da manhã",price:27.9,source:"pvnt"},
  {name:"Combo Dr. Bruno Tavares",category:"Café da manhã",price:55.9,description:"Ovos com queijo de cabra e Parma, mini salada de frutas e chá de capim-santo com laranja. Disponível aos sábados e domingos.",source:"pvnt"},
  {name:"Baguete com Ovos e Bacon",category:"Café da manhã",price:30.9,description:"Meia baguete com queijo padrão, ovos mexidos e bacon.",source:"pvnt"},
  {name:"Manteiga Francesa",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"},
  {name:"Nutella",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"},
  {name:"Doce de Leite Argentino",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"},
  {name:"Requeijão",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"},
  {name:"Geleia de Pimenta",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"},
  {name:"Geleia de Morango",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"},
  {name:"Goiabada",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"},
  {name:"Mel",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"},
  {name:"Geleia de Frutas Vermelhas",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"},
  {name:"Chantilly",category:"Porções & acompanhamentos",price:5.9,source:"pvnt"}
];

const units = {
  "new-time": { name:"New Time · Pajuçara", menu:true, cumbuca:true },
  "ponta-verde": { name:"Ponta Verde", menu:true, cumbuca:false },
  "parque": { name:"Parque Shopping", menu:false, cumbuca:false },
  "pingo": { name:"Pingo da Ruca · Roda Maceió", menu:false, cumbuca:false }
};
const whatsapp = "https://wa.me/558233132126?text=";
const menuGrid = document.querySelector("#menu-grid");
const categoryList = document.querySelector("#category-list");
const categoryNames = ["Todas", ...new Set(menuItems.map(item => item.category))];
const search = document.querySelector("#menu-search");
const unitSelect = document.querySelector("#unit-select");
const emptyState = document.querySelector("#empty-state");
const scopeNote = document.querySelector("#menu-scope-note");
const resultsMeta = document.querySelector("#menu-results-meta");
let activeCategory = "Todas";

function money(value) {
  return new Intl.NumberFormat("pt-BR", { style:"currency", currency:"BRL" }).format(value);
}
function createTag(text) {
  const tag = document.createElement("span");
  tag.className = "menu-tag";
  tag.textContent = text;
  return tag;
}
function availableForUnit(item, unitId) {
  if (item.source === "cumbuca") return units[unitId].cumbuca;
  return units[unitId].menu;
}
function matchesQuery(item, query) {
  const text = `${item.name} ${item.category} ${item.description || ""} ${(item.tags || []).join(" ")}`.toLocaleLowerCase("pt-BR");
  return text.includes(query.toLocaleLowerCase("pt-BR"));
}
function buildCard(item, index, unitId) {
  const article = document.createElement("article");
  article.className = "menu-card";
  article.style.animationDelay = `${Math.min(index * 18, 250)}ms`;
  const head = document.createElement("div");
  head.className = "menu-card-head";
  const title = document.createElement("h3");
  title.textContent = item.name;
  const price = document.createElement("span");
  price.className = "menu-price";
  price.textContent = money(item.price);
  head.append(title, price);
  article.append(head);
  if (item.description) {
    const description = document.createElement("p");
    description.textContent = item.description;
    article.append(description);
  }
  const foot = document.createElement("div");
  foot.className = "menu-card-foot";
  const tags = document.createElement("div");
  tags.className = "menu-tags";
  tags.append(createTag(item.source === "cumbuca" ? "Cumbuca · Pajuçara" : item.source === "both" ? "Cardápios PV · New Time" : "Cardápio PV · New Time"));
  (item.tags || []).forEach(tag => tags.append(createTag(tag)));
  const ask = document.createElement("a");
  ask.className = "menu-ask";
  ask.href = whatsapp + encodeURIComponent(`Oi! Quero consultar se ${item.name} está disponível na unidade ${units[unitId].name}.`);
  ask.target = "_blank";
  ask.rel = "noreferrer";
  ask.setAttribute("aria-label", `Consultar ${item.name} na unidade ${units[unitId].name} pelo WhatsApp`);
  ask.textContent = "Consultar ↗";
  foot.append(tags, ask);
  article.append(foot);
  return article;
}
function renderCategories() {
  categoryList.replaceChildren();
  categoryNames.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      renderCategories();
      renderMenu();
    });
    categoryList.append(button);
  });
}
function renderMenu() {
  const unitId = unitSelect.value;
  const unit = units[unitId];
  const query = search.value.trim();
  menuGrid.replaceChildren();
  if (!unit.menu) {
    scopeNote.textContent = `O cardápio desta unidade não veio nos arquivos recebidos. Consulte a equipe para confirmar opções e valores de ${unit.name}.`;
    resultsMeta.textContent = "Cardápio específico não disponível nesta prévia";
    categoryList.hidden = true;
    menuGrid.hidden = true;
    emptyState.hidden = true;
    return;
  }
  categoryList.hidden = false;
  menuGrid.hidden = false;
  scopeNote.textContent = unit.cumbuca
    ? "Cardápio geral recebido para Ponta Verde e New Time. A seção Cumbuca é exclusiva do New Time/Pajuçara, conforme informado pela equipe."
    : "Cardápio de referência enviado para Ponta Verde e New Time. A disponibilidade varia e deve ser confirmada com a equipe.";
  const items = menuItems.filter(item => availableForUnit(item, unitId) && (activeCategory === "Todas" || item.category === activeCategory) && matchesQuery(item, query));
  items.forEach((item, index) => menuGrid.append(buildCard(item, index, unitId)));
  resultsMeta.textContent = `${items.length} ${items.length === 1 ? "item" : "itens"} no recorte atual`;
  emptyState.hidden = items.length !== 0;
}
unitSelect.addEventListener("change", renderMenu);
search.addEventListener("input", renderMenu);
document.querySelector("#reset-search").addEventListener("click", () => { search.value = ""; activeCategory = "Todas"; renderCategories(); renderMenu(); search.focus(); });
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
    document.querySelector("#cardapio").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  if (event.key === "Escape" && document.activeElement === search && search.value) {
    search.value = "";
    renderMenu();
  }
});
renderCategories();
renderMenu();
