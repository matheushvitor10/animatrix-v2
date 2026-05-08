const animes = [
  {
    id: 1,
    nome: "Fullmetal Alchemist: Brotherhood",
    genero: "Ação / Fantasia",
    nota: 9.7,
    censura: 14,
    episodios: 64,
    linkImagem: "https://pupilasembrasas.com.br/wp-content/uploads/2016/06/fullmetal_alchemist_brotherhood_wallpaper_by_xylatakura07-d6yn4vu-1024x647.jpg",
    resumo: "Dois irmãos, Edward e Alphonse Elric, tentam reviver sua mãe morta usando alquimia proibida. O experimento dá terrivelmente errado: Ed perde um braço e uma perna, e Al perde o corpo inteiro. Para recuperar o que perderam, buscam a lendária Pedra Filosofal enquanto descobrem uma conspiração que ameaça todo o Estado.",
    curiosidade: "É considerado por muitos críticos o anime mais bem escrito da história. A série foi tão fiel ao mangá que Hiromu Arakawa acompanhou pessoalmente a produção do roteiro."
  },
  {
    id: 2,
    nome: "Attack on Titan",
    genero: "Ação / Drama",
    nota: 9.1,
    censura: 14,
    episodios: 87,
    linkImagem: "https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    resumo: "A humanidade sobrevive dentro de enormes muralhas para se proteger dos Titãs — criaturas gigantescas que devoram humanos sem razão aparente. Eren Jaeger testemunha o colapso de sua cidade e jura exterminar todos os Titãs. Mas a verdade por trás dessas criaturas é muito mais sombria do que qualquer um imagina.",
    curiosidade: "O mangá original de Hajime Isayama foi rejeitado por diversas editoras antes de ser publicado. O final controverso da história gerou um dos maiores debates da cultura otaku mundial."
  },
  {
    id: 3,
    nome: "Death Note",
    genero: "Suspense / Psicológico",
    nota: 9.0,
    censura: 14,
    episodios: 37,
    linkImagem: "https://m.media-amazon.com/images/M/MV5BYTgyZDhmMTEtZDFhNi00MTc4LTg3NjUtYWJlNGE5Mzk2NzMxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    resumo: "Light Yagami, um estudante brilhante, encontra um caderno sobrenatural chamado Death Note: qualquer nome escrito nele resulta na morte de seu dono. Light decide usar o caderno para criar um mundo 'perfeito', eliminando criminosos. Mas o enigmático detetive 'L' começa a rastreá-lo em um duelo de inteligências sem precedentes.",
    curiosidade: "O anime foi tão influente que, em vários países, adolescentes criaram 'Death Notes' reais com nomes de colegas — levando escolas a proibir o mangá."
  },
  {
    id: 4,
    nome: "One Piece",
    genero: "Aventura / Comédia",
    nota: 9.0,
    censura: 12,
    episodios: 1100,
    linkImagem: "https://m.media-amazon.com/images/M/MV5BMTNjNGU4NTUtYmVjMy00YjRiLTkxMWUtNzZkMDNiYjZhNmViXkEyXkFqcGc@._V1_.jpg",
    resumo: "Monkey D. Luffy sonha em se tornar o Rei dos Piratas e encontrar o lendário tesouro 'One Piece'. Com poderes de borracha adquiridos ao comer uma Akuma no Mi, ele reúne uma tripulação de aliados improváveis e enfrenta os mares mais perigosos do mundo em uma aventura épica cheia de amizade e emoção.",
    curiosidade: "One Piece é o mangá mais vendido da história, com mais de 516 milhões de cópias. Eiichiro Oda trabalha até hoje sem dormir muito, dedicando sua vida inteira a essa obra."
  },
  {
    id: 5,
    nome: "Demon Slayer",
    genero: "Ação / Sobrenatural",
    nota: 8.9,
    censura: 14,
    episodios: 55,
    linkImagem: "https://m.media-amazon.com/images/M/MV5BZjZjNzI5MDctY2Y4YS00NmM4LTljMmItZTFkOTExNGI3ODRhXkEyXkFqcGdeQXVyNjc3MjQzNTI@._V1_.jpg",
    resumo: "Tanjiro Kamado vê sua família ser massacrada por demônios, e sua irmã Nezuko se transforma em um. Para encontrar a cura e vingar sua família, ele se torna um caçador de demônios. A série é celebrada pelas batalhas visualmente deslumbrantes e pelos momentos profundamente emocionantes.",
    curiosidade: "O filme 'Demon Slayer: Mugen Train' se tornou o filme japonês mais lucrativo da história ao ultrapassar 'Spirited Away' de Hayao Miyazaki, arrecadando mais de US$ 500 milhões."
  },
  {
    id: 6,
    nome: "Steins;Gate",
    genero: "Ficção Científica / Thriller",
    nota: 9.3,
    censura: 14,
    episodios: 24,
    linkImagem: "https://m.media-amazon.com/images/S/pv-target-images/616686f1f3c8b09869728f8f1d8d07db6af68c48194507a468e6094d446a252a.png",
    resumo: "Rintaro Okabe, um cientista excêntrico que se autointitula um 'cientista louco', cria acidentalmente uma máquina do tempo com um forno de micro-ondas. O que começa como experimentos curiosos logo vira um pesadelo temporal — cada mudança no passado cria paradoxos que custam vidas de pessoas queridas.",
    curiosidade: "Steins;Gate é baseado em uma Visual Novel. Seus fãs criaram teorias físicas tão detalhadas que acadêmicos de física quântica elogiaram a precisão científica do roteiro."
  },
  {
    id: 7,
    nome: "Hunter x Hunter",
    genero: "Aventura / Ação",
    nota: 9.1,
    censura: 14,
    episodios: 148,
    linkImagem: "https://m.media-amazon.com/images/M/MV5BYzYxOTlkYzctNGY2MC00MjNjLWIxOWMtY2QwYjcxZWIwMmEwXkEyXkFqcGc@._V1_QL75_UY281_CR4,0,190,281_.jpg",
    resumo: "Gon Freecss descobre que seu pai, que ele acreditava morto, é na verdade um lendário Hunter. Determinado a encontrá-lo, Gon parte para se tornar um Hunter também — profissional de elite capaz de rastrear tesouros, criminosos e criaturas raras. Ele forma laços profundos com amigos que testam seus limites morais e físicos.",
    curiosidade: "Yoshihiro Togashi, criador do mangá, sofre de dores crônicas na coluna, fazendo com que HxH esteja em hiato há anos. Os fãs torcem tanto pela saúde do autor quanto pelo retorno da história."
  },
  {
    id: 8,
    nome: "Neon Genesis Evangelion",
    genero: "Mecha / Psicológico",
    nota: 8.5,
    censura: 16,
    episodios: 26,
    linkImagem: "https://m.media-amazon.com/images/M/MV5BMGRiOWQyOTAtZDQ0Ny00NGRiLWIyYTYtZWM1MjNjNzg0ZjE3XkEyXkFqcGc@._V1_.jpg",
    resumo: "No ano 2015, seres gigantescos chamados Anjos ameaçam a humanidade. Shinji Ikari, um adolescente relutante e emocionalmente frágil, é convocado pelo pai para pilotar o Evangelion — um enorme robô biomecânico. A série explora traumas, depressão e o peso de existir de forma devastadoramente honesta.",
    curiosidade: "O final da série foi controverso por mostrar apenas a perspectiva psicológica dos personagens, sem resolver o conflito externo. Isso gerou cartas de fãs furiosos — e algumas ameaças ao criador Hideaki Anno."
  },
  {
    id: 9,
    nome: "Sword Art Online",
    genero: "Ação / Romance",
    nota: 7.5,
    censura: 14,
    episodios: 96,
    linkImagem: "https://br.web.img3.acsta.net/c_310_420/pictures/19/07/09/10/29/5095173.jpg",
    resumo: "Em 2022, o jogo de realidade virtual 'Sword Art Online' prende 10.000 jogadores dentro do game. Se morrerem no jogo, morrem na vida real. Kirito, um jogador solo habilidoso, precisa chegar ao 100º andar da torre e derrotar o chefe final para libertar a todos.",
    curiosidade: "SAO foi o responsável por apresentar o conceito de 'isekai de VRMMORPG' ao mundo. Mesmo com críticas mistas, é um dos animes mais assistidos de todos os tempos no streaming."
  },
  {
    id: 10,
    nome: "Jujutsu Kaisen",
    genero: "Ação / Sobrenatural",
    nota: 8.7,
    censura: 16,
    episodios: 47,
    linkImagem: "https://m.media-amazon.com/images/I/81jxwTCbzTL._UF1000,1000_QL80_.jpg",
    resumo: "Yuji Itadori engole um dedo amaldiçoado do Rei das Maldições, Ryomen Sukuna, para salvar amigos — e passa a hospedar o demônio mais poderoso dentro de si. Condenado à morte, ele entra na escola de feiticeiros para consumir todos os dedos de Sukuna antes de ser executado.",
    curiosidade: "Jujutsu Kaisen quebrou recordes de vendas de mangá consecutivas por meses. Gege Akutami, o autor, é conhecido por matar personagens queridos de forma brutal e inesperada."
  },
  {
    id: 11,
    nome: "Violet Evergarden",
    genero: "Drama / Romance",
    nota: 8.8,
    censura: 12,
    episodios: 13,
    linkImagem: "https://m.media-amazon.com/images/M/MV5BMWUwNDFiNjQtYjQ0MC00MTcxLWE0MGQtNTdkYTlhZGU2NDFmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    resumo: "Violet Evergarden, ex-soldado que perdeu os braços na guerra, tenta compreender as últimas palavras do major que amava: 'Eu te amo'. Ela se torna uma escritora de cartas automemorial, e cada carta que escreve a aproxima da compreensão das emoções humanas e de si mesma.",
    curiosidade: "A animação de Violet Evergarden é produzida pelo estúdio Kyoto Animation. Em 2019, o estúdio sofreu um ataque de incêndio criminoso devastador que tirou 36 vidas — um dos piores crimes do Japão moderno."
  },
  {
    id: 12,
    nome: "Cowboy Bebop",
    genero: "Ficção Científica / Noir",
    nota: 8.9,
    censura: 16,
    episodios: 26,
    linkImagem: "https://m.media-amazon.com/images/M/MV5BMTU3ZTdiOGQtYmYwYy00OGM5LThmNjMtZGJmNTVlZjk1ZmEyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    resumo: "No ano 2071, caçadores de recompensas viajam pelo sistema solar a bordo da nave Bebop. Spike Spiegel, um ex-criminoso de passado trágico, e seu parceiro Jet Black aceitam missões perigosas enquanto carregam bagagens emocionais impossíveis de largar. Uma obra sobre solidão, memória e o peso do passado.",
    curiosidade: "A trilha sonora de Yoko Kanno é considerada uma das melhores da história da animação. O tema 'Tank!' é tocado em jam sessions de jazz ao vivo ao redor do mundo até hoje."
  }
];

