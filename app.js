const steps = [
  { phase: 'ЗЕРТТЕУ', title: 'Алдымен — зерттеу сұрағы.', text: 'Оқу бағдарламасына сай тарихи тақырып таңдап, фильм жауап беретін негізгі сұрақты нақтыла. Сұрақ бүкіл команданың зерттеу бағытын айқындайды.', output: 'Зерттеу сұрағы және нақты тақырып' },
  { phase: 'ДЕРЕККӨЗ', title: 'Дерекке дейін — асықпа.', text: 'Оқулықты, ғылыми еңбекті, құжатты, карта мен архив материалын ізде. Әр дереккөздің авторын, жазылған уақытын, мақсатын және сенімділігін бағала.', output: 'Бағаланған дереккөздер жинағы' },
  { phase: 'ДӘЛЕЛ', title: 'Бәрін бір досьеге жина.', text: 'Оқиғаның хронологиясын, негізгі тұлғаларын, себептері мен салдарын, маңызды орындарын жаз. Әр тарихи тұжырымның қасына оны растайтын дереккөзді тірке.', output: 'Дереккөздерге сүйенген тарихи досье' },
  { phase: 'СЦЕНАРИЙ', title: 'Деректі кадр тіліне көшір.', text: 'Досье негізінде сценарий, көріністер реті, кейіпкерлер, орындар, киім және реквизит жоспарын жаса. Дерекпен расталмаған көркем шешімді бөлек белгіле.', output: 'Сценарий және көріністер жоспары' },
  { phase: 'ӨНДІРІС', title: 'Кадр жаса. Дәлелді сақта.', text: 'Сценарийге сай көріністерді түсір немесе фильм жасау құралдарын пайдалан. Кадр сабақтастығын, дыбыс пен монтажды бақыла; тарихи мазмұнды бұрмалайтын нәтижені түзет немесе қолданба.', output: 'Түсірілімі мен монтажы дайын фильм' },
  { phase: 'ВЕРИФИКАЦИЯ', title: 'Тарихшыға тексерт.', text: 'Тарихшы сценарийдегі тұжырымдарды, пайдаланылған дереккөздерді және маңызды көрнекі шешімдерді қарайды. Ескерту болса, түзетіп, қайта ұсын.', output: 'Тексеру қорытындысы және қажет болса түзету' },
  { phase: 'ҚОРҒАУ', title: 'Өз шешіміңді қорғай біл.', text: 'Команда фильмді таныстырады. Әр қатысушы өз рөлін, дереккөздерін және атқарған жұмысын түсіндіреді. Тарихшы мен оқытушы фильмдегі тарихи дәлелдер туралы сұрақ қоя алады.', output: 'Жеке түсіндірмесі бар командалық қорғау' },
  { phase: 'БІЛІМ ҚОРЫ', title: 'Сапалы жұмысты сақта.', text: 'Тек тексерілген әрі авторлық құқық талаптары орындалған фильм оқу қорына енгізіледі. Онымен бірге аннотация, оқу мақсаты, дереккөздер және тексеру мәртебесі беріледі.', output: 'Тексерілген оқу фильмі және оған қатысты мәліметтер' }
];

const criteria = [
  { value: '35', title: 'Дәлел қайда?', text: 'Дереккөздердің сенімділігі, тарихи сәйкестік, факт пен көркем реконструкцияның ара-жігі.' },
  { value: '25', title: 'Себеп-салдар түсінікті ме?', text: 'Оқиғаның себептері, тарихи контексті, тұлғалардың рөлі мен ықпалы қаншалықты дәл ашылған?' },
  { value: '15', title: 'Оқиға қалай баяндалды?', text: 'Сценарий оқиғаны қисынды жеткізе ме? Шығармашылық шешім тарихи мазмұнды түсінуге қызмет ете ме?' },
  { value: '10', title: 'Фильм тұтас па?', text: 'Кадр сабақтастығы, дыбыс, монтаж және техникалық орындалу көрерменге түсінікті ме?' },
  { value: '15', title: 'Әркім өз үлесін қорғай ма?', text: 'Қатысушы өз міндетін, пайдаланған дереккөздерін және қабылдаған тарихи шешімдерін түсіндіре ала ма?' }
];

