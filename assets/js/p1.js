(() => {
 const A=App,{el,button,card,mascot}=A;
 const opts=['다 써도 된다','정해진 만큼만 쓴다','쓰면 안 된다'];
 const comic1=[
  ['w1_01_교실시험.webp','교실에서 수행평가를 보는 학생들','서울의 한 고등학교, 국어 수행평가'],
  ['w1_02_책상아래휴대폰.webp','책상 아래 휴대폰을 쥔 손','몰래 켠 생성형 AI'],
  ['w1_03_많은학생들.webp','시험을 보는 많은 학생들','249명 중 170여 명에게 AI 사용 의혹'],
  ['w1_04_재시험결정.webp','쌓인 답안지와 선생님의 손','전원 재시험','stamp'],
  ['w1_05_손으로다시.webp','연필로 답안지를 쓰는 손','다시, 손으로'],
  ['w1_06_억울한학생.webp','창밖을 보는 학생','AI를 안 쓴 친구들도 다시 봤다. 왜?']
 ];
 const comic2=[
  ['w2_01_밤에직접쓰기.webp','밤에 직접 글을 쓰는 지우','지우는 밤늦게까지 의견문을 직접 썼어요'],
  ['w2_02_제출.webp','제출 버튼을 누르는 지우','드디어 제출!'],
  ['w2_03_빨간경고.webp','노트북에 나타난 경고창','AI 작성 의심 91%','warning'],
  ['w2_04_당황한지우.webp','당황한 지우','내가 직접 썼는데…?']
 ];
 const lock=(root,id)=>{if(!A.isOpen(id)){root.append(card('선생님이 열어 줄 때까지 잠깐!','lock'));A.setBlocked(true);return true}return false};
 const first=()=>A.state.answers.firstSurvey;
 const survey=(root,key,comparison=false)=>{root.append(el('h2','공부할 때 AI, 어디까지 써도 될까?'));A.choices(root,{key,options:opts,showBars:!comparison,after:()=>{if(comparison)drawComparison()}});const result=el('div');root.append(result);const drawComparison=async()=>{result.replaceChildren();if(!comparison||!A.state.answers[key])return;result.append(el('h3','우리 반은?','choice-graph-title'));for(const [title,k] of [['처음 결과','firstSurvey'],['지금 결과',key]]){result.append(el('h3',title));const g=el('div');result.append(g);await A.bars(g,k,opts)}};drawComparison().catch(A.message)};
 window.P1=[
 {title:'AI 학습메이트',render(root){A.renderLessonCover(root,{chipText:'AI 학습메이트',title1:'AI로 만드는',title2:'나만의 AI 공부 친구',subtitle:'',message:'준비됐나요? 시작하기를 눌러요!'});if(A.state&&A.state.nickname){const box=el('p',undefined,'cover-reset');box.append(el('span','이 컴퓨터에 '+(A.state.number||'')+'번 '+A.state.nickname+' 기록이 남아 있어요. 내 기록이 아니면 '),button('처음부터 새로 시작',()=>{if(confirm('이 컴퓨터에 남은 기록을 지우고 처음부터 시작할까요?')){Object.keys(localStorage).filter(k=>k.startsWith('learningMate.')&&k!=='learningMate.classId').forEach(k=>localStorage.removeItem(k));location.reload()}},'secondary small'));(root.querySelector('.p2-cover')||root).append(box)}root.querySelector('.p2-cover').classList.add('p1-main-cover')}},
 {title:'나는 누구?',render(root){root.append(mascot('오늘 네 시간 동안 나만의 AI 학습메이트를 만들 거예요. 먼저 번호와 별명을 알려 줘요!'));const form=el('form'),n=el('input'),nick=el('input');n.type='number';n.min='1';n.max='23';n.required=true;n.value=A.state.number||'';nick.required=true;nick.maxLength=30;nick.value=A.state.nickname||'';const l1=el('label','번호 (1~23)','field'),l2=el('label','별명','field');l1.append(n);l2.append(nick);const submit=el('button','들어가기');submit.type='submit';form.append(l1,l2,A.privacyBox('실제 이름은 쓰지 않아요.','번호와 별명만 적어요.'),submit);form.onsubmit=async e=>{e.preventDefault();if(!form.reportValidity()||!nick.value.trim())return;A.state.number=Number(n.value);A.state.nickname=nick.value.trim();A.persist();A.sendHeartbeat();try{await A.answer('joined','완료');A.state.slide=2;A.render()}catch(err){A.message(err)}};root.append(form)}},
 {title:'오늘의 지도',render(root){['1교시 AI와 공부, 어디까지?','2교시 내가 쓰는 공책, 학습 플래너','3교시 나한테 말 거는 선생님, 학습메이트 설계','4교시 다듬고 자랑하는 학습메이트 박람회'].forEach(x=>root.append(card(x)));root.append(mascot("미션을 끝낼 때마다 배지가 찍혀요. 다 모으면 '학습메이트 개발자'!"))}},
 {title:'오늘 배울 내용을 미리 알아보아요',render(root){const heading=root.querySelector('h1');heading.remove();const panel=el('div',undefined,'lesson-preview'),bar=el('div',undefined,'preview-bar'),dot=el('span',undefined,'preview-dot'),label=el('h1','오늘 배울 내용을 미리 알아보아요'),controls=el('div',undefined,'preview-controls');controls.setAttribute('aria-hidden','true');['—','□','×'].forEach(x=>controls.append(el('span',x)));bar.append(dot,label,controls);const middle=el('div',undefined,'preview-middle'),bubble=el('div','공부할 때, AI를 어디까지 활용해도 될까요?','preview-bubble'),art=el('div',undefined,'preview-art'),laptop=el('img'),robot=el('img');laptop.src='assets/ppt/image14.svg';laptop.alt='';laptop.className='preview-laptop';robot.src='assets/ppt/image34.png';robot.alt='노트북 위 AI 학습메이트 마스코트';robot.className='preview-robot';art.append(laptop,robot);middle.append(bubble,art);const strip=el('div',undefined,'preview-strip');[['왜 재시험을','봤지?'],['AI의 도움은','어디까지?'],['AI 판독 기술은','믿을 만할까?'],['우리들의','AI 사용 약속'],['골든벨','OX 퀴즈']].forEach((lines,i)=>{const item=el('div',undefined,'preview-step'),text=el('div');text.append(document.createTextNode(lines[0]),el('br'),document.createTextNode(lines[1]));item.append(el('strong',String(i+1).padStart(2,'0')),text);strip.append(item)});panel.append(bar,middle,strip);root.append(panel)}},
 {title:'첫 설문',render(root){survey(root,'firstSurvey');root.append(mascot('끝날 때 한 번 더 물어볼 거예요. 생각이 바뀌는지 봐요.'));lock(root,'1-3')}},
 {title:'웹툰 ① 왜 재시험을 봤지?',render(root){A.comic(root,'1-4',comic1,'2026년 11월 실제 뉴스를 바탕으로 만든 연출 이미지예요.')}},
 {title:'내 생각 한 줄',render(root){root.append(el('h2','AI를 안 쓴 친구들까지 왜 재시험을 봤을까?'));A.wall(root,'opinion1');if(!lock(root,'1-5'))root.append(A.keyMessage('몇 명이 약속을 어기면, 모두의 점수를 믿을 수 없게 돼요.','AI 약속은 나만이 아니라 우리 모두를 지키는 거예요.'))}},
 {title:'AI의 도움은 어디까지?',render(root){
  const labels=['관련 자료 찾기','내 주장 정하기','근거 고르기','의견문 쓰기'],reasons=['안내문에 "AI로 관련 자료를 찾아도 됩니다"라고 했어요.','내 의견이 들어가야 하는 부분이에요.','어떤 근거가 좋은지 판단하는 게 이 과제의 배움이에요.','글 쓰는 과정은 직접 하라고 했어요.'];
  const task=el('div',undefined,'scope-task'),rules=el('ul');task.append(el('span','국어 과제','scope-chip'),el('strong','급식 잔반을 줄이는 방법에 대해 의견문을 써 보세요.'));['AI로 관련 자료를 찾아도 됩니다.','자신의 주장을 정하고, 근거를 골라 글을 쓰는 과정은 직접 하세요.'].forEach(x=>rules.append(el('li',x)));task.append(rules);root.append(task,el('h2','이 과제에서 AI의 도움을 받아도 되는 일을 모두 골라요.','scope-question'));
  const grid=el('div',undefined,'scope-grid'),feedback=el('p',undefined,'scope-error'),summary=el('p',undefined,'scope-summary');let selected=new Set((A.state.answers.aiScope||'').split(',').filter(Boolean)),confirmed=!!A.state.answers.aiScope,busy=false;const graphs=[];
  const confirm=button('확인하기',async()=>{if(busy)return;if(!selected.size){feedback.textContent='하나 이상 골라 주세요.';return}busy=true;confirm.disabled=true;try{await A.answer('aiScope',[...selected].sort().join(','));confirmed=true;A.setBlocked(false);draw();await refresh()}catch(e){A.message(e);confirm.disabled=false}finally{busy=false}});
  root.append(grid,confirm,feedback,summary,mascot('안내문을 꼼꼼히 읽고 골라 봐요. 다음 장에서 한 번 더 확인해요.'));A.setBlocked(!confirmed);
  function draw(){grid.replaceChildren();graphs.length=0;feedback.textContent='';confirm.hidden=confirmed;summary.textContent=confirmed?(selected.size===1&&selected.has('1')?'정확해요! AI 도움은 자료 찾기까지예요.':'안내문을 다시 보면, AI 도움은 자료 찾기까지예요.'):'';labels.forEach((label,i)=>{const n=String(i+1),chosen=selected.has(n),correct=chosen===(i===0),wrap=el('div',undefined,'scope-item'),b=button('',()=>{if(confirmed)return;chosen?selected.delete(n):selected.add(n);draw()},'scope-choice'+(chosen?' selected':'')+(confirmed?(i===0?' scope-ok':' scope-direct'):''));b.setAttribute('aria-pressed',String(chosen));if(confirmed)b.disabled=true;b.append(el('span',n,'scope-number'),el('span',label,'scope-label'),el('span',confirmed?((correct?'✓':'✗')+' '+(i===0?'AI 도움 OK':'직접 해요')):(chosen?'✓':''),'scope-mark'));wrap.append(b);if(confirmed){wrap.append(el('p',reasons[i],'scope-reason'));const g=el('div',undefined,'scope-graph');wrap.append(g);graphs.push(g)}grid.append(wrap)})}
  async function refresh(){if(!confirmed||!grid.isConnected)return;const rows=(await API.getResponses('aiScope')).filter(x=>!x.hidden);graphs.forEach((g,i)=>{const count=rows.filter(x=>String(x.value).split(',').includes(String(i+1))).length,p=rows.length?Math.round(count*100/rows.length):0,track=el('div',undefined,'bar-track'),fill=el('div',undefined,'bar-fill');fill.style.width=p+'%';track.append(fill);g.replaceChildren(el('small',`우리 반 ${p}%가 골랐어요`),track)})}
  draw();refresh().catch(A.message);API.poll(refresh,15000,{alive:()=>grid.isConnected});
 }},
 {title:'둘 다 내 의견인데, 뭐가 다를까?',render(root){root.append(el('h2','이번 과제 규칙에 맞는 요청은?'));A.choices(root,{key:'assignment',options:['A','B'],optionTexts:{A:'급식 잔반을 줄이자는 글을 쓰고 싶어. 다른 학교의 사례를 어디서 찾아볼 수 있을까?',B:'급식 잔반을 줄이자는 게 내 의견이야. 내 주장을 뒷받침할 근거 두 개를 골라 첫 문단을 써 줘.'},correct:'A',explanation:'A는 자료 찾기만 도움을 받았어요. B는 근거 고르기와 글쓰기를 AI에게 맡겼어요. 이번 과제에서는 A만 괜찮아요.',keyLine:'같은 AI라도 과제마다 써도 되는 범위가 달라요.',after:()=>{}});lock(root,'1-7')}},
 {title:'웹툰 ② 지우 이야기',render(root){A.comic(root,'1-8',comic2)}},
 {title:'지우는 어떻게 해야 할까?',render(root){root.append(el('h2','지우는 자기가 직접 썼다는 걸 어떻게 보여 줄 수 있을까?'));A.wall(root,'opinion2');if(!lock(root,'1-9')){const pic=el('img');pic.src='assets/webtoon/w2_05_헌법반전.webp';pic.alt='책과 돋보기';pic.style.cssText='max-width:100%;max-height:260px;border-radius:12px';pic.onerror=()=>pic.replaceWith(card('책과 돋보기 장면','lock'));root.append(pic,card('대한민국 헌법 전문을 AI 판독기에 넣었더니 AI 작성 확률 85%가 나왔대요. 1987년에 사람이 쓴 글인데요.','answer'),A.keyMessage('판독기 점수는 증거가 아니라 추측이에요.','그래서 메모, 초안처럼 내가 생각한 과정을 남겨 두는 게 중요해요.'))}}},
 {title:'우리 수업 AI 사용 약속',render(root){
  const rules=['내 생각부터 떠올려요.','막히면 힌트를 요청해요.','AI의 답이 맞는지 확인해요.','나와 친구의 정보를 지켜요.','AI를 쓸 때도 서로를 존중해요.'],hints=['내 생각','힌트','확인','정보','존중'];
  const completed=()=>A.state.badges.includes('AI 약속');
  if(!Array.isArray(A.state.promiseOpened))A.state.promiseOpened=completed()?[0,1,2,3,4]:[];
  if(completed())A.state.promiseOpened=[0,1,2,3,4];
  const opened=new Set(A.state.promiseOpened.filter(i=>Number.isInteger(i)&&i>=0&&i<5));
  const intro=el('p','카드를 눌러 다섯 가지 약속을 모두 열어 봐요.','promise-intro'),status=el('div',undefined,'promise-status'),list=el('div',undefined,'promise-list'),progress=el('p',undefined,'promise-progress'),help=el('span','카드를 모두 열면 누를 수 있어요','promise-help');
  const promise=button('다섯 가지 약속할게요',()=>{if(completed()||opened.size<5)return;A.badge('AI 약속');draw(true)},'promise-action');
  const actions=el('div',undefined,'promise-actions');actions.append(promise,help);root.append(intro,status,list,progress,actions);
  function draw(stamp=false){
   status.replaceChildren();if(completed()){if(stamp){const mark=el('span','약속 완료!','promise-stamp');status.append(mark);setTimeout(()=>mark.remove(),1200)}status.append(el('span','AI 약속','promise-badge'))}
   list.replaceChildren();rules.forEach((rule,i)=>{const isOpen=opened.has(i),b=button('',()=>{if(opened.has(i))return;opened.add(i);A.state.promiseOpened=[...opened];A.persist();drawCard(b,i);update()},'promise-card'+(isOpen?' is-open':''));b.setAttribute('aria-label',(i+1)+'번 '+(isOpen?rule:hints[i]+' 눌러서 열기'));b.setAttribute('aria-expanded',String(isOpen));fill(b,i,isOpen);list.append(b)});update();
  }
  function fill(b,i,isOpen){b.classList.toggle('promise-privacy',i===3&&isOpen);b.replaceChildren(el('span',String(i+1),'promise-number'));const text=el('span',undefined,'promise-card-text');if(i===3&&isOpen)text.append(el('span','🔒','promise-privacy-icon'));text.append(el('strong',isOpen?rules[i]:hints[i]));if(!isOpen)text.append(el('small','눌러서 열기'));b.append(text)}
  function drawCard(b,i){b.classList.add('is-open','just-opened');b.setAttribute('aria-label',(i+1)+'번 '+rules[i]);b.setAttribute('aria-expanded','true');fill(b,i,true)}
  function update(){progress.textContent=opened.size+' / 5 열었어요';promise.disabled=opened.size<5&&!completed();promise.textContent=completed()?'약속했어요 ✓':'다섯 가지 약속할게요';promise.classList.toggle('is-complete',completed());help.hidden=opened.size===5||completed();A.setBlocked(!completed())}
  draw();
 }},
 {title:'OX 골든벨',render(root){
  const lines=window.SLIDES[0][10].lines.slice(1,9).map(line=>{const parts=line.trim().replace(/^\d+\. /,'').split(' → ');return {question:parts[0],correct:parts[1][0],explanation:parts[1].slice(3)}});
  const box=el('div',undefined,'goldenbell'),title=root.querySelector('h1'),head=el('div',undefined,'golden-head');title.before(head);head.append(title);root.append(box);
  const score=()=>lines.reduce((sum,q,n)=>sum+(A.state.answers['ox'+(n+1)]===q.correct?1:0),0);
  if(!A.isOpen('1-11')){A.setBlocked(true);box.append(card('선생님이 시작하면 문제가 나와요','lock golden-lock'));return}
  let index=Number.isInteger(A.state.goldenbellIndex)?Math.min(8,Math.max(0,A.state.goldenbellIndex)):lines.findIndex((_,n)=>!A.state.answers['ox'+(n+1)]);if(index<0)index=8;A.state.goldenbellIndex=index;A.persist();
  function draw(){box.replaceChildren();head.querySelector('.golden-score')?.remove();head.append(el('strong','맞힌 개수 '+score(),'golden-score'));A.setBlocked(index!==8);
   const dots=el('div',undefined,'golden-dots');dots.setAttribute('aria-label','문제 진행 상황');lines.forEach((q,n)=>{const value=A.state.answers['ox'+(n+1)],dot=el('span',undefined,'golden-dot'+(value?(value===q.correct?' is-correct':' is-wrong'):'')+(index===n?' is-current':''));dot.setAttribute('aria-label',`${n+1}번 ${value?(value===q.correct?'정답':'오답'):'미응답'}${index===n?' 현재 문제':''}`);dots.append(dot)});box.append(dots);
   if(index===8){A.badge('골든벨');const result=el('div',undefined,'golden-result'),list=el('ul',undefined,'golden-results');result.append(el('h2',`8문제 중 ${score()}개 정답!`));lines.forEach((q,n)=>{const ok=A.state.answers['ox'+(n+1)]===q.correct;list.append(el('li',`${ok?'✓':'✗'} ${n+1}. ${q.question.slice(0,20)}${q.question.length>20?'…':''}`,ok?'is-correct':'is-wrong'))});result.append(list,el('div','★ 골든벨','golden-badge'));box.append(result);return}
   const q=lines[index],key='ox'+(index+1),selected=A.state.answers[key],question=el('div',undefined,'golden-question'),choices=el('div',undefined,'golden-choices');question.append(el('span',`문제 ${index+1} / 8`,'golden-chip'),el('p',q.question));box.append(question,choices);
   let busy=false;for(const option of ['O','X']){const b=button('',async()=>{if(busy)return;busy=true;for(const item of choices.children)item.disabled=true;try{await A.answer(key,option);draw()}catch(e){busy=false;for(const item of choices.children)item.disabled=false;A.message(e)}},'golden-choice '+(option==='O'?'golden-o':'golden-x')+(selected&&option===q.correct?' is-answer':''));b.disabled=!!selected;b.append(el('strong',option),el('small',option==='O'?'맞다':'아니다'));choices.append(b)}
   if(selected){box.append(el('p',selected===q.correct?'정답!':'아쉬워요','golden-feedback'));const graph=el('div',undefined,'choice-graph'),rows=el('div');graph.append(el('h3','우리 반은?','choice-graph-title'),rows);box.append(graph,card('정답: '+q.correct+' · '+q.explanation,'answer'),button(index===7?'결과 보기':'다음 문제 →',()=>{index++;A.state.goldenbellIndex=index;A.persist();draw();document.querySelector('#viewport').scrollTop=0},'golden-next'));A.bars(rows,key,['O','X']).catch(A.message)}
  }draw();
 }},
 {title:'다시 묻기',render(root){survey(root,'lastSurvey',true);root.append(mascot('다음 시간엔 제미나이로 직접 만들어 봐요. 쉬는 시간 10분!'))}}
 ];
})();