let idadeUsuario = null;
let filtroGeneroAtual = "";
let ordenacaoAtual = "nota-desc";

function init() {
  preencherFiltroGenero();
}

function setAge() {
  const input = document.getElementById("ageInput");
  const valor = parseInt(input.value);

  if (isNaN(valor) || valor < 1 || valor > 99) {
    input.style.borderColor = "var(--accent-pink)";
    input.placeholder = "Idade inválida!";
    input.value = "";
    return;
  }

  idadeUsuario = valor;

  document.getElementById("ageGate").style.display = "none";
  const main = document.getElementById("mainContent");
  main.style.display = "block";

  const emoji = idadeUsuario >= 18 ? "🔓" : idadeUsuario >= 14 ? "🔞" : idadeUsuario >= 12 ? "🔑" : "🧒";
  document.getElementById("userBadge").textContent = `${emoji} ${idadeUsuario} anos`;

  renderCatalogo();
}

function resetAge() {
  idadeUsuario = null;
  document.getElementById("mainContent").style.display = "none";
  document.getElementById("ageGate").style.display = "flex";
  document.getElementById("ageInput").value = "";
}

function preencherFiltroGenero() {
  const select = document.getElementById("filterGenero");
  // Coleta gêneros únicos
  const generos = [...new Set(animes.map(a => a.genero))].sort();
  generos.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g;
    select.appendChild(opt);
  });
}

