const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const root = document.getElementById('root');

const LESSONS = [
  {id:'first-conversation',num:'01',hanzi:'你好',title:'Your First Conversation',meta:'Greetings · Introductions',xp:60,locked:false},
  {id:'numbers',num:'02',hanzi:'一二三',title:'Numbers that Stick',meta:'Numbers · Age · Prices',xp:70,locked:false},
  {id:'who-are-you',num:'03',hanzi:'你是谁',title:'Who Are You?',meta:'People · Countries',xp:80,locked:false},
  {id:'food',num:'04',hanzi:'吃饭',title:'Food & Ordering',meta:'Restaurant basics',xp:90,locked:true},
  {id:'time',num:'05',hanzi:'几点',title:'Time & Plans',meta:'Clock · Days · Plans',xp:90,locked:true},
  {id:'directions',num:'06',hanzi:'哪里',title:'Find Your Way',meta:'Places · Directions',xp:100,locked:true}
];

const EXERCISES = [
  {type:'intro',phase:'teach',label:'LESSON 1 · LEARN FIRST',prompt:'We teach first. The test comes later.',sub:'You will learn 6 useful words slowly, hear each one, see an example, practice them with help, and only then take a test for XP.'},

  {type:'learn',phase:'teach',label:'WORD 1 OF 6',prompt:'Start with the most useful greeting.',hanzi:'你好',pinyin:'nǐ hǎo',meaning:'hello',audio:'你好',breakdown:'你 (you) + 好 (good)',exampleHanzi:'你好！',examplePinyin:'Nǐ hǎo!',exampleMeaning:'Hello!'},
  {type:'learn',phase:'teach',label:'WORD 2 OF 6',prompt:'Now learn how to say “I / me”.',hanzi:'我',pinyin:'wǒ',meaning:'I / me',audio:'我',breakdown:'A very common pronoun. You will use it constantly.',exampleHanzi:'我是学生。',examplePinyin:'Wǒ shì xuéshēng.',exampleMeaning:'I am a student.'},
  {type:'learn',phase:'teach',label:'WORD 3 OF 6',prompt:'This is how you say “you”.',hanzi:'你',pinyin:'nǐ',meaning:'you',audio:'你',breakdown:'Notice the 3rd tone: nǐ.',exampleHanzi:'你好吗？',examplePinyin:'Nǐ hǎo ma?',exampleMeaning:'How are you?'},
  {type:'learn',phase:'teach',label:'WORD 4 OF 6',prompt:'Use this when saying what someone is called.',hanzi:'叫',pinyin:'jiào',meaning:'to be called',audio:'叫',breakdown:'Use 我 + 叫 + name to introduce yourself.',exampleHanzi:'我叫 Meigan。',examplePinyin:'Wǒ jiào Meigan.',exampleMeaning:'My name is Meigan.'},
  {type:'learn',phase:'teach',label:'WORD 5 OF 6',prompt:'This word means “what”.',hanzi:'什么',pinyin:'shénme',meaning:'what',audio:'什么',breakdown:'You will often hear it inside questions.',exampleHanzi:'你叫什么？',examplePinyin:'Nǐ jiào shénme?',exampleMeaning:'What are you called?'},
  {type:'learn',phase:'teach',label:'WORD 6 OF 6',prompt:'Last new word: “name”.',hanzi:'名字',pinyin:'míngzi',meaning:'name',audio:'名字',breakdown:'什么 + 名字 = what name?',exampleHanzi:'你叫什么名字？',examplePinyin:'Nǐ jiào shénme míngzi?',exampleMeaning:'What is your name?'},

  {type:'recap',phase:'teach',label:'WORDS LEARNED',prompt:'You have now seen every word in this lesson.'},

  {type:'choice',phase:'practice',label:'GUIDED PRACTICE 1 OF 3',prompt:'Which word means “I / me”?',choices:['我 — wǒ','你 — nǐ','名字 — míngzi','什么 — shénme'],answer:'我 — wǒ',hint:'我 (wǒ) means “I / me”.'},
  {type:'choice',phase:'practice',label:'GUIDED PRACTICE 2 OF 3',prompt:'What does 名字 (míngzi) mean?',choices:['hello','name','you','what'],answer:'name',hint:'名字 (míngzi) means “name”.'},
  {type:'build',phase:'practice',label:'GUIDED PRACTICE 3 OF 3',prompt:'Build: “My name is Meigan.”',tokens:['Meigan','我','叫','。'],answer:['我','叫','Meigan','。'],hint:'The pattern is 我 + 叫 + name.'},

  {type:'testintro',phase:'test',label:'XP TEST',prompt:'Ready to earn your points?',sub:'You have already learned and practiced every word. This test checks what stayed in your memory. 5 questions · 10 XP each + 10 XP completion bonus.'},
  {type:'choice',phase:'test',label:'TEST 1 OF 5 · +10 XP',prompt:'Listen. What does this mean?',audio:'你好',choices:['Goodbye','Hello','Thank you','Excuse me'],answer:'Hello',hint:'你好 (nǐ hǎo) means “hello”.'},
  {type:'choice',phase:'test',label:'TEST 2 OF 5 · +10 XP',prompt:'Which one means “you”?',choices:['我 — wǒ','你 — nǐ','叫 — jiào','名字 — míngzi'],answer:'你 — nǐ',hint:'你 (nǐ) means “you”.'},
  {type:'choice',phase:'test',label:'TEST 3 OF 5 · +10 XP',prompt:'What does 什么 (shénme) mean?',choices:['name','what','hello','I / me'],answer:'what',hint:'什么 (shénme) means “what”.'},
  {type:'build',phase:'test',label:'TEST 4 OF 5 · +10 XP',prompt:'Build: “My name is Meigan.”',tokens:['叫','。','我','Meigan'],answer:['我','叫','Meigan','。'],hint:'我叫 Meigan。'},
  {type:'choice',phase:'test',label:'TEST 5 OF 5 · +10 XP',prompt:'你好！你叫什么名字？',sub:'Nǐ hǎo! Nǐ jiào shénme míngzi?',choices:['我叫 Meigan。','我很好。','谢谢。','再见。'],answer:'我叫 Meigan。',hint:'Answer with 我叫 + your name.'},

  {type:'complete',phase:'complete',label:'LESSON COMPLETE',prompt:'You learned first. Then you proved it.'}
];