const statuses = [
  { seal: '✓', kicker: 'САРАПШЫ ҚАРАСТЫ', title: 'Тексерілді', text: 'Негізгі тарихи тұжырымдар мен маңызды көрнекі шешімдер сенімді дереккөздермен расталған. Көркем реконструкция болса, оның сипаты көрерменге түсінікті.' },
  { seal: '↻', kicker: 'НАҚТЫЛАУ ҚАЖЕТ', title: 'Түзетуді қажет етеді', text: 'Нақтылауды немесе қайта жасауды қажет ететін тұстар бар. Түзетілген нұсқа тарихшыға қайта ұсынылады; күмәнді көрініс әзірше мақұлданған деп саналмайды.' },
  { seal: '×', kicker: 'ТЕКСЕРУДЕН ӨТПЕДІ', title: 'Қабылданбады', text: 'Елеулі тарихи қате бар немесе тұжырымдарды негіздейтін дереккөз жеткіліксіз. Қате түзетілмесе, фильм оқу қорына не конкурсқа жіберілмейді.' }
];

const questions = [
  { q: 'Фильм жасау үдерісі ең алдымен неден басталады?', a: ['Камера таңдап, кадр түсіруден', 'Зерттеу тақырыбы мен негізгі сұрақты анықтаудан', 'Титр мен музыканы құрастырудан'], correct: 1, why: 'Дұрыс. Команда әуелі оқу мақсатына сай тақырып пен фильмге бағыт беретін зерттеу сұрағын анықтайды.' },
  { q: 'Дереккөздің сенімділігін бағалағанда нені ескеру керек?', a: ['Тек мәтіннің ұзындығын', 'Авторын, жасалған уақытын, мақсаты мен дәлелін', 'Суретінің сапасы мен безендірілуін'], correct: 1, why: 'Иә. Автор, уақыт, мақсат және дерекке сүйенгендігі — дереккөзді бағалаудың маңызды өлшемдері.' },
  { q: 'Тарихшы тексермей қалған фильмді не істеу керек?', a: ['Тарихи білім қорына бірден жіберу', 'Тек көркем монтажын түзету', 'Тексеруге ұсынып, қажет болса ескертулер бойынша түзету'], correct: 2, why: 'Дұрыс. Тарихи верификация міндетті; елеулі қате түзетілмесе, фильм қорға жарияланбайды.' },
  { q: 'Жасанды интеллектіні қолдану туралы дұрыс қағида қайсы?', a: ['ЖИ жасаған көріністі архивтік дәлел ретінде көрсету', 'Қолданылған тұстарды ашық белгілеп, тарихи тұжырымдарды тексеру', 'Дереккөз тізімін алып тастау'], correct: 1, why: 'Дәл солай. ЖИ — өндіріс құралы; ол дереккөзді, тарихи түсінуді немесе қатысушының жеке жауапкершілігін алмастырмайды.' }
];

let questionIndex = 0;
let score = 0;
let answered = false;
let quizFinished = false;
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));

$$('.step-button').forEach(button => button.addEventListener('click', () => {
  const index = Number(button.dataset.step);
  const step = steps[index];
  $$('.step-button').forEach((item, i) => {
    item.classList.toggle('active', i === index);
    item.setAttribute('aria-pressed', String(i === index));
  });
  $('#step-number').textContent = `${String(index + 1).padStart(2, '0')} / 08`;
  $('#step-phase').textContent = step.phase;
  $('#step-title').textContent = step.title;
  $('#step-text').textContent = step.text;
  $('#step-output').textContent = step.output;
  $('#step-progress-label').textContent = `${index + 1} / 8 қадам`;
  $('#step-progress-bar').style.width = `${(index + 1) / 8 * 100}%`;
}));

