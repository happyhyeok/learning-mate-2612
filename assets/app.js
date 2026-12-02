'use strict';
const groups=['1교시','2교시','3교시','4교시','보너스'];
const slides=window.SLIDES;
const sel=document.querySelector('#period'), view=document.querySelector('#slide'), count=document.querySelector('#count');
groups.forEach((name,i)=>{const o=document.createElement('option');o.value=i;o.textContent=name;sel.append(o)});
let group=0,index=0;
function element(tag,text,cls){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x}
function copy(text,button){navigator.clipboard.writeText(text).then(()=>{button.textContent='복사했어요'}).catch(()=>{button.textContent='복사할 수 없어요. 내용을 선택해 복사해 주세요.'})}
function guide(){const tabs=element('div',undefined,'tabs'),body=element('div');Object.keys(window.GUIDE).forEach(k=>{const b=element('button',k);b.onclick=()=>{body.replaceChildren();for(const item of window.GUIDE[k]){const box=element('div',undefined,'guide');box.append(element('strong',item.label),element('p',item.prompt));const c=element('button','복사하기');c.onclick=()=>copy(item.prompt,c);box.append(c);body.append(box)}};tabs.append(b)});view.append(tabs,body);tabs.firstChild.click()}
function render(){let list=slides[group],s=list[index];sel.value=group;document.querySelector('#heading').textContent=s.title;view.replaceChildren(element('h1',s.id+' '+s.title));for(const line of s.lines){view.append(element('p',line))}if(s.id==='B-3')guide();count.textContent=(index+1)+' / '+list.length;document.querySelector('#prev').disabled=index===0;document.querySelector('#next').disabled=index===list.length-1;window.scrollTo(0,0)}
sel.onchange=()=>{group=Number(sel.value);index=0;render()};document.querySelector('#prev').onclick=()=>{if(index>0){index--;render()}};document.querySelector('#next').onclick=()=>{if(index<slides[group].length-1){index++;render()}};render();
