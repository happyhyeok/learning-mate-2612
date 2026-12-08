/* Shared data contract: read actions use GET, mutations use a text/plain POST. */
window.API = (() => {
  const practice = typeof API_URL === 'undefined' || !API_URL.trim();
  const key = 'learningMate.backend.v1';
  const empty = () => ({responses:[],works:[],comments:[],votes:[],state:{locks:{},settings:{},awards:{}}});
  const read = () => { try { return JSON.parse(localStorage.getItem(key)) || empty(); } catch { return empty(); } };
  const save = db => localStorage.setItem(key, JSON.stringify(db));
  const clean = (s,n=200) => String(s ?? '').trim().slice(0,n);
  async function call(action, data = {}, write = false) {
    if (!practice) {
      const res = write ? await fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,...data})}) : await fetch(API_URL+'?'+new URLSearchParams({action,...Object.fromEntries(Object.entries(data).map(([k,v])=>[k,String(v)]))}));
      if (!res.ok) throw new Error('서버 연결을 확인해 주세요.');
      const result=await res.json(); if(result.error) throw new Error(result.error); return result;
    }
    const db=read(), number=String(data.number ?? ''), id=clean(data.id,100), now=Date.now();
    const upsert=(arr,match,item)=>{const i=arr.findIndex(match); if(i<0)arr.push(item);else arr[i]=item;};
    const admin=['authenticate','adminData','setLock','setSetting','setAward','hide','reset'];
    if(admin.includes(action)&&data.password!=='1234')throw Error('비밀번호가 올바르지 않습니다.');
    let result;
    switch(action) {
      case 'getResponses': result=db.responses.filter(x=>!data.key||x.key===data.key); break;
      case 'saveResponse': {const v=clean(data.value,200); if(!number||!data.key||!v)throw Error('내용을 입력해 주세요.'); upsert(db.responses,x=>x.number===number&&x.key===data.key,{number,nickname:clean(data.nickname,30),key:clean(data.key,80),value:v,time:now,hidden:false}); result={ok:true}; break;}
      case 'getWorks': result=db.works.filter(x=>!x.hidden); break;
      case 'saveWork': {if(!/^https:\/\/(sites\.google\.com\/|padlet\.com\/|gemini\.google\.com\/share\/|g\.co\/gemini\/share\/)\S+$/.test(data.link||''))throw Error('게시한 사이트 주소(https://sites.google.com/...)를 붙여 주세요'); if(!number||!data.title||!['planner','mate'].includes(data.kind)||!Array.isArray(data.checks)||data.checks.length!==3||!data.checks.every(Boolean)||(data.kind==='mate'&&(!data.mate||!data.subject||!data.improvement)))throw Error('필수 항목과 완성 기준을 확인해 주세요.'); const work={...data,id:number+'-'+data.kind,number,nickname:clean(data.nickname,30),title:clean(data.title,100),link:clean(data.link,300),mate:clean(data.mate,100),subject:clean(data.subject,100),improvement:clean(data.improvement),hidden:false,time:now}; upsert(db.works,x=>x.number===number&&x.kind===data.kind,work);result=work;break;}
      case 'getComments': result=db.comments.filter(x=>!x.hidden&&(!data.workId||x.workId===data.workId));break;
      case 'addComment': if(!number||!clean(data.value))throw Error('내용을 입력해 주세요.'); result={id:String(now)+Math.random(),number,nickname:clean(data.nickname,30),workId:clean(data.workId,100),value:clean(data.value),time:now,hidden:false};db.comments.push(result);break;
      case 'getVotes': result=db.votes;break;
      case 'vote': {const work=db.works.find(x=>x.id===data.workId&&!x.hidden&&x.kind==='mate'); if(!number||!work||work.number===number||!['디자인상','웃음상','진짜 쓰고 싶은 상','똑똑한 상'].includes(data.category))throw Error('투표할 수 없는 작품입니다.');result={number,workId:work.id,category:data.category,time:now};upsert(db.votes,x=>x.number===number&&x.category===data.category,result);break;}
      case 'getState': result=db.state;break;
      case 'heartbeat': if(number){db.presence ||= {};db.presence[number]=now;}result={ok:true};break;
      case 'adminData': result={...db,presence:db.presence||{}};break;
      case 'setLock': db.state.locks[data.id]=!!data.open;result={ok:true};break;
      case 'setSetting': db.state.settings[data.id]=clean(data.value,300);result={ok:true};break;
      case 'setAward': db.state.awards[data.id]=!!data.open;result={ok:true};break;
      case 'hide': {const list=db[data.collection];if(!Array.isArray(list))throw Error('잘못된 항목');const item=list.find(x=>String(x.id||x.number+'-'+x.key)===id);if(item)item.hidden=true;result={ok:true};break;}
      case 'reset': localStorage.removeItem(key);return {ok:true};
      case 'authenticate': result={ok:true};break;
      default: throw Error('알 수 없는 요청입니다.');
    }
    if(write)save(db);return result;
  }
  // A periodic job never overlaps itself and resumes as soon as the page is visible.
  function poll(fn, interval, options={}) {
    let busy=false, stopped=false, pending=false;
    const stop=()=>{stopped=true;clearInterval(timer);document.removeEventListener('visibilitychange',visible)};
    const run=async()=>{if(stopped)return;if(options.alive&&!options.alive()){stop();return}if(document.hidden||busy)return;busy=true;try{await fn()}catch(e){console.warn(e)}finally{busy=false;if(pending&&!stopped&&!document.hidden){pending=false;run()}}};
    const visible=()=>{if(!document.hidden){if(busy)pending=true;else run()}};
    const timer=setInterval(run,interval);document.addEventListener('visibilitychange',visible);if(options.immediate)run();return {run,stop};
  }
  const get=(action,data)=>call(action,data,false), post=(action,data)=>call(action,data,true);
  return {practice,call,poll,getResponses:key=>get('getResponses',{key}),saveResponse:data=>post('saveResponse',data),getWorks:()=>get('getWorks'),saveWork:data=>post('saveWork',data),getComments:workId=>get('getComments',{workId}),addComment:data=>post('addComment',data),getVotes:()=>get('getVotes'),vote:data=>post('vote',data),getState:()=>get('getState'),heartbeat:data=>post('heartbeat',data),adminData:data=>post('adminData',data),setLock:data=>post('setLock',data),setSetting:data=>post('setSetting',data),setAward:data=>post('setAward',data),hide:data=>post('hide',data),reset:data=>post('reset',data),authenticate:data=>post('authenticate',data)};
})();