function getAnimesFiltrados() {
  filtroGeneroAtual = document.getElementById("filterGenero").value;
  ordenacaoAtual    = document.getElementById("sortSelect").value;

  let lista = filtroGeneroAtual
    ? animes.filter(a => a.genero === filtroGeneroAtual)
    : [...animes];

  lista.sort((a, b) => {
    if (ordenacaoAtual === "nota-desc") return b.nota - a.nota;
    if (ordenacaoAtual === "nota-asc")  return a.nota - b.nota;
    if (ordenacaoAtual === "nome-asc")  return a.nome.localeCompare(b.nome);
    return 0;
  });

  return lista;
}

function getNotaClass(nota) {
  return nota >= 9.0
    ? "nota-top"
    : nota >= 8.0
    ? "nota-mid"
    : "nota-low";
}

function getCensuraClass(censura) {
  const mapa = { 0: "censura-livre", 10: "censura-10", 12: "censura-12", 14: "censura-14", 16: "censura-16", 18: "censura-18" };
  return mapa[censura] || "censura-14";
}

function getCensuraLabel(censura) {
  return censura === 0 ? "Livre" : `${censura}+`;
}

function isRestrito(anime) {
  // Se o usuário tem menos anos que a censura → restrito
  return idadeUsuario < anime.censura;
}