const WORDS = [
  {hanzi:'你好',pinyin:'nǐ hǎo',meaning:'hello',strength:82},
  {hanzi:'我',pinyin:'wǒ',meaning:'I / me',strength:68},
  {hanzi:'你',pinyin:'nǐ',meaning:'you',strength:63},
  {hanzi:'叫',pinyin:'jiào',meaning:'to be called',strength:55},
  {hanzi:'什么',pinyin:'shénme',meaning:'what',strength:42},
  {hanzi:'名字',pinyin:'míngzi',meaning:'name',strength:37}
];

const DEFAULT_PROGRESS = {
  xp:0, streak:1, longestStreak:1, level:1, lessonsCompleted:[], wordsLearned:0,
  reviewCount:6, dailyXp:0, dailyGoal:50, listeningAccuracy:0, toneAccuracy:0,
  studyMinutes:0, lastStudy:new Date().toISOString(), name:'Learner'
};

const state = {
  view:'landing', authMode:'signup', page:'learn', user:null,
  progress:{...DEFAULT_PROGRESS}, lessonIndex:0, answer:null, checked:false, buildTokens:[], testCorrect:0, testAnswered:0
};

let supabaseClient = null;
function initSupabase(){
  const c = window.LONG_CONFIG || {};
  if(c.SUPABASE_URL && c.SUPABASE_ANON_KEY && window.supabase){
    supabaseClient = window.supabase.createClient(c.SUPABASE_URL,c.SUPABASE_ANON_KEY);
  }
}

function localKey(){ return `long_progress_${state.user?.id || 'guest'}`; }
function saveLocal(){ localStorage.setItem(localKey(),JSON.stringify(state.progress)); }
function loadLocal(){
  try{ const s=JSON.parse(localStorage.getItem(localKey())); if(s) state.progress={...DEFAULT_PROGRESS,...s}; }catch{}
}
async function syncProgress(){
  saveLocal();
  if(!supabaseClient || !state.user || state.user.id==='guest') return;
  await supabaseClient.from('user_progress').upsert({
    user_id:state.user.id, progress:state.progress, updated_at:new Date().toISOString()
  });
}
async function loadCloud(){
  loadLocal();
  if(!supabaseClient || !state.user || state.user.id==='guest') return;
  const {data}=await supabaseClient.from('user_progress').select('progress').eq('user_id',state.user.id).maybeSingle();
  if(data?.progress) state.progress={...DEFAULT_PROGRESS,...data.progress};
}

