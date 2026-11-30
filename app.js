(() => {
  const { chapters, terms, words } = window.INNOVATION_COURSE;
  const examples = window.INNOVATION_EXAMPLES || {};
  const locales = ['en','ru','ko','uz'];
  const languageNames = ['English','Русский','한국어','O‘zbekcha'];
  const copy = {
    home:['Overview','Обзор','개요','Bosh sahifa'], terms:['Terms','Термины','용어','Atamalar'],
    final:['Final practice','Тренировка к финалу','기말 대비','Final mashqi'],
    title:['Technology Management & Innovation','Управление технологиями и инновациями','기술경영과 혁신','Texnologiya boshqaruvi va innovatsiya'],
    introduction:['Review the topics taught after midterm. Read the definition, follow an illustrated scene and test whether you can recognize the concept.',
      'Повтори темы после мидтерма. Прочитай определение, посмотри сцену и проверь, узнаешь ли понятие по описанию.',
      '중간고사 이후 주제를 복습하세요. 정의와 장면을 보고 설명으로 개념을 알아볼 수 있는지 확인하세요.',
      'Midtermdan keyingi mavzularni takrorlang. Ta’rifni o‘qing, sahnani ko‘ring va tushunchani izohdan toping.'],
    range:['Weeks 9–15 · Schilling, 7th ed.','Недели 9–15 · Schilling, 7-е изд.','9~15주 · Schilling 7판','9–15-haftalar · Schilling 7-nashr'],
    scope:['The syllabus lists these weeks after midterm. It gives no official final coverage. For week 15, the cards use two examples from the book. The lecture slides would confirm the other AI terms.',
      'Программа ставит эти недели после мидтерма. Точный объём финала в ней не указан. Для недели 15 разобраны два примера из книги, остальные термины этой недели нужно сверить со слайдами.',
      '강의계획서에서 이 주제는 중간고사 이후에 나옵니다. 기말 범위는 별도로 명시되지 않았습니다. 15주는 교재의 두 사례를 다룹니다. 다른 AI 용어는 강의 자료를 확인하세요.',
      'Dastur bu mavzularni midtermdan keyin beradi. Finalning rasmiy doirasi ko‘rsatilmagan. 15-hafta uchun kitobdan ikki misol bor. Boshqa AI atamalari slaydlardan aniqlanadi.'],
    chapters:['Study by week','Темы по неделям','주차별 학습','Haftalar bo‘yicha'],
    week:['Week','Неделя','주차','Hafta'], chapter:['Chapter','Глава','장','Bob'], pages:['pp.','с.','쪽','bet'],
    all:['All weeks','Все недели','전체 주차','Barcha haftalar'], search:['Search terms','Поиск по терминам','용어 검색','Atama qidirish'],
    empty:['No matching terms','Ничего не найдено','일치하는 용어 없음','Mos atama topilmadi'],
    scene:['Illustrated example','Сцена для понимания','예시 장면','Tasviriy misol'],
    example:['Practical example','Пример на практике','실전 예시','Amaliy misol'],
    prev:['Previous','Назад','이전','Oldingi'], next:['Next','Далее','다음','Keyingi'],
    play:['Play scene','Проиграть сцену','장면 재생','Sahnani ijro etish'], pause:['Pause','Пауза','일시정지','To‘xtatish'],
    learned:['Mark reviewed','Отметить как пройденное','복습 완료 표시','Takrorlandi deb belgilash'],
    done:['Reviewed','Пройдено','복습 완료','Takrorlandi'],
    start:['Start practice','Начать тренировку','연습 시작','Mashqni boshlash'],
    practiceChapter:['Practise this week','Проверка по неделе','이 주차 연습','Shu hafta mashqi'],
    prompts:['Which term fits this description?','Какой термин подходит к этому описанию?','설명에 맞는 용어는?','Ta’rifga qaysi atama mos?'],
    settings:['Practise by week or mix definitions from all the topics.','Потренируйся по отдельной неделе или смешай определения из всех тем.','한 주차를 연습하거나 여러 주차의 정의를 섞어 풀어 보세요.','Bir hafta bo‘yicha mashq qiling yoki barcha atamalarni aralashtiring.'],
    mixed:['Mixed final','Смешанная тренировка','종합 연습','Aralash mashq'],
    check:['Check','Проверить','확인','Tekshirish'],
    correct:['Correct','Верно','정답','To‘g‘ri'], wrong:['Correct answer','Правильный ответ','정답','To‘g‘ri javob'],
    result:['Results','Результат','결과','Natija'], retry:['Try again','Новая попытка','다시 연습','Yana urinish'],
    review:['Review term','Повторить термин','용어 복습','Atamani takrorlash'],
    navigation:['Main navigation','Основная навигация','주 탐색 메뉴','Asosiy navigatsiya'],
    languages:['Site language','Язык сайта','사이트 언어','Sayt tili'],
    englishTerm:['English term','Термин по-английски','영어 용어','Inglizcha atama'],
  };
  const get = id => document.getElementById(id);
  const store = (key, initial) => { try { return JSON.parse(localStorage.getItem('innovation:' + key)) ?? initial; } catch { return initial; } };
  const save = (key, value) => { try { localStorage.setItem('innovation:' + key, JSON.stringify(value)); } catch {} };
  const storedLanguage = store('language', 'ru');
  let lang = locales.includes(storedLanguage) ? storedLanguage : 'ru';
  const local = values => values[locales.indexOf(lang)];
  const txt = key => local(copy[key]);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const reviewed = new Set(store('reviewed', []));
  const byId = new Map(terms.map(term => [term.id, term]));
  const byWeek = new Map(chapters.map(chapter => [chapter[0], chapter]));
  const routes = ['home','terms','term','final','practice'];
  let route = {};
  let termStep = 0;
  let previousStep = 0;
  let timer = null;
  let quiz = null;
  let query = '';

  function header() {
    document.documentElement.lang = lang;
    document.title = 'Innovation · ' + txt(route.page === 'term' ? 'terms' : route.page === 'practice' ? 'final' : route.page);
    get('nav').setAttribute('aria-label',txt('navigation'));
    get('languages').setAttribute('aria-label',txt('languages'));
    get('nav').innerHTML = ['home','terms','final'].map(key => {
      const selected = key === route.page || (key === 'terms' && route.page === 'term') || (key === 'final' && route.page === 'practice');
      return `<a href="#/${key}"${selected?' aria-current="page"':''}>${txt(key)}</a>`;
    }).join('');
    get('languages').innerHTML = locales.map((code,i) => `<button type="button" data-lang="${code}" aria-label="${languageNames[i]}" aria-pressed="${lang===code}">${code.toUpperCase()}</button>`).join('');
  }
  function label(chapter) {
    const [week, number, pages] = chapter;
    return `${txt('week')} ${week} · ${number ? txt('chapter') + ' ' + number + ' · ' : 'Schilling · '}${txt('pages')} ${pages}`;
  }
  function groupCards() {
    return chapters.map(chapter => {
      const [week,,, name] = chapter;
      const list = terms.filter(t => t.week === week);
      const count = list.filter(t => reviewed.has(t.id)).length;
      return `<article class="panel week-card"><p class="reference">${esc(label(chapter))}</p><h2><a href="#/terms/${week}">${esc(local(name))}</a></h2>
        <p class="muted">${count} / ${list.length} ${txt('done').toLowerCase()}</p><a class="button secondary" href="#/practice/${week}">${txt('practiceChapter')}</a></article>`;
    }).join('');
  }
  function home() {
    const photo = window.INNOVATION_COVER || 'assets/workshop.webp';
    return `<section class="panel hero"><div><p class="reference">${txt('range')}</p><h1>${txt('title')}</h1><p>${txt('introduction')}</p>
      <div class="buttons"><a class="button primary" href="#/terms">${txt('terms')}</a><a class="button secondary" href="#/final">${txt('final')}</a></div></div>
      <img src="${esc(photo)}" alt=""></section><p class="scope">${txt('scope')}</p><h2 class="section-title">${txt('chapters')}</h2><div class="cards">${groupCards()}</div>`;
  }
  function filtered() {
    const normalize = value => value.toLocaleLowerCase()
      .replace(/['’ʻʼ‘\x60]/g,'').replace(/[\p{Pd}_]+/gu,' ').replace(/\s+/g,' ').trim();
    const needle = normalize(query);
    return terms.filter(term => (!route.id || term.week === Number(route.id)) &&
      (!needle || [...term.title,local(term.meaning)].some(text => normalize(text).includes(needle))));
  }
  function list() {
    const found = filtered();
    return found.length ? found.map(term => {
      const photo = examples[term.id]?.photo;
      const thumbnail = photo ? `<img class="term-thumbnail" src="assets/${esc(photo)}.webp" alt="" width="54" height="42" loading="lazy" decoding="async">`
        : `<span class="term-icon" aria-hidden="true">${words[term.scene[0]][0]}</span>`;
      return `<a class="panel term-card" href="#/term/${term.id}">
        ${thumbnail}<div><small>${txt('week')} ${term.week}</small>
        <strong>${esc(local(term.title))}${reviewed.has(term.id)?' ✓':''}</strong></div></a>`;
    }).join('') : `<p>${txt('empty')}</p>`;
  }
  function renderTerms() {
    const current = byWeek.get(Number(route.id));
    return `<h1>${current ? esc(local(current[3])) : txt('terms')}</h1>
      <div class="filters"><label>${txt('search')} <input id="search" type="search" value="${esc(query)}"></label><label>${txt('chapters')}
       <select id="week"><option value="">${txt('all')}</option>${chapters.map(([week,,,name])=>`<option value="${week}"${String(week)===route.id?' selected':''}>${esc(local(name))}</option>`).join('')}</select></label></div>
      <div class="cards term-cards" id="termList" aria-live="polite">${list()}</div>`;
  }
  function scene(term) {
    const nodes = term.scene.map((key, i) => {
      const [icon, names] = words[key];
      return `<div class="scene-node${i===termStep?' active':''}"><span aria-hidden="true">${icon}</span><strong>${esc(local(names))}</strong></div>`;
    }).join('');
    return `<div class="scene-track" style="--from:${previousStep * 33.333}%;--to:${termStep * 33.333}%">${nodes}<div class="scene-marker" aria-hidden="true"></div></div>
      <div class="scene-bottom"><div class="buttons"><button data-action="scene-prev"${termStep===0?' disabled':''}>${txt('prev')}</button>
      <button data-action="scene-play">${txt(timer===null?'play':'pause')}</button><button data-action="scene-next"${termStep===term.scene.length-1?' disabled':''}>${txt('next')}</button></div>
      <output>${termStep+1} / ${term.scene.length}</output></div>`;
  }
  function renderExample(term) {
    const example = examples[term.id];
    if (!example) return '';
    const { text, photo, alt } = example;
    return `<section class="panel detail term-example${photo ? ' has-photo' : ''}">
      <div><h2>${txt('example')}</h2><p>${esc(local(text))}</p></div>
      ${photo ? `<img src="assets/${esc(photo)}.webp" alt="${esc(local(alt))}" width="900" height="600" decoding="async">` : ''}
    </section>`;
  }
  function renderTerm(term) {
    const group = byWeek.get(term.week);
    const next = terms[terms.indexOf(term)+1];
    return `<p class="crumb"><a href="#/terms/${term.week}">${esc(local(group[3]))}</a></p>
      <article class="panel detail"><p class="reference">Schilling · ${txt('pages')} ${term.page}</p>
       <h1>${esc(local(term.title))}</h1>${lang!=='en' && local(term.title)!==term.title[0] ? `<details class="english"><summary>${txt('englishTerm')}</summary><p lang="en">${esc(term.title[0])}</p></details>` : ''}
       <p class="definition">${esc(local(term.meaning))}</p></article>
       ${renderExample(term)}
       <section class="panel detail"><h2>${txt('scene')}</h2><div id="scenePane">${scene(term)}</div></section>
       <div class="buttons"><button class="primary" type="button" data-action="mark" aria-pressed="${reviewed.has(term.id)}">${txt(reviewed.has(term.id)?'done':'learned')}</button>
       ${next?`<a class="button secondary" href="#/term/${next.id}">${esc(local(next.title))}</a>`:''}<a class="button secondary" href="#/practice/${term.week}">${txt('practiceChapter')}</a></div>`;
  }
  function shuffled(items) {
    const array = [...items];
    for (let i=array.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [array[i],array[j]] = [array[j],array[i]];
    }
    return array;
  }
  function newQuiz(group) {
    const forWeek = week => shuffled(terms.filter(term=>term.week===week));
    const questions = group
      ? forWeek(Number(group))
      : shuffled(chapters.flatMap(([week])=>forWeek(week).slice(0,week===15?2:3)));
    return { group, i:0, pick:'', checked:false, correct:0, missed:[], questions:questions.map(term=>{
      const related = forWeek(term.week).filter(t=>t.id!==term.id);
      const alternatives = [...related, ...shuffled(terms.filter(t=>t.week!==term.week))].slice(0,3);
      return {term,options:shuffled([term,...alternatives])};
    }) };
  }
  function practice() {
    const q = quiz.questions[quiz.i];
    if (!q) return `<section class="panel detail"><h1>${txt('result')}</h1><div class="score">${quiz.correct} / ${quiz.questions.length}</div>
      <div class="buttons"><button class="primary" data-action="retry">${txt('retry')}</button><a class="button secondary" href="#/final">${txt('final')}</a></div>
      <ul>${quiz.missed.map(term=>`<li><a href="#/term/${term.id}">${esc(local(term.title))}</a></li>`).join('')}</ul></section>`;
    const right = quiz.pick === q.term.id;
    return `<p class="crumb"><a href="#/final">${txt('final')}</a></p><section class="panel detail quiz">
      <p class="reference">${quiz.i+1} / ${quiz.questions.length}</p><h1>${txt('prompts')}</h1><p class="definition">${esc(local(q.term.meaning))}</p>
      <div class="options">${q.options.map(o=>`<button data-action="select" data-id="${o.id}" aria-pressed="${quiz.pick===o.id}"
      class="${quiz.checked && o.id===q.term.id?'right':quiz.checked && quiz.pick===o.id?'wrong':''}"${quiz.checked?' disabled':''}>${esc(local(o.title))}</button>`).join('')}</div>
      ${quiz.checked?`<div class="feedback" role="status"><strong>${txt(right?'correct':'wrong')} · ${esc(local(q.term.title))}</strong> <a href="#/term/${q.term.id}">${txt('review')}</a></div>`:''}
      <div class="buttons"><button class="primary" data-action="${quiz.checked?'continue':'check'}"${quiz.pick?'':' disabled'}>${txt(quiz.checked?'next':'check')}</button></div></section>`;
  }
  function render() {
    header();
    const t = byId.get(route.id);
    const output = route.page==='term'&&t ? renderTerm(t)
     : route.page==='terms' ? renderTerms()
     : route.page==='practice' ? practice()
     : route.page==='final' ? `<h1>${txt('final')}</h1><p>${txt('settings')}</p><div class="buttons"><a href="#/practice" class="button primary">${txt('mixed')}</a></div><p class="scope">${txt('scope')}</p><div class="cards">${groupCards()}</div>`
     : home();
    get('main').innerHTML = output;
  }
  function stop() { if (timer!==null) clearInterval(timer); timer=null; }
  function navigate() {
    stop();
    const [page,id] = location.hash.replace(/^#\/?/,'').split('/');
    route = {page:routes.includes(page)?page:'home',id:page==='term'?id:byWeek.has(Number(id))?id:''};
    if (route.page==='term' && !byId.has(id)) route={page:'terms',id:''};
    termStep=previousStep=0;
    query='';
    if (route.page==='practice' && quiz?.group!==route.id) quiz=newQuiz(route.id);
    render();
    window.scrollTo(0,0);
  }
  get('languages').addEventListener('click', event => {
    const button = event.target.closest('[data-lang]');
    if (!button) return;
    stop(); lang=button.dataset.lang;save('language',lang);render();
    get('languages').querySelector('[data-lang="'+lang+'"]')?.focus();
  });
  get('main').addEventListener('input', event => {
    if (event.target.id==='search') {query=event.target.value;get('termList').innerHTML=list();}
  });
  get('main').addEventListener('change', event => {
    if (event.target.id==='week') location.hash='#/terms'+(event.target.value?'/'+event.target.value:'');
  });
  function moveScene(term, target) {
    previousStep=termStep;termStep=Math.min(term.scene.length-1,Math.max(0,target));
  }
  function updateScene(term, action) {
    const pane=get('scenePane');
    pane.innerHTML=scene(term);
    pane.querySelector('[data-action="'+action+'"]:not(:disabled)')?.focus({preventScroll:true});
  }
  get('main').addEventListener('click', event => {
    const control=event.target.closest('[data-action]');
    if (!control || control.disabled) return;
    const {action,id}=control.dataset;
    if (route.page==='term') {
      const term=byId.get(route.id);
      if (action.startsWith('scene-')) {
        const playing=timer!==null;
        stop();
        if (action==='scene-prev') moveScene(term,termStep-1);
        if (action==='scene-next') moveScene(term,termStep+1);
        if (action==='scene-play' && !playing) {
          if (termStep===term.scene.length-1) moveScene(term,0);
          timer=setInterval(()=>{
            moveScene(term,termStep+1);
            if (termStep===term.scene.length-1) stop();
            updateScene(term,'scene-play');
          },1400);
        }
        updateScene(term,action);
        return;
      }
      if (action==='mark') {reviewed.add(term.id);save('reviewed',[...reviewed]);}
    }
    if (route.page==='practice') {
      const q=quiz.questions[quiz.i];
      if (action==='select' && !quiz.checked) quiz.pick=id;
      if (action==='check' && quiz.pick && !quiz.checked) {
        quiz.checked=true;
        if (quiz.pick===q.term.id) quiz.correct++;
        else quiz.missed.push(q.term);
      }
      if (action==='continue' && quiz.checked) {quiz.i++;quiz.pick='';quiz.checked=false;}
      if (action==='retry') quiz=newQuiz(route.id);
    }
    render();
    const fallback=get('main').querySelector('h1');
    const target=get('main').querySelector('[data-action="'+action+'"]:not(:disabled)') || fallback;
    if (target && target===fallback) target.tabIndex=-1;
    target?.focus({preventScroll:true});
  });
  window.addEventListener('hashchange',navigate);
  navigate();
})();