function isPremium(anime) {
  return anime.nota > 9 && anime.episodios > 100;
}

function renderStats(lista) {
  const statsBar = document.getElementById("statsBar");
  const total     = lista.length;
  const premiums  = lista.filter(isPremium).length;
  const mediaNota = total > 0 ? (lista.reduce((s, a) => s + a.nota, 0) / total).toFixed(1) : "—";
  const restritos = lista.filter(isRestrito).length;

  statsBar.innerHTML = `
    <div class="stat">📺 <span class="stat-val">${total}</span> animes</div>
    <div class="stat">⭐ Média: <span class="stat-val">${mediaNota}</span></div>
    <div class="stat">👑 Premium: <span class="stat-val">${premiums}</span></div>
    <div class="stat">🔒 Restritos: <span class="stat-val">${restritos}</span></div>
  `;
}

function criarCardHTML(anime) {
  const restrito = isRestrito(anime);
  const premium  = isPremium(anime);
  const notaClass = getNotaClass(anime.nota);
  const censuraClass = getCensuraClass(anime.censura);

  const midiaHTML = `
    <div class="card-media ${restrito ? "restricted" : ""}">
      <img src="${anime.linkImagem}" alt="${anime.nome}" loading="lazy"
           onerror="this.src='https://via.placeholder.com/320x200/0a0a12/00f0ff?text=SEM+IMAGEM'" />
      ${restrito ? `
        <div class="restricted-overlay">
          <span class="lock-icon">🔒</span>
          <span>CONTEÚDO RESTRITO</span>
          <span style="font-size:0.6rem;opacity:.6;">${anime.censura}+ anos</span>
        </div>` : ""}
    </div>`;

  const resumoHTML = `
    <p class="card-resumo ${restrito ? "restricted-text" : ""}">
      ${restrito ? "Este conteúdo é restrito para sua faixa etária." : anime.resumo.slice(0, 140) + "..."}
    </p>`;

  const curiosidadeHTML = `
    <div class="card-curiosidade ${restrito ? "restricted-text" : ""}">
      <strong>// VOCÊ SABIA?</strong>
      ${restrito ? "Desbloqueie para ver esta curiosidade." : anime.curiosidade.slice(0, 110) + "..."}
    </div>`;

  return `
    <article class="anime-card ${premium ? "premium" : ""}" onclick="abrirModal(${anime.id})">
      ${premium ? '<span class="premium-badge">👑 PREMIUM</span>' : ""}
      ${midiaHTML}
      <div class="card-body">
        <div class="card-meta">
          <h2 class="card-title">${anime.nome}</h2>
          <span class="card-nota ${notaClass}">${anime.nota}</span>
        </div>
        <div class="card-tags">
          ${anime.genero.split(" / ").map(g => `<span class="tag">${g}</span>`).join("")}
          <span class="tag">EP: ${anime.episodios}</span>
        </div>
        <p class="card-censura">
          Classificação: <span class="censura-label ${censuraClass}">${getCensuraLabel(anime.censura)}</span>
        </p>
        ${resumoHTML}
        ${curiosidadeHTML}
      </div>
    </article>`;
}

