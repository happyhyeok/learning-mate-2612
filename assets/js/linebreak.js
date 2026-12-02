// 학생 화면: 문장 끝(. ? !) 다음에 줄을 바꿔 읽기 쉽게 한다.
// - 화면에 새로 그려지는 글자를 지켜보다가 바꾼다(MutationObserver).
// - 입력칸, 주소, 소수(1.5), 번호 목록(1. 2.)은 건드리지 않는다. 뒤에 띄어쓰기가 있는 경우에만 바꾼다.
(()=>{
  const SKIP='textarea,input,select,option,script,style,svg,code,pre,[contenteditable],.no-linebreak';
  const RE=/([^\d\s][.?!]["”’'」)]*)[ \t]+(?=\S)/g;
  const fix=node=>{
    const t=node.nodeValue;
    if(!t||t.indexOf(' ')<0||!/[.?!]/.test(t))return;
    const p=node.parentElement;
    if(!p||p.closest(SKIP))return;
    const n=t.replace(RE,'$1\n');
    if(n===t)return;
    node.nodeValue=n;
    if(getComputedStyle(p).whiteSpace==='normal')p.style.whiteSpace='pre-line';
  };
  const walk=root=>{
    if(root.nodeType===3){fix(root);return}
    if(root.nodeType!==1||root.closest?.(SKIP))return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let n;while((n=w.nextNode()))fix(n);
  };
  const start=()=>{
    walk(document.body);
    new MutationObserver(list=>{
      for(const m of list){
        if(m.type==='characterData')fix(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.body,{childList:true,subtree:true,characterData:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