$$('.status-tab').forEach(button => button.addEventListener('click', () => {
  const index = Number(button.dataset.status);
  const status = statuses[index];
  $$('.status-tab').forEach((item, i) => {
    item.classList.toggle('active', i === index);
    item.setAttribute('aria-selected', String(i === index));
  });
  $('#status-seal').textContent = status.seal;
  $('#status-kicker').textContent = status.kicker;
  $('#status-title').textContent = status.title;
  $('#status-text').textContent = status.text;
  $('.verify-head span:last-child').textContent = `0${index + 1} — 03`;
}));

$$('.score-row').forEach(button => button.addEventListener('click', () => {
  const index = Number(button.dataset.criterion);
  const criterion = criteria[index];
  $$('.score-row').forEach((item, i) => {
    item.classList.toggle('active', i === index);
    item.setAttribute('aria-pressed', String(i === index));
  });
  $('#criterion-value').innerHTML = `${criterion.value}<span>%</span>`;
  $('#criterion-title').textContent = criterion.title;
  $('#criterion-text').textContent = criterion.text;
}));

const understood = $('#ai-understood');
try { understood.checked = localStorage.getItem('qaztarih-ai-understood') === 'true'; } catch {}
understood.addEventListener('change', () => {
  const feedback = $('#ai-feedback');
  if (understood.checked) {
    feedback.textContent = 'Белгі сақталды: ЖИ қолданылса, оны ашық көрсетіп, тарихи деректі бөлек тексересің.';
    try { localStorage.setItem('qaztarih-ai-understood', 'true'); } catch {}
  } else {
    feedback.textContent = '';
  }
});

function renderQuestion() {
  quizFinished = false;
  const question = questions[questionIndex];
  const letters = ['A', 'B', 'C'];
  answered = false;
  $('#quiz-count').textContent = `${String(questionIndex + 1).padStart(2, '0')} / 04 СҰРАҚ`;
  $('#quiz-progress').style.width = `${questionIndex / questions.length * 100}%`;
  $('#question-text').textContent = question.q;
  $('#quiz-feedback').textContent = '';
  $('#quiz-feedback').className = 'quiz-feedback';
  $('#next-question').disabled = true;
  $('#next-question').innerHTML = 'Жауапты таңда <span>→</span>';
  $('#score-so-far').textContent = `ҰПАЙ: ${score}`;
  $('#answer-options').innerHTML = question.a.map((answer, i) => `<button class="answer-option" data-answer="${i}"><span class="answer-letter">${letters[i]}</span><span>${answer}</span></button>`).join('');
  $$('.answer-option').forEach(button => button.addEventListener('click', () => chooseAnswer(Number(button.dataset.answer))));
}

function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const question = questions[questionIndex];
  if (index === question.correct) score++;
  $$('.answer-option').forEach((button, i) => {
    button.disabled = true;
    if (i === question.correct) button.classList.add('correct');
    else if (i === index) button.classList.add('incorrect');
  });
  const correct = index === question.correct;
  const explanation = question.why.replace(/^(Дұрыс|Иә|Дәл солай)\.\s*/, '');
  $('#quiz-feedback').textContent = correct ? question.why : `Бұл жауап дұрыс емес. ${explanation}`;
  $('#quiz-feedback').classList.add(correct ? 'good' : 'bad');
  $('#score-so-far').textContent = `ҰПАЙ: ${score}`;
  $('#next-question').disabled = false;
  $('#next-question').innerHTML = questionIndex === questions.length - 1 ? 'Нәтижені көру <span>→</span>' : 'Келесі сұрақ <span>→</span>';
}