function renderCatalogo() {
  const lista = getAnimesFiltrados();
  const grid  = document.getElementById("catalogGrid");
  const empty = document.getElementById("emptyState");

  renderStats(lista);

  if (lista.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";
  grid.innerHTML = lista.map(criarCardHTML).join("");
}

function abrirModal(id) {
  const anime    = animes.find(a => a.id === id);
  const overlay  = document.getElementById("modalOverlay");
  const body     = document.getElementById("modalBody");
  const restrito = isRestrito(anime);
  const premium  = isPremium(anime);
  const notaClass = getNotaClass(anime.nota);

  let midiaModal;
  if (anime.linkImagem && anime.linkImagem.includes("embed")) {
    midiaModal = `<div class="card-media"><iframe src="${anime.linkImagem}" frameborder="0" allowfullscreen></iframe></div>`;
  } else {
    midiaModal = `
      <div class="card-media ${restrito ? "restricted" : ""}">
        <img src="${anime.linkImagem}" alt="${anime.nome}"
             onerror="this.src='https://via.placeholder.com/700x390/0a0a12/00f0ff?text=SEM+IMAGEM'" />
        ${restrito ? `<div class="restricted-overlay"><span class="lock-icon">🔒</span><span>CONTEÚDO RESTRITO</span></div>` : ""}
      </div>`;
  }

  body.innerHTML = `
    ${midiaModal}
    <h2 class="modal-title">
      ${premium ? "👑 " : ""}${anime.nome}
    </h2>
    <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
      <span class="card-nota ${notaClass}" style="font-size:1.1rem;">⭐ ${anime.nota}</span>
      ${anime.genero.split(" / ").map(g => `<span class="tag">${g}</span>`).join("")}
      <span class="tag">📺 ${anime.episodios} eps</span>
      <span class="censura-label ${getCensuraClass(anime.censura)}">${getCensuraLabel(anime.censura)}</span>
    </div>
    <div class="modal-divider"></div>
    <p class="modal-section-title">// SINOPSE</p>
    <p class="modal-resumo ${restrito ? "restricted-text" : ""}">
      ${restrito ? "⛔ Você precisa ter ${anime.censura} anos ou mais para ver este conteúdo." : anime.resumo}
    </p>
    <div class="modal-curiosidade ${restrito ? "restricted-text" : ""}">
      <strong style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:.15em;color:var(--accent-cyan);display:block;margin-bottom:8px;">// VOCÊ SABIA?</strong>
      ${restrito ? "Desbloqueie para ver esta curiosidade." : anime.curiosidade}
    </div>
  `;

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(event) {
  if (event && event.target !== document.getElementById("modalOverlay")) return;
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal({ target: document.getElementById("modalOverlay") });
});


document.addEventListener("DOMContentLoaded", () => {
  init();
  document.getElementById("ageInput").addEventListener("keydown", e => {
    if (e.key === "Enter") setAge();
  });
});
