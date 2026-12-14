/* ============================================================
   VerKids Óptica Infantil — interações
   Catálogo (idade/material/cor) · Simulador · Guia de medidas
   Blog modal · Agendamento por chips · FAQ
   ============================================================ */
(function () {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 3200);
  }

  /* ---------- SVG de óculos ---------- */
  function glassesSVG(color, shape) {
    const lensFill = 'rgba(255,255,255,.45)';
    const shine = (x) =>
      `<line x1="${x - 18}" y1="42" x2="${x - 2}" y2="78" stroke="rgba(255,255,255,.85)" stroke-width="7" stroke-linecap="round"/>`;
    let lenses = '';
    if (shape === 'round') {
      lenses =
        `<circle cx="88" cy="62" r="42" fill="${lensFill}" stroke="${color}" stroke-width="14"/>` +
        `<circle cx="232" cy="62" r="42" fill="${lensFill}" stroke="${color}" stroke-width="14"/>` + shine(88) + shine(232) +
        `<path d="M130 54q30-18 60 0" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round"/>` +
        `<path d="M46 50L10 34M274 50l36-16" stroke="${color}" stroke-width="13" stroke-linecap="round"/>`;
    } else if (shape === 'square') {
      lenses =
        `<rect x="42" y="24" width="94" height="76" rx="20" fill="${lensFill}" stroke="${color}" stroke-width="14"/>` +
        `<rect x="184" y="24" width="94" height="76" rx="20" fill="${lensFill}" stroke="${color}" stroke-width="14"/>` + shine(89) + shine(231) +
        `<path d="M136 48q24-14 48 0" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round"/>` +
        `<path d="M42 46L10 34M278 46l32-12" stroke="${color}" stroke-width="13" stroke-linecap="round"/>`;
    } else if (shape === 'sport') {
      lenses =
        `<path d="M28 34q60-22 120 0l-8 48q-52 18 -104 0Z" fill="${lensFill}" stroke="${color}" stroke-width="14" stroke-linejoin="round"/>` +
        `<path d="M292 34q-60-22 -120 0l8 48q52 18 104 0Z" fill="${lensFill}" stroke="${color}" stroke-width="14" stroke-linejoin="round"/>` + shine(88) + shine(232) +
        `<path d="M148 40q12-10 24 0" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"/>` +
        `<path d="M28 44L8 34M292 44l20-10" stroke="${color}" stroke-width="13" stroke-linecap="round"/>`;
    } else {
      lenses =
        `<ellipse cx="88" cy="62" rx="52" ry="40" fill="${lensFill}" stroke="${color}" stroke-width="14"/>` +
        `<ellipse cx="232" cy="62" rx="52" ry="40" fill="${lensFill}" stroke="${color}" stroke-width="14"/>` + shine(88) + shine(232) +
        `<path d="M140 52q20-14 40 0" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"/>` +
        `<path d="M36 50L10 36M284 50l26-14" stroke="${color}" stroke-width="13" stroke-linecap="round"/>`;
    }
    return `<svg viewBox="0 0 320 124" role="img" aria-label="Óculos ${shape}">${lenses}</svg>`;
  }

  /* ---------- Catálogo ---------- */
  const PRODUCTS = [
    { id: 1, sku: 'REF 01', name: 'Redondo Flex Azul',    brand: 'Linha Flex',  material: 'Flexível', colorKey: 'azul',     color: '#3A7BD5', colorName: 'Azul suave', shape: 'round',  ageLabel: '3 a 7 anos',  dims: 'Aro 46 · Ponte 17', cats: ['crianca'],                   price: 289, badges: ['Flexível', 'Anti-quebra'],        bg: '#DCEEFF' },
    { id: 2, sku: 'REF 02', name: 'Redondo Leve Rosa',    brand: 'Linha Flex',  material: 'Flexível', colorKey: 'rosa',     color: '#F28BB4', colorName: 'Rosa',       shape: 'round',  ageLabel: '3 a 7 anos',  dims: 'Aro 44 · Ponte 16', cats: ['crianca'],                   price: 259, badges: ['Ultraleve', 'Hipoalergênico'],    bg: '#FFE1EE' },
    { id: 3, sku: 'REF 03', name: 'Quadrado Azul',        brand: 'Linha Teen',  material: 'Acetato',  colorKey: 'azul',     color: '#2F5DA8', colorName: 'Azul',       shape: 'square', ageLabel: '4 a 9 anos',  dims: 'Aro 48 · Ponte 18', cats: ['crianca', 'tween'],          price: 279, badges: ['Acetato leve', 'Estojo incluso'], bg: '#DCE9F7' },
    { id: 4, sku: 'REF 04', name: 'Oval Baby Amarelo',    brand: 'Linha Baby',  material: 'Flexível', colorKey: 'amarelo',  color: '#E9B10C', colorName: 'Amarelo',    shape: 'oval',   ageLabel: '0 a 2 anos',  dims: 'Aro 40 · Ponte 15', cats: ['bebe'],                      price: 249, badges: ['Faixa elástica', 'Ultraleve'],    bg: '#FFE9A8' },
    { id: 5, sku: 'REF 05', name: 'Quadrado Roxo',        brand: 'Linha Teen',  material: 'Acetato',  colorKey: 'roxo',     color: '#9B59C9', colorName: 'Roxo',       shape: 'square', ageLabel: '8 a 12 anos', dims: 'Aro 50 · Ponte 18', cats: ['tween'],                       price: 329, badges: ['Design atual', 'Flexível'],       bg: '#EFDCF5' },
    { id: 6, sku: 'REF 06', name: 'Redondo Baby Menta',   brand: 'Linha Baby',  material: 'Flexível', colorKey: 'menta',    color: '#3FC1A5', colorName: 'Menta',      shape: 'round',  ageLabel: '0 a 2 anos',  dims: 'Aro 38 · Ponte 14', cats: ['bebe'],                      price: 229, badges: ['Faixa elástica', 'Sem arestas'],  bg: '#D9F5EC' },
    { id: 7, sku: 'REF 07', name: 'Esporte Laranja',      brand: 'Linha Sport', material: 'Flexível', colorKey: 'laranja',  color: '#F08A1D', colorName: 'Laranja',    shape: 'sport',  ageLabel: '6 a 12 anos', dims: 'Aro 48 · Ponte 17', cats: ['crianca', 'tween', 'esporte'], price: 349, badges: ['Anti-impacto', 'Não escorrega'],  bg: '#FFE3C4' },
    { id: 8, sku: 'REF 08', name: 'Oval Verde',           brand: 'Linha Flex',  material: 'Metal',    colorKey: 'verde',    color: '#5FAE4E', colorName: 'Verde',      shape: 'oval',   ageLabel: '3 a 8 anos',  dims: 'Aro 46 · Ponte 17', cats: ['crianca'],                   price: 269, badges: ['Metal flexível', 'Ultraleve'],    bg: '#E2F2D2' },
  ];

  const filters = { age: 'todos', material: 'todos', color: 'todas', search: '', sort: 'featured', favoritesOnly: false };
  let favorites = new Set(JSON.parse(localStorage.getItem('verkids-favs') || '[]'));

  function saveFavs() {
    localStorage.setItem('verkids-favs', JSON.stringify([...favorites]));
    $('#favCount').textContent = favorites.size;
  }

  function renderProducts() {
    const grid = $('#productGrid');
    const query = filters.search.trim().toLocaleLowerCase('pt-BR');
    let list = PRODUCTS.filter((p) =>
      (filters.age === 'todos' || p.cats.includes(filters.age)) &&
      (filters.material === 'todos' || p.material === filters.material) &&
      (filters.color === 'todas' || p.colorKey === filters.color) &&
      (!filters.favoritesOnly || favorites.has(p.id)) &&
      (!query || `${p.name} ${p.brand} ${p.colorName} ${p.material} ${p.ageLabel}`.toLocaleLowerCase('pt-BR').includes(query))
    );
    if (filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (filters.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    $('#emptyState').classList.toggle('hidden', list.length > 0);
    $('#countNote').textContent = `${list.length} ${list.length === 1 ? 'modelo disponível' : 'modelos disponíveis'}`;
    $('#clearFilters').classList.toggle('hidden', filters.age === 'todos' && filters.material === 'todos' && filters.color === 'todas' && !filters.search && filters.sort === 'featured' && !filters.favoritesOnly);
    const favoritesButton = $('#catalogFavorites');
    favoritesButton.classList.toggle('active', filters.favoritesOnly);
    favoritesButton.setAttribute('aria-pressed', String(filters.favoritesOnly));
    favoritesButton.querySelector('span').textContent = filters.favoritesOnly ? 'Ver todos' : 'Ver favoritos';

    grid.innerHTML = list.map((p) => {
      const isFav = favorites.has(p.id);
      return `
      <article class="product-card">
        <div class="product-visual" style="background:${p.bg}">
          <span class="product-tag">${p.sku}</span>
          <button class="fav-heart ${isFav ? 'active' : ''}" data-fav="${p.id}" aria-label="Favoritar ${p.name}" aria-pressed="${isFav}">${isFav ? '♥ Salvo' : '♡ Favoritar'}</button>
          ${glassesSVG(p.color, p.shape)}
        </div>
        <div class="product-body">
          <p class="product-brand">${p.brand}</p>
          <h3>${p.name}</h3>
          <p class="product-age">Indicado: ${p.ageLabel}</p>
          <div class="product-spec"><span>${p.material}</span><span>${p.dims}</span></div>
          <div class="product-badges">${p.badges.map((b) => `<span>${b}</span>`).join('')}</div>
          <div class="product-price">
            <small>Armação + lente monofocal</small>
            <strong>${money(p.price)}</strong>
            <span>ou 10x de ${money(p.price / 10)} sem juros</span>
          </div>
          <button class="btn btn-outline" data-try="${p.id}">Ver este modelo na loja <span aria-hidden="true">→</span></button>
        </div>
      </article>`;
    }).join('');

    $$('[data-fav]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.fav);
        const p = PRODUCTS.find((x) => x.id === id);
        if (favorites.has(id)) {
          favorites.delete(id);
          btn.classList.remove('active');
          btn.textContent = '♡ Favoritar';
          btn.setAttribute('aria-pressed', 'false');
          toast(`${p.sku} removido dos favoritos.`);
        } else {
          favorites.add(id);
          btn.classList.add('active');
          btn.textContent = '♥ Salvo';
          btn.setAttribute('aria-pressed', 'true');
          toast(`${p.sku} salvo nos favoritos (${favorites.size} modelo(s)).`);
        }
        saveFavs();
        if (filters.favoritesOnly) renderProducts();
      });
    });

    $$('[data-try]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRODUCTS.find((x) => x.id === Number(btn.dataset.try));
        applyToBuilder(p);
        document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
        toast(`${p.sku} aplicado ao simulador — confira formato e cor abaixo.`);
      });
    });
  }

  function setAgeFilter(v) {
    filters.age = v;
    $$('#ageFilterRow .chip').forEach((c) => c.classList.toggle('active', c.dataset.age === v));
    renderProducts();
  }

  $$('#ageFilterRow .chip').forEach((chip) =>
    chip.addEventListener('click', () => setAgeFilter(chip.dataset.age))
  );
  $$('#materialFilterRow .chip').forEach((chip) =>
    chip.addEventListener('click', () => {
      filters.material = chip.dataset.material;
      $$('#materialFilterRow .chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderProducts();
    })
  );
  $$('#colorFilterRow .color-dot').forEach((dot) =>
    dot.addEventListener('click', () => {
      filters.color = dot.dataset.color;
      $$('#colorFilterRow .color-dot').forEach((d) => d.classList.toggle('active', d === dot));
      renderProducts();
    })
  );
  $$('[data-age-filter]').forEach((card) =>
    card.addEventListener('click', () => {
      setAgeFilter(card.dataset.ageFilter);
      document.getElementById('colecao').scrollIntoView({ behavior: 'smooth' });
    })
  );

  function toggleFavoritesView() {
    if (!favorites.size && !filters.favoritesOnly) {
      toast('Salve um modelo no catálogo para encontrar seus favoritos aqui.');
      document.getElementById('colecao').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    filters.favoritesOnly = !filters.favoritesOnly;
    renderProducts();
    document.getElementById('colecao').scrollIntoView({ behavior: 'smooth' });
  }
  $('#favBtn').addEventListener('click', toggleFavoritesView);
  $('#catalogFavorites').addEventListener('click', toggleFavoritesView);
  $('#catalogSearch').addEventListener('input', (event) => {
    filters.search = event.target.value;
    renderProducts();
  });
  $('#catalogSort').addEventListener('change', (event) => {
    filters.sort = event.target.value;
    renderProducts();
  });
  function clearCatalogFilters() {
    filters.age = 'todos';
    filters.material = 'todos';
    filters.color = 'todas';
    filters.search = '';
    filters.favoritesOnly = false;
    $('#catalogSearch').value = '';
    $('#catalogSort').value = 'featured';
    $$('#ageFilterRow .chip').forEach((c) => c.classList.toggle('active', c.dataset.age === 'todos'));
    $$('#materialFilterRow .chip').forEach((c) => c.classList.toggle('active', c.dataset.material === 'todos'));
    $$('#colorFilterRow .color-dot').forEach((c) => c.classList.toggle('active', c.dataset.color === 'todas'));
    renderProducts();
  }
  $('#clearFilters').addEventListener('click', clearCatalogFilters);
  $('#emptyReset').addEventListener('click', clearCatalogFilters);

  /* ---------- Simulador ---------- */
  const builder = {
    shape: 'round',
    shapeLabel: 'Redondo clássico',
    color: '#3A7BD5',
    colorName: 'Azul suave',
    basePrice: 289,
    lensPrice: 0,
    lensName: 'Essencial',
  };

  function renderBuilder() {
    $('#builderStage').innerHTML = glassesSVG(builder.color, builder.shape);
    $('#builderModelName').textContent = `${builder.shapeLabel} · ${builder.colorName}`;
    const cn = $('#selectedColorName');
    if (cn) cn.textContent = builder.colorName;
    const cord = $('#extraCord').checked ? 29 : 0;
    const total = builder.basePrice + builder.lensPrice + cord;
    $('#builderTotal').textContent = money(total);
    $('#builderInstallments').textContent = `ou 10x de ${money(total / 10)} sem juros`;
    const sumBase = $('#sumBase'); if (sumBase) sumBase.textContent = money(builder.basePrice);
    const sumLens = $('#sumLens'); if (sumLens) sumLens.textContent = builder.lensPrice ? money(builder.lensPrice) : 'inclusa';
    const sumLensName = $('#sumLensName'); if (sumLensName) sumLensName.textContent = '— ' + builder.lensName;
    const sumExtra = $('#sumExtra'); if (sumExtra) sumExtra.textContent = cord ? money(cord) : '—';
  }

  function applyToBuilder(p) {
    builder.shape = p.shape;
    builder.shapeLabel = p.name.replace(/\s+(Azul|Rosa|Amarelo|Roxo|Menta|Laranja|Verde)$/i, '').trim();
    builder.color = p.color;
    builder.colorName = p.colorName;
    builder.basePrice = p.price;
    $$('#shapeRow .chip').forEach((c) => c.classList.toggle('active', c.dataset.shape === p.shape));
    $$('#swatchRow .swatch').forEach((s) =>
      s.classList.toggle('active', s.dataset.color.toLowerCase() === p.color.toLowerCase())
    );
    renderBuilder();
  }

  $$('#shapeRow .chip').forEach((chip) =>
    chip.addEventListener('click', () => {
      builder.shape = chip.dataset.shape;
      builder.shapeLabel = chip.dataset.label;
      $$('#shapeRow .chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderBuilder();
    })
  );
  $$('#swatchRow .swatch').forEach((sw) =>
    sw.addEventListener('click', () => {
      builder.color = sw.dataset.color;
      builder.colorName = sw.dataset.colorname;
      $$('#swatchRow .swatch').forEach((s) => s.classList.toggle('active', s === sw));
      renderBuilder();
    })
  );
  $$('#lensGrid .lens-row').forEach((row) => {
    const radio = $('input', row);
    radio.addEventListener('change', () => {
      $$('#lensGrid .lens-row').forEach((r) => r.classList.toggle('active', r === row));
      builder.lensPrice = Number(radio.value);
      builder.lensName = row.querySelector('strong').textContent;
      renderBuilder();
    });
  });
  $('#extraCord').addEventListener('change', renderBuilder);

  $('#builderCta').addEventListener('click', () => {
    const cord = $('#extraCord').checked ? ' + cordinha de segurança' : '';
    const modelo = `${builder.shapeLabel} ${builder.colorName}, lente ${builder.lensName}${cord}`;
    $('#fNotes').value = `Monte o seu: ${modelo} (estimado ${$('#builderTotal').textContent}).`;
    document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
    toast('Modelo anotado no agendamento — agora escolha o dia e o horário.');
  });

  renderProducts();
  saveFavs();
  renderBuilder();

  /* ---------- Guia de medidas ---------- */
  const GUIDE = {
    bebe: {
      title: 'Bebês · 0 a 2 anos',
      aro: '38–42 mm', ponte: '14–16 mm', haste: '110–120 mm',
      tip: 'Prefira faixa elástica macia e armação sem partes rígidas expostas. Conforto vem antes de tudo.',
    },
    crianca: {
      title: 'Crianças · 3 a 7 anos',
      aro: '44–48 mm', ponte: '16–18 mm', haste: '125–135 mm',
      tip: 'Ponte anatômica e haste flexível evitam que o óculos escorregue quando a criança olha para baixo.',
    },
    tween: {
      title: 'Pré-adolescentes · 8 a 12 anos',
      aro: '48–52 mm', ponte: '17–19 mm', haste: '135–145 mm',
      tip: 'Além da medida, considere o formato do rosto e a rotina: esporte pede haste que fixa melhor.',
    },
  };
  let guideAge = 'bebe';
  $$('#guideTabs .guide-tab').forEach((tab) =>
    tab.addEventListener('click', () => {
      guideAge = tab.dataset.guide;
      $$('#guideTabs .guide-tab').forEach((t) => t.classList.toggle('active', t === tab));
      const g = GUIDE[guideAge];
      $('#guideTitle').textContent = g.title;
      $('#guideAro').textContent = g.aro;
      $('#guidePonte').textContent = g.ponte;
      $('#guideHaste').textContent = g.haste;
      $('#guideTip').textContent = g.tip;
    })
  );
  $('#guideBtn').addEventListener('click', () => {
    setAgeFilter(guideAge);
    document.getElementById('colecao').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Blog (modal de artigo) ---------- */
  const ARTICLES = {
    sinais: {
      category: 'Sinais de alerta · 3 min de leitura',
      title: '5 sinais de que seu filho precisa de uma consulta',
      body: `
        <p><strong>1. Apertar os olhos com frequência.</strong> É o sinal clássico de miopia: a criança força a vista para enxergar de longe e acaba apertando os olhos na tela, no quadro e na rua.</p>
        <p><strong>2. Chegar muito perto da televisão ou do tablet.</strong> Se o rostinho está sempre colado na tela, vale a pena medir a visão.</p>
        <p><strong>3. Dor de cabeça no fim do dia.</strong> Pode ser cansaço visual por esforço para focar — especialmente em quem tem hipermetropia ou astigmatismo e não percebe.</p>
        <p><strong>4. Tropeçar, esbarrar ou errar o alvo com frequência.</strong> Nem sempre é desatenção: pode ser dificuldade de percepção de profundidade.</p>
        <p><strong>5. Evitar atividades de perto ou de longe.</strong> Quem não enxerga bem tende a fugir de leitura, desenho, bola e brincadeiras em grupo.</p>
        <p>Se você reconheceu um ou mais itens, agende uma avaliação. O exame infantil é rápido, indolor e adaptado à idade — e quanto antes, melhor o resultado.</p>`,
    },
    escolher: {
      category: 'Guia de compra · 4 min de leitura',
      title: 'Como escolher óculos para crianças sem errar',
      body: `
        <p><strong>Primeiro, o tamanho.</strong> A armação deve abraçar o rosto sem sobrar espaço nas laterais nem apertar as têmporas. Medimos aro, ponte e haste na prova — é o passo mais importante.</p>
        <p><strong>Material vem em segundo.</strong> Para menores de 8 anos, armações flexíveis (silicone ou termoplástico) sobrevivem a quedas e torções. Acima disso, acetato leve e metal flexível também funcionam bem.</p>
        <p><strong>Formato segue o rosto.</strong> Rostos mais arredondados combinam com formatos quadrados; rostos alongados ficam bem com ovais. Na loja, provamos dois ou três formatos lado a lado.</p>
        <p><strong>Cor é com eles.</strong> Criança que escolhe a cor usa o óculos. Nosso papel é garantir que o modelo escolhido caiba bem e tenha garantia — o resto é gosto.</p>
        <p><strong>E a lente?</strong> Antirreflexo ajuda em sala de aula e telas; filtro de luz azul faz sentido com uso intenso de dispositivos. A gente explica o custo-benefício de cada opção, sem empurrar nada.</p>`,
    },
    cuidados: {
      category: 'Cuidados · 3 min de leitura',
      title: 'Como os óculos sobrevivem à mochila (e à pia)',
      body: `
        <p><strong>Lave com água e sabão neutro.</strong> Uma vez por dia, no máximo. Nada de camisa, papel toalha ou detergente agressivo — eles riscam a lente com o tempo.</p>
        <p><strong>Sempre no estojo.</strong> O estojo rígido que acompanha o óculos é o melhor amigo da armação. Nada de deixar solto na mochila.</p>
        <p><strong>Tire com as duas mãos.</strong> Puxar pela haste de um lado entorta a armação aos poucos — e o ajuste na loja resolve, mas prevenir é melhor.</p>
        <p><strong>Cordinha ajuda.</strong> Para menores de 7 anos, a cordinha de segurança evita quedas no chão (e perdas no parquinho).</p>
        <p><strong>Passou algo de errado?</strong> Traga a criança: reajustes são gratuitos durante a garantia de 12 meses e levam minutos.</p>`,
    },
  };

  const modal = $('#blogModal');
  function openArticle(key) {
    const a = ARTICLES[key];
    if (!a) return;
    $('#blogModalCategory').textContent = a.category;
    $('#blogModalTitle').textContent = a.title;
    $('#blogModalBody').innerHTML = a.body;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    $('#blogClose').focus();
  }
  function closeArticle() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
  $$('[data-article]').forEach((btn) =>
    btn.addEventListener('click', () => openArticle(btn.dataset.article))
  );
  $('#blogClose').addEventListener('click', closeArticle);
  $('#blogModalCta').addEventListener('click', closeArticle);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeArticle(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeArticle();
  });

  /* ---------- Agendamento por chips ---------- */
  const form = $('#bookingForm');
  let selectedDate = null;
  let selectedTime = '';

  function buildDays() {
    const wrap = $('#dayChips');
    wrap.innerHTML = '';
    const days = [];
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + 1);
    while (days.length < 7) {
      if (d.getDay() !== 0) days.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    days.forEach((day) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-chip';
      btn.dataset.iso = day.toISOString().split('T')[0];
      btn.setAttribute('aria-label', day.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }));
      btn.innerHTML =
        `<small>${day.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</small>` +
        `<strong>${String(day.getDate()).padStart(2, '0')}</strong>`;
      btn.addEventListener('click', () => {
        $$('.day-chip', wrap).forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        selectedDate = {
          iso: btn.dataset.iso,
          weekday: day.getDay(),
          label: day.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }),
        };
        selectedTime = '';
        buildTimes();
      });
      wrap.appendChild(btn);
    });
  }

  function buildTimes() {
    const wrap = $('#timeChips');
    const isSat = selectedDate && selectedDate.weekday === 6;
    const times = isSat
      ? ['09:00', '10:00', '11:00', '13:00']
      : ['09:00', '10:00', '11:00', '13:30', '15:00', '16:30', '17:30'];
    wrap.innerHTML = '';
    times.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'time-chip';
      btn.textContent = t;
      btn.addEventListener('click', () => {
        $$('.time-chip', wrap).forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        selectedTime = t;
      });
      wrap.appendChild(btn);
    });
  }

  buildDays();
  buildTimes();

  $('#fPhone').addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
    else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    else if (v.length > 0) v = `(${v}`;
    e.target.value = v;
  });

  function showError(msg) {
    const err = $('#formError');
    err.textContent = msg;
    err.classList.remove('hidden');
    err.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#fName').value.trim();
    const phone = $('#fPhone').value.trim();
    const child = $('#fChild').value.trim();
    const age = $('#fAge').value;
    const service = $('#fService').value;
    const notes = $('#fNotes').value.trim();

    if (name.length < 2) return showError('Informe o nome do responsável pela criança.');
    if (phone.replace(/\D/g, '').length < 10) return showError('Informe um WhatsApp válido para confirmarmos a visita.');
    if (!selectedDate) return showError('Escolha um dia para a visita nos botões acima.');
    if (!selectedTime) return showError('Escolha um horário disponível.');

    $('#formError').classList.add('hidden');
    const protocolo = 'VK-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const primeiroNome = name.split(' ')[0];

    $('#successText').textContent =
      `${primeiroNome}, recebemos sua solicitação${child ? ` para ${child}` : ''}. Confirmamos pelo WhatsApp em até 1 hora útil.`;

    $('#successSummary').innerHTML = `
      <p><span>Protocolo</span><strong>${protocolo}</strong></p>
      <p><span>Data</span><strong>${selectedDate.label} · ${selectedTime}</strong></p>
      <p><span>Serviço</span><strong>${service}</strong></p>
      ${age ? `<p><span>Idade</span><strong>${age}</strong></p>` : ''}
      ${notes ? `<p><span>Observação</span><strong>${notes}</strong></p>` : ''}`;

    const waMsg = encodeURIComponent(
      `Olá, VerKids! Sou ${name}. Agendei pelo site (protocolo ${protocolo}) para ${selectedDate.label} às ${selectedTime} — ${service}.${child ? ` Criança: ${child}${age ? ` (${age})` : ''}.` : ''}${notes ? ` Obs: ${notes}` : ''}`
    );
    $('#successWhats').href = `https://wa.me/5541999999999?text=${waMsg}`;

    form.classList.add('hidden');
    $('#bookingSuccess').classList.remove('hidden');
    $('#bookingSuccess').scrollIntoView({ behavior: 'smooth', block: 'center' });
    localStorage.setItem('verkids-agendamento', JSON.stringify({
      name, phone, child, age, date: selectedDate.iso, time: selectedTime, service, notes, protocolo,
    }));
  });

  $('#newBookingBtn').addEventListener('click', () => {
    form.reset();
    selectedDate = null;
    selectedTime = '';
    $$('.day-chip.active').forEach((c) => c.classList.remove('active'));
    buildTimes();
    $('#bookingSuccess').classList.add('hidden');
    form.classList.remove('hidden');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ---------- FAQ ---------- */
  $$('.faq-item').forEach((item) => {
    const btn = $('.faq-q', item);
    const panel = $('.faq-a', item);
    btn.addEventListener('click', () => {
      const open = item.classList.contains('open');
      $$('.faq-item.open').forEach((other) => {
        other.classList.remove('open');
        $('.faq-a', other).style.maxHeight = '0px';
        $('.faq-q', other).setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Menu mobile e reveal ---------- */
  const burger = $('#burger');
  const nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('show');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('#nav a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('show');
    burger.classList.remove('open');
  }));

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add('visible')),
    { threshold: 0.12 }
  );
  $$('.reveal').forEach((el) => observer.observe(el));

  $('#year').textContent = new Date().getFullYear();
})();
