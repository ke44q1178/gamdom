(()=>{
const menu=document.querySelector('.language')
if(menu){
 document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary')?.focus()}})
 menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false})
 function sync(){for(const a of menu.querySelectorAll('a'))a.hash=location.hash}
 addEventListener('hashchange',sync);sync()
}
const box=document.querySelector('#search'),btn=document.querySelector('#print'),out=document.querySelector('#matches'),none=document.querySelector('#none')
if(!box)return
const rows=[...document.querySelectorAll('#perguntas details')]
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
const texts=rows.map(r=>norm(r.textContent))
function filter(){
 const terms=norm(box.value).split(/\s+/)
 let n=0
 rows.forEach((r,i)=>{r.hidden=!terms.every(t=>texts[i].includes(t));if(!r.hidden)n++})
 if(out)out.textContent=out.dataset.label+' · '+n+' / '+rows.length
 if(none)none.hidden=n!==0
}
document.querySelectorAll('#search,#matches,#print,label[for=search]').forEach(e=>e.hidden=false)
box.addEventListener('input',filter)
box.addEventListener('keydown',e=>{if(e.key==='Escape'){box.value='';filter()}})
filter()
let saved
addEventListener('beforeprint',()=>{if(saved)return;saved=rows.map(r=>r.open);rows.forEach(r=>{r.hidden=false;r.open=true})})
addEventListener('afterprint',()=>{if(!saved)return;rows.forEach((r,i)=>r.open=saved[i]);saved=null;filter()})
btn?.addEventListener('click',()=>window.print())
})()
;(()=>{
 const meter=document.querySelector('.scrollmeter')
 if(!meter)return
 function update(){meter.style.transform='scaleX('+Math.max(0,Math.min(1,window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')'}
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update()
})()
;(()=>{
 const pairs=[...document.querySelectorAll('aside a[href^="#"]')].map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(([,s])=>s)
 if(!pairs.length)return
 let current
 function highlight(){
 const section=pairs.filter(([,s])=>s.getBoundingClientRect().top<=innerHeight*.35).pop()?.[0]
 if(section===current)return
 current?.classList.remove('active')
 current?.removeAttribute('aria-current')
 current=section
 current?.classList.add('active')
 current?.setAttribute('aria-current','location')
 }
 addEventListener('scroll',highlight,{passive:true})
 addEventListener('resize',highlight)
 highlight()
})()
