(()=>{
  const SKIP='textarea,input,select,option,script,style,svg,code,pre,a,.chip,.p2-chip,.p2-option,[contenteditable],.no-linebreak';
  const fix=node=>{
    const t=node.nodeValue,p=node.parentElement;
    if(!t||!p||p.closest(SKIP)||!/[.?!]/.test(t))return;
    let quote='',out='';
    const pairs={'“':'”','‘':'’','"':'"',"'":"'"};
    for(let i=0;i<t.length;i++){
      const c=t[i];
      if(quote&&c===quote)quote='';else if(!quote&&pairs[c])quote=pairs[c];
      out+=c;
      if(!quote&&/[.?!]/.test(c)&&i>0&&!/[\d\s]/.test(t[i-1])&&/[ \t]/.test(t[i+1]||'')){
        let j=i+1;while(/[ \t]/.test(t[j]||''))j++;
        if(/[\p{L}\p{N}]/u.test(t.slice(j))){out+='\n';i=j-1}
      }
    }
    if(out!==t){node.nodeValue=out;if(getComputedStyle(p).whiteSpace==='normal')p.style.whiteSpace='pre-line'}
  };
  const walk=root=>{if(root.nodeType===3){fix(root);return}if(root.nodeType!==1||root.closest?.(SKIP))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))fix(n)};
  const start=()=>{walk(document.body);new MutationObserver(list=>{for(const m of list){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(walk)}}).observe(document.body,{childList:true,subtree:true,characterData:true})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
