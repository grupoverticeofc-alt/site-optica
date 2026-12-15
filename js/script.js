/* ============================================================
   VerKids Óptica Infantil — interações
   Guia de medidas · Blog · Agendamento
   Blog modal · Agendamento por chips · FAQ
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Sempre abrir no topo da página ---------- */
  // Impede que o navegador restaure a rolagem anterior (abrir no final da página).
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) window.scrollTo(0, 0);
  window.addEventListener('load', () => {
    if (!location.hash) window.scrollTo(0, 0);
  });

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Reveal (primeiro, para não depender do resto) ---------- */
  const revealEls = $$('.reveal');
  function revealAll() { revealEls.forEach((el) => el.classList.add('visible')); }
  try {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            observer.unobserve(en.target);
          }
        }),
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
      // Revela imediatamente o que já está na viewport (evita "flash" invisível).
      revealEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      });
    } else {
      revealAll();
    }
    window.__verkidsRevealReady = true;
  } catch (_) {
    revealAll();
    window.__verkidsRevealReady = true;
  }

  try {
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
    $$('[data-age-guide]').forEach((card) =>
      card.addEventListener('click', () => {
        const tab = $(`#guideTabs [data-guide="${card.dataset.ageGuide}"]`);
        if (tab) tab.click();
        document.getElementById('medidas').scrollIntoView({ behavior: 'smooth' });
      })
    );

    $('#guideBtn').addEventListener('click', () => {
      document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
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
      $('#successWhats').href = `https://wa.me/5541992548425?text=${waMsg}`;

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

    /* ---------- Menu mobile ---------- */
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

    $('#year').textContent = new Date().getFullYear();
  } catch (err) {
    console.error('VerKids: erro na inicialização.', err);
    // Garante que o conteúdo fique visível mesmo se algo falhar acima.
    revealAll();
  }
})();