function renderTemplate(id){ root.innerHTML=''; root.appendChild(document.getElementById(id).content.cloneNode(true)); }
function showToast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>t.classList.remove('show'),2200); }
function confetti(){ const layer=$('#confetti'); for(let i=0;i<45;i++){const p=document.createElement('i');p.className='confetti-piece';p.style.left=Math.random()*100+'vw';p.style.animationDelay=Math.random()*.45+'s';p.style.transform=`rotate(${Math.random()*180}deg)`; if(i%3===1)p.style.background='var(--gold)';if(i%3===2)p.style.background='var(--red)';layer.appendChild(p);setTimeout(()=>p.remove(),2200);} }
function speak(text,rate=.85){ if(!('speechSynthesis' in window)) return showToast('Speech is not supported in this browser.'); speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';u.rate=rate; speechSynthesis.speak(u); }

function renderLanding(){ state.view='landing'; renderTemplate('landing-template'); }
function renderAuth(){
  state.view='auth'; renderTemplate('auth-template');
  const signup=state.authMode==='signup';
  $('#auth-title').textContent=signup?'Create your account':'Welcome back';
  $('#auth-subtitle').textContent=signup?'Your progress, streaks and reviews follow you everywhere.':'Continue exactly where you left off.';
  $('#name-field').style.display=signup?'block':'none';
  $('.auth-submit').textContent=signup?'Create account':'Log in';
  $('.auth-switch').innerHTML=signup?'Already learning with us? <button data-action="switch-auth">Log in</button>':'New to Lóng? <button data-action="switch-auth">Create account</button>';
}

function renderApp(){
  state.view='app'; renderTemplate('app-template'); updateChrome(); renderPage();
}
function updateChrome(){
  const p=state.progress;
  ['#side-streak','#mobile-streak'].forEach(s=>{const el=$(s);if(el)el.textContent=p.streak});
  const mx=$('#mobile-xp'); if(mx)mx.textContent=p.xp;
  const rb=$('#review-badge'); if(rb)rb.textContent=p.reviewCount;
  $$('.side-nav button,.bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===state.page));
}
function renderPage(){
  const content=$('#page-content'); if(!content)return;
  if(state.page==='learn') content.innerHTML=learnPage();
  if(state.page==='practice') content.innerHTML=practicePage();
  if(state.page==='speak') content.innerHTML=speakPage();
  if(state.page==='review') content.innerHTML=reviewPage();
  if(state.page==='profile') content.innerHTML=profilePage();
  updateChrome();
}
function learnPage(){
  const p=state.progress, completed=p.lessonsCompleted.length;
  return `<section class="page">
    <header class="page-head"><div><span class="eyebrow">MANDARIN PATH · LEVEL ${p.level}</span><h1>你好, ${escapeHtml(p.name)}.</h1><p>One strong session today. That’s all you need.</p></div><div class="head-stats"><span class="stat-pill">🔥 <b>${p.streak}</b> days</span><span class="stat-pill">✦ <b>${p.xp}</b> XP</span><span class="stat-pill">字 <b>${p.wordsLearned}</b> words</span></div></header>
    <article class="continue-card"><div><small>CONTINUE LEARNING</small><h2>${completed===0?'Your First Conversation':'Keep building your Mandarin'}</h2><p>${completed===0?'Learn 6 words slowly → guided practice → XP test':'Your next lesson is ready when you are.'}</p></div><button class="btn btn-primary" data-action="start-lesson">${completed===0?'Start lesson':'Continue'} →</button></article>
    <div class="dashboard-grid">
      <section class="panel"><div class="panel-title"><h3>Survival Mandarin</h3><span>${Math.min(100,Math.round(completed/LESSONS.length*100))}% complete</span></div><div class="path-list">${LESSONS.map((l,i)=>lessonRow(l,i,p)).join('')}</div></section>
      <aside><section class="panel"><div class="panel-title"><h3>Your progress</h3><span>THIS WEEK</span></div><div class="metric-grid"><div class="metric"><b>${p.wordsLearned}</b><span>words learned</span></div><div class="metric"><b>${p.studyMinutes}</b><span>minutes studied</span></div><div class="metric"><b>${p.listeningAccuracy||'—'}${p.listeningAccuracy?'%':''}</b><span>listening</span></div><div class="metric"><b>${p.toneAccuracy||'—'}${p.toneAccuracy?'%':''}</b><span>tone accuracy</span></div></div><div class="daily-goal"><div class="goal-row"><span>Daily goal</span><b>${p.dailyXp}/${p.dailyGoal} XP</b></div><div class="mini-track"><div style="width:${Math.min(100,p.dailyXp/p.dailyGoal*100)}%"></div></div></div></section>
      <h3 class="section-title">Today</h3><button class="quick-card accent" style="width:100%" data-action="nav" data-page="review"><span class="qicon">↻</span><b>${p.reviewCount} words ready</b><small>Smart review · about 3 min</small></button></aside>
    </div>
    <h3 class="section-title">Train a skill</h3><div class="quick-grid"><button class="quick-card" data-action="nav" data-page="speak"><span class="qicon">🎙</span><b>Speak</b><small>Pronunciation & response</small></button><button class="quick-card" data-action="tone-drill"><span class="qicon">〽</span><b>Tone Lab</b><small>Hear the difference</small></button><button class="quick-card" data-action="nav" data-page="practice"><span class="qicon">字</span><b>Hanzi</b><small>Read without pinyin</small></button></div>
  </section>`;
}
function lessonRow(l,i,p){ const done=p.lessonsCompleted.includes(l.id); const locked=l.locked && !done && p.lessonsCompleted.length<Math.max(1,i-1); return `<div class="path-lesson ${locked?'locked':'clickable'}" ${locked?'':`data-action="start-specific" data-id="${l.id}"`}><div class="path-num">${l.hanzi}</div><div class="path-info"><b>${l.title}</b><span>${l.meta} · +${l.xp} XP</span></div><div class="path-check">${done?'✓':locked?'🔒':'→'}</div></div>`; }
function practicePage(){return `<section class="page"><header class="page-head"><div><span class="eyebrow">FOCUSED TRAINING</span><h1>Practice what matters.</h1><p>Short drills built around your weak spots.</p></div></header><div class="practice-grid"><article class="practice-card"><span class="practice-icon">〽</span><h3>Tone Lab</h3><p>Train your ear on the four Mandarin tones with fast contrast drills.</p><button class="btn btn-primary" data-action="tone-drill">Start tone drill</button></article><article class="practice-card"><span class="practice-icon">听</span><h3>Listening Sprint</h3><p>Hear Mandarin first. No English until after you answer.</p><button class="btn btn-ghost" data-action="listening-drill">Start listening</button></article><article class="practice-card"><span class="practice-icon">字</span><h3>Hanzi Recall</h3><p>Recognize characters with pinyin hidden to break romanization dependence.</p><button class="btn btn-ghost" data-action="hanzi-drill">Start Hanzi</button></article><article class="practice-card"><span class="practice-icon">↻</span><h3>Smart Review</h3><p>${state.progress.reviewCount} items are ready based on your current memory strength.</p><button class="btn btn-ghost" data-action="nav" data-page="review">Review now</button></article></div></section>`}
function speakPage(){return `<section class="page"><header class="page-head"><div><span class="eyebrow">SPEAK MODE</span><h1>Say it out loud.</h1><p>Practice real responses, not just taps.</p></div></header><div class="speak-stage"><span class="eyebrow">YOUR TURN</span><div class="big-hanzi">你好！我叫 ${escapeHtml(state.progress.name)}。</div><div class="pinyin">Nǐ hǎo! Wǒ jiào ${escapeHtml(state.progress.name)}.</div><div class="meaning">Hello! My name is ${escapeHtml(state.progress.name)}.</div><button class="audio-button" data-action="speak-text" data-text="你好！我叫${escapeAttr(state.progress.name)}。">🔊</button><p>Listen once, then repeat the sentence.</p><button class="mic-button" data-action="recognize">🎙</button><div id="recognition" class="recognition">Tap the microphone and speak.</div></div></section>`}
function reviewPage(){return `<section class="page"><header class="page-head"><div><span class="eyebrow">SMART REVIEW</span><h1>Keep it in memory.</h1><p>Weak words return sooner. Strong words wait longer.</p></div><button class="btn btn-primary" data-action="review-all">Review ${state.progress.reviewCount}</button></header><section class="panel"><div class="panel-title"><h3>Due now</h3><span>MEMORY STRENGTH</span></div>${WORDS.map(w=>`<div class="review-item"><div class="review-hanzi">${w.hanzi}</div><div class="review-info"><b>${w.pinyin} · ${w.meaning}</b><span>${w.strength<50?'Needs attention':'Building memory'}</span></div><div class="review-strength"><div style="width:${w.strength}%"></div></div></div>`).join('')}</section></section>`}
function profilePage(){const p=state.progress;const initials=p.name.split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase();return `<section class="page"><header class="page-head"><div><span class="eyebrow">YOUR PROFILE</span><h1>Your Mandarin, in numbers.</h1><p>Progress should show skill, not just time spent.</p></div></header><div class="profile-hero"><div class="avatar">${escapeHtml(initials||'L')}</div><div><h2>${escapeHtml(p.name)}</h2><p>Mandarin Level ${p.level} · ${p.xp} total XP</p></div></div><h3 class="section-title">Achievements</h3><div class="achievement-grid"><div class="achievement ${p.lessonsCompleted.length?'':'locked'}"><div class="achievement-icon">初</div><div><b>First Words</b><small>Complete your first lesson</small></div></div><div class="achievement ${p.streak>=3?'':'locked'}"><div class="achievement-icon">🔥</div><div><b>On Fire</b><small>Reach a 3-day streak</small></div></div><div class="achievement ${p.wordsLearned>=25?'':'locked'}"><div class="achievement-icon">字</div><div><b>25 Characters</b><small>Learn 25 Mandarin words</small></div></div><div class="achievement ${p.xp>=500?'':'locked'}"><div class="achievement-icon">龍</div><div><b>Dragon Mind</b><small>Earn 500 total XP</small></div></div></div><h3 class="section-title">Stats</h3><section class="panel"><div class="metric-grid"><div class="metric"><b>${p.xp}</b><span>Total XP</span></div><div class="metric"><b>${p.longestStreak}</b><span>Longest streak</span></div><div class="metric"><b>${p.lessonsCompleted.length}</b><span>Lessons complete</span></div><div class="metric"><b>${p.wordsLearned}</b><span>Words learned</span></div></div></section></section>`}

function startLesson(){
  state.lessonIndex=0; state.answer=null; state.checked=false; state.buildTokens=[]; state.testCorrect=0; state.testAnswered=0; renderExercise();
}
function phaseMeta(ex){
  if(ex.phase==='teach') return {name:'LEARN', cls:'teach', note:'No points yet · learn at your own pace'};
  if(ex.phase==='practice') return {name:'PRACTICE', cls:'practice', note:'Guided practice · mistakes are free'};
  if(ex.phase==='test') return {name:'TEST', cls:'test', note:`${state.testCorrect * 10} XP earned in test`};
  return {name:'COMPLETE', cls:'complete', note:''};
}
function renderExercise(){
  state.view='lesson'; const ex=EXERCISES[state.lessonIndex]; const pct=Math.round(state.lessonIndex/(EXERCISES.length-1)*100); const phase=phaseMeta(ex);
  const passive=['intro','recap','testintro'].includes(ex.type);
  let button='';
  if(ex.type==='complete') button='<button class="btn btn-primary lesson-next" data-action="finish-lesson">Back to path</button>';
  else if(passive) button='<button class="btn btn-primary lesson-next" data-action="next-passive">Continue</button>';
  else if(ex.type==='learn') button='<button class="btn btn-primary lesson-next" data-action="next-learn">Got it →</button>';
  else button=`<button class="btn btn-primary lesson-next" data-action="check-answer">${state.checked?'Continue':'Check'}</button>`;
  root.innerHTML=`<section class="lesson-shell"><header class="lesson-top"><button class="lesson-close" data-action="exit-lesson">×</button><div class="lesson-progress"><div style="width:${pct}%"></div></div><div class="phase-chip ${phase.cls}">${phase.name}</div></header><div class="lesson-stage"><div class="exercise">${exerciseHtml(ex)}</div></div><footer class="lesson-bottom"><div class="lesson-bottom-inner"><div id="feedback" class="feedback">${phase.note}</div>${button}</div></footer></section>`;
}
function exerciseHtml(ex){
  if(ex.type==='intro') return `<div class="exercise-label">${ex.label}</div><h1>${ex.prompt}</h1><p class="lesson-explain">${ex.sub}</p><div class="flow-strip"><div class="flow-step active"><span>1</span><b>Learn</b><small>See & hear every word</small></div><div class="flow-arrow">→</div><div class="flow-step"><span>2</span><b>Practice</b><small>Get help, no penalty</small></div><div class="flow-arrow">→</div><div class="flow-step"><span>3</span><b>Test</b><small>Earn your XP</small></div></div>`;
  if(ex.type==='learn') return `<div class="exercise-label">${ex.label}</div><h1>${ex.prompt}</h1><div class="audio-card teaching-card"><div class="big-hanzi">${ex.hanzi}</div><div class="pinyin">${ex.pinyin}</div><div class="meaning word-meaning">${ex.meaning}</div><button class="audio-button" data-action="speak-text" data-text="${ex.audio}">🔊</button><div class="word-note">${ex.breakdown}</div></div><div class="example-card"><span>EXAMPLE</span><button class="example-audio" data-action="speak-text" data-text="${ex.exampleHanzi}">🔊</button><strong>${ex.exampleHanzi}</strong><b>${ex.examplePinyin}</b><small>${ex.exampleMeaning}</small></div><p class="tap-tip">Play the sound a few times and say it out loud. There is no test yet.</p>`;
  if(ex.type==='recap') return `<div class="exercise-label">${ex.label}</div><h1>${ex.prompt}</h1><p class="lesson-explain">Before practice, look over them once more. Tap any word to hear it.</p><div class="word-recap">${WORDS.map(w=>`<button data-action="speak-text" data-text="${w.hanzi}"><strong>${w.hanzi}</strong><span>${w.pinyin}</span><small>${w.meaning}</small><i>🔊</i></button>`).join('')}</div>`;
  if(ex.type==='testintro') return `<div class="exercise-label">${ex.label}</div><h1>${ex.prompt}</h1><p class="lesson-explain">${ex.sub}</p><div class="test-ready-card"><span>🏆</span><div><b>Up to 60 XP</b><small>You can make mistakes. We will show the correct answer so you keep learning.</small></div></div>`;
  if(ex.type==='choice') return `<div class="exercise-label">${ex.label}</div><h1>${ex.prompt}</h1>${ex.sub?`<p class="pinyin" style="margin-top:-18px;margin-bottom:22px">${ex.sub}</p>`:''}${ex.audio?`<div style="text-align:center;margin-bottom:25px"><button class="audio-button" data-action="speak-text" data-text="${ex.audio}">🔊</button></div>`:''}<div class="answer-grid">${ex.choices.map(c=>`<button class="answer-btn" data-action="select-answer" data-value="${escapeAttr(c)}">${c}</button>`).join('')}</div>`;
  if(ex.type==='tone') return `<div class="exercise-label">${ex.label}</div><h1>${ex.prompt}</h1><div class="tone-row">${ex.choices.map(c=>`<button class="tone-btn" data-action="tone-answer" data-value="${c.t}" data-speak="${c.t}"><strong>${c.t}</strong><small>${c.p}</small></button>`).join('')}</div>`;
  if(ex.type==='build') return `<div class="exercise-label">${ex.label}</div><h1>${ex.prompt}</h1><div class="sentence-zone" id="sentence-zone">${state.buildTokens.map(t=>`<button class="token" data-action="remove-token" data-value="${escapeAttr(t)}">${t}</button>`).join('')}</div><div class="token-bank">${ex.tokens.filter((t,i)=>!state.buildTokens.includes(t)||ex.tokens.indexOf(t)!==i).map(t=>`<button class="token" data-action="add-token" data-value="${escapeAttr(t)}">${t}</button>`).join('')}</div>`;
  if(ex.type==='type') return `<div class="exercise-label">${ex.label}</div><h1>${ex.prompt}</h1><input class="input-answer" id="type-answer" autocomplete="off" placeholder="Type here…"><p class="meaning">Tone marks are optional for this beginner exercise.</p>`;
  if(ex.type==='complete') { const testXp=state.testCorrect*10; const total=testXp+10; return `<div style="text-align:center"><div class="exercise-label">${ex.label}</div><div style="font-size:58px;margin:25px">龍</div><h1>${ex.prompt}</h1><p class="meaning" style="font-size:16px;line-height:1.6">You were taught <b>你好</b>, <b>我</b>, <b>你</b>, <b>叫</b>, <b>什么</b> and <b>名字</b> before the test.</p><div class="score-ring"><strong>${state.testCorrect}/5</strong><span>test correct</span></div><div class="metric-grid" style="margin-top:22px"><div class="metric"><b>+${total}</b><span>XP earned</span></div><div class="metric"><b>6</b><span>words learned</span></div></div></div>`; }
  return '';
}
function goNextExercise(){ state.lessonIndex++; state.answer=null; state.checked=false; state.buildTokens=[]; renderExercise(); }
function checkAnswer(){
  const ex=EXERCISES[state.lessonIndex]; const fb=$('#feedback');
  if(state.checked){ goNextExercise(); return; }
  let correct=false;
  if(ex.type==='choice'||ex.type==='tone') correct=state.answer===ex.answer;
  if(ex.type==='build') correct=JSON.stringify(state.buildTokens)===JSON.stringify(ex.answer);
  if(ex.type==='type'){ const val=($('#type-answer')?.value||'').trim().toLowerCase(); correct=val===ex.answer || (ex.alt||[]).map(x=>x.toLowerCase()).includes(val); }
  if(!state.answer && ['choice','tone'].includes(ex.type)) return showToast('Choose an answer first.');
  if(ex.type==='build' && !state.buildTokens.length) return showToast('Build the sentence first.');
  state.checked=true;
  if(ex.phase==='test'){ state.testAnswered++; if(correct) state.testCorrect++; }
  if(correct){
    fb.textContent=ex.phase==='test'?'Correct · +10 XP':'Correct — you remembered it.'; fb.className='feedback good';
  }else{
    fb.textContent=ex.phase==='test'?`Not quite · ${ex.hint||'Review the answer above.'}`:`That’s okay — ${ex.hint||'Here is the correct answer.'}`; fb.className='feedback bad';
  }
  $('.lesson-next').textContent='Continue';
  if(ex.type==='choice'){ $$('.answer-btn').forEach(b=>{if(b.dataset.value===ex.answer)b.classList.add('correct');else if(b.dataset.value===state.answer)b.classList.add('wrong')}); }
  if(ex.type==='tone'){ $$('.tone-btn').forEach(b=>{if(b.dataset.value===ex.answer)b.style.borderColor='var(--jade)';else if(b.dataset.value===state.answer)b.style.borderColor='var(--red)'}); }
}
async function finishLesson(){
  if(!state.progress.lessonsCompleted.includes('first-conversation')) state.progress.lessonsCompleted.push('first-conversation');
  const earned=state.testCorrect*10+10;
  state.progress.xp+=earned; state.progress.dailyXp+=earned; state.progress.wordsLearned=Math.max(state.progress.wordsLearned,6); state.progress.reviewCount=6; state.progress.studyMinutes+=7; state.progress.listeningAccuracy=Math.round((state.testCorrect/5)*100); state.progress.level=Math.max(1,Math.floor(state.progress.xp/250)+1); state.progress.longestStreak=Math.max(state.progress.longestStreak,state.progress.streak); await syncProgress(); confetti(); showToast(`Lesson complete · +${earned} XP`); state.page='learn'; renderApp();
}
function renderMiniDrill(kind){
  const title=kind==='tone'?'Tone Lab':kind==='listen'?'Listening Sprint':'Hanzi Recall';
  const body=kind==='tone'?`<span class="eyebrow">FAST CONTRAST</span><h1>Can you hear the difference?</h1><div class="audio-card"><div class="big-hanzi">妈 · 麻 · 马 · 骂</div><div class="pinyin">mā · má · mǎ · mà</div><button class="audio-button" data-action="speak-text" data-text="妈 麻 马 骂">🔊</button></div><p class="meaning">Tone 1 stays high. Tone 2 rises. Tone 3 dips. Tone 4 falls sharply.</p>`:kind==='listen'?`<span class="eyebrow">NO SUBTITLES FIRST</span><h1>Listen before you look.</h1><div class="audio-card"><button class="audio-button" data-action="speak-text" data-text="你叫什么名字">🔊</button><p class="meaning">Play it twice. Try to catch the words before revealing the meaning.</p></div><button class="btn btn-ghost full" data-action="reveal-listen">Reveal meaning</button><div id="listen-reveal" class="meaning" style="text-align:center;margin-top:18px"></div>`:`<span class="eyebrow">PINYIN OFF</span><h1>Recognize the character itself.</h1><div class="audio-card"><div class="big-hanzi">名字</div><div class="meaning">What does this mean?</div></div><div class="answer-grid"><button class="answer-btn" data-action="drill-answer" data-correct="1">name</button><button class="answer-btn" data-action="drill-answer">country</button><button class="answer-btn" data-action="drill-answer">friend</button><button class="answer-btn" data-action="drill-answer">food</button></div>`;
  root.innerHTML=`<section class="lesson-shell"><header class="lesson-top"><button class="lesson-close" data-action="exit-drill">×</button><div style="font-weight:800">${title}</div></header><div class="lesson-stage"><div class="exercise">${body}</div></div></section>`;state.view='drill';
}
function recognizeSpeech(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition; const out=$('#recognition');
  if(!SR){out.textContent='Speech recognition is not available here. Chrome desktop/Android usually supports it.';return;}
  const r=new SR();r.lang='zh-CN';r.interimResults=false;out.textContent='Listening…';r.onresult=e=>{const text=e.results[0][0].transcript;out.textContent=`I heard: “${text}”`;state.progress.dailyXp+=5;syncProgress();};r.onerror=()=>out.textContent='I couldn’t catch that. Try again slowly.';r.start();
}

async function handleAuthSubmit(e){
  e.preventDefault(); const email=$('#auth-email').value.trim(), password=$('#auth-password').value, name=($('#auth-name')?.value||'').trim()||email.split('@')[0];
  if(supabaseClient){
    if(state.authMode==='signup'){
      const {data,error}=await supabaseClient.auth.signUp({email,password,options:{data:{name}}}); if(error)return showToast(error.message); state.user=data.user||{id:email,email}; state.progress={...DEFAULT_PROGRESS,name};
    }else{
      const {data,error}=await supabaseClient.auth.signInWithPassword({email,password}); if(error)return showToast(error.message); state.user=data.user; state.progress={...DEFAULT_PROGRESS,name:data.user.user_metadata?.name||email.split('@')[0]}; await loadCloud();
    }
  }else{
    state.user={id:btoa(email).replace(/=/g,''),email}; state.progress={...DEFAULT_PROGRESS,name}; loadLocal(); state.progress.name=state.progress.name==='Learner'?name:state.progress.name;
    localStorage.setItem('long_local_user',JSON.stringify(state.user));
  }
  await syncProgress(); renderApp(); showToast(state.authMode==='signup'?'Your journey starts now.':'Welcome back.');
}

function escapeHtml(s=''){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
function escapeAttr(s=''){return escapeHtml(s);}

document.addEventListener('submit',e=>{if(e.target.id==='auth-form')handleAuthSubmit(e)});
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-action]'); if(!el)return; const a=el.dataset.action;
  if(a==='go-home')renderLanding();
  if(a==='open-auth'){state.authMode=el.dataset.mode||'signup';renderAuth();}
  if(a==='switch-auth'){state.authMode=state.authMode==='signup'?'login':'signup';renderAuth();}
  if(a==='guest-login'){state.user={id:'guest',email:null};state.progress={...DEFAULT_PROGRESS,name:'Learner'};loadLocal();renderApp();showToast('Guest mode · progress saved on this device');}
  if(a==='logout'){if(supabaseClient)await supabaseClient.auth.signOut();localStorage.removeItem('long_local_user');state.user=null;state.progress={...DEFAULT_PROGRESS};renderLanding();}
  if(a==='nav'){state.page=el.dataset.page;renderPage();}
  if(a==='start-lesson'||a==='demo-lesson'||a==='start-specific')startLesson();
  if(a==='exit-lesson'){state.page='learn';renderApp();}
  if(a==='speak-text')speak(el.dataset.text||'你好');
  if(a==='next-passive')goNextExercise();
  if(a==='next-learn')goNextExercise();
  if(a==='select-answer'){state.answer=el.dataset.value;$$('.answer-btn').forEach(b=>b.classList.remove('selected'));el.classList.add('selected');}
  if(a==='tone-answer'){state.answer=el.dataset.value;speak(el.dataset.speak);$$('.tone-btn').forEach(b=>b.style.background='rgba(255,255,255,.02)');el.style.background='rgba(126,227,173,.08)';}
  if(a==='add-token'){state.buildTokens.push(el.dataset.value);renderExercise();}
  if(a==='remove-token'){const i=state.buildTokens.indexOf(el.dataset.value);if(i>=0)state.buildTokens.splice(i,1);renderExercise();}
  if(a==='check-answer')checkAnswer();
  if(a==='finish-lesson')finishLesson();
  if(a==='tone-drill')renderMiniDrill('tone');
  if(a==='listening-drill')renderMiniDrill('listen');
  if(a==='hanzi-drill')renderMiniDrill('hanzi');
  if(a==='exit-drill'){renderApp();}
  if(a==='reveal-listen'){$('#listen-reveal').innerHTML='<b>你叫什么名字？</b><br>Nǐ jiào shénme míngzi?<br>What is your name?';}
  if(a==='drill-answer'){showToast(el.dataset.correct?'Correct — 名字 means “name”.':'Not this one — try again.');if(el.dataset.correct)el.classList.add('correct');else el.classList.add('wrong');}
  if(a==='recognize')recognizeSpeech();
  if(a==='review-all'){state.progress.reviewCount=Math.max(0,state.progress.reviewCount-3);state.progress.dailyXp+=15;state.progress.xp+=15;syncProgress();renderPage();showToast('+15 XP · 3 reviews strengthened');}
});

window.addEventListener('DOMContentLoaded',async()=>{
  initSupabase();
  if(supabaseClient){
    const {data}=await supabaseClient.auth.getSession();
    if(data.session?.user){state.user=data.session.user;state.progress={...DEFAULT_PROGRESS,name:data.session.user.user_metadata?.name||'Learner'};await loadCloud();return renderApp();}
  } else {
    try{const u=JSON.parse(localStorage.getItem('long_local_user'));if(u){state.user=u;loadLocal();return renderApp();}}catch{}
  }
  renderLanding();
});