function showResults() {
  quizFinished = true;
  const percent = Math.round(score / questions.length * 100);
  const title = percent === 100 ? 'Өте жақсы!' : percent >= 50 ? 'Жақсы бастама.' : 'Зерттеуді жалғастыр.';
  $('#quiz-count').textContent = 'ҚОРЫТЫНДЫ';
  $('#quiz-progress').style.width = '100%';
  $('#question-text').textContent = `${title} Сенің нәтижең: ${score} / ${questions.length}.`;
  $('#answer-options').innerHTML = '';
  $('#quiz-feedback').textContent = percent === 100 ? 'Сен зерттеу логикасының негізгі қадамдарын дұрыс түсіндің.' : 'Негізгі ұғымдарды тағы бір шолып, сұрақтарды қайта байқап көр. Дәрістегі бөлімдерге қайта орала аласың.';
  $('#quiz-feedback').className = `quiz-feedback ${percent >= 50 ? 'good' : 'bad'}`;
  $('#score-so-far').textContent = `НӘТИЖЕ: ${percent}%`;
  $('#next-question').disabled = false;
  $('#next-question').innerHTML = 'Қайта өту <span>↻</span>';
  try { localStorage.setItem('qaztarih-quiz-best', String(Math.max(Number(localStorage.getItem('qaztarih-quiz-best') || 0), score))); } catch {}
}

$('#next-question').addEventListener('click', () => {
  if (quizFinished) {
    questionIndex = 0;
    score = 0;
    renderQuestion();
    return;
  }
  if (!answered) {
    const toast = $('#toast');
    toast.textContent = 'Алдымен бір жауапты таңда.';
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 1900);
    return;
  }
  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
    return;
  }
  showResults();
});
renderQuestion();

const themeToggle = $('.theme-toggle');
const themeIcon = $('.theme-toggle-icon');
const themeLabel = $('.theme-toggle-label');
function setTheme(theme, persist = false) {
  const isNight = theme === 'night';
  document.documentElement.dataset.theme = isNight ? 'night' : 'light';
  themeToggle.setAttribute('aria-pressed', String(isNight));
  themeToggle.setAttribute('aria-label', isNight ? 'Күндізгі архив тақырыбына ауысу' : 'Түнгі архив тақырыбына ауысу');
  themeIcon.textContent = isNight ? '☼' : '☾';
  themeLabel.textContent = isNight ? 'КҮН' : 'ТҮН';
  $('meta[name="theme-color"]').setAttribute('content', isNight ? '#171a17' : '#f2ede3');
  if (persist) {
    try { localStorage.setItem('qaztarih-theme', isNight ? 'night' : 'light'); } catch {}
  }
}
setTheme(document.documentElement.dataset.theme === 'night' ? 'night' : 'light');
themeToggle.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'night' ? 'light' : 'night', true);
});

const backgroundVideo = $('.site-background-media');
if (backgroundVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  backgroundVideo.pause();
  backgroundVideo.removeAttribute('autoplay');
  backgroundVideo.currentTime = 0;
}

const menu = $('.menu-toggle');
const navigation = $('.main-nav');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Мәзірді жабу' : 'Мәзірді ашу');
  navigation.classList.toggle('open', open);
});
$$('.main-nav a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Мәзірді ашу');
}));

const sections = ['idea', 'process', 'verification', 'assessment', 'quiz'].map(id => document.getElementById(id));
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      $$('.rail-item').forEach(item => item.classList.toggle('active', item.dataset.rail === entry.target.id));
    }
  });
}, { rootMargin: '-36% 0px -52% 0px' });
sections.forEach(section => sectionObserver.observe(section));
function updateProgress() {
  const maximum = document.documentElement.scrollHeight - innerHeight;
  const ratio = maximum > 0 ? scrollY / maximum : 0;
  $('#reading-progress-bar').style.width = `${Math.min(ratio * 100, 100)}%`;
}
addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const revealTargets = $$('.section-index, .idea-layout, .idea-image-grid, .idea-footer, .process-header, .process-layout, .process-principle, .verification-layout, .verification-bottom, .assessment-header, .score-layout, .ai-note, .quiz-layout, .finish-orbit, .finish-section > .kicker, .finish-section > h2, .finish-text, .finish-link');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
revealTargets.forEach((element, index) => {
  element.classList.add('js-reveal');
  element.style.setProperty('--reveal-delay', `${index % 3 * 75}ms`);
});
if (reduceMotion.matches || !('IntersectionObserver' in window)) {
  revealTargets.forEach(element => element.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
}
