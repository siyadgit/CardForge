const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st={
 trading:{name:'Ember Warden',desc:'A sentinel forged in the first fire, guarding the mountain pass.',rarity:'Rare',element:'Fire',atk:7,def:4,hp:12,ability:'Cinder Wall: block one attack each turn.',img:''},
 tarot:{title:'The Moon',num:'XVIII',arcana:'Major',theme:'Moon',symbol:'☾',up:'Intuition, dreams, the unseen.',rev:'Confusion, fear, truth surfacing.',img:''},
 playing:{rank:'A',suit:'♠',theme:'Ivory',img:''}
};
const F={
 trading:[['name','Name','text'],['desc','Description','area'],['img','Character image','file'],['rarity','Rarity',['Common','Rare','Legendary']],['element','Element',['Fire','Water','Earth','Air']],['row',[['atk','Attack'],['def','Defense'],['hp','Health']]],['ability','Ability','area']],
 tarot:[['title','Title','text'],['num','Number','text'],['arcana','Arcana',['Major','Minor']],['theme','Theme',['Moon','Sun','Star']],['symbol','Symbol',['☾','☉','✦','♅','♆']],['img','Illustration','file'],['up','Upright meaning','area'],['rev','Reversed meaning','area']],
 playing:[['rank','Rank',['A','2','3','4','5','6','7','8','9','10','J','Q','K','Joker']],['suit','Suit',['♥','♦','♣','♠']],['theme','Deck theme',['Ivory','Noir','Gold']],['img','Face illustration','file']]
};
const TITLES={trading:'Trading card',tarot:'Tarot card',playing:'Playing card'};
let cur='trading',coll=[];
function field(k,l,t){
 let v=st[cur][k],h='';
 if(t==='text')h=`<input type="text" data-k="${k}" value="${esc(v)}">`;
 else if(t==='area')h=`<textarea data-k="${k}">${esc(v)}</textarea>`;
 else if(t==='file')h=`<input type="file" accept="image/*" data-k="${k}">`;
 else if(t==='number')h=`<input type="number" min="0" max="99" data-k="${k}" value="${v}">`;
 else h=`<select data-k="${k}">${t.map(o=>`<option${o==v?' selected':''}>${esc(o)}</option>`).join('')}</select>`;
 return `<label class="f"><span>${l}</span>${h}</label>`;
}
function buildForm(){
 $('#ptitle').textContent=TITLES[cur];
 $('#form').innerHTML=F[cur].map(f=>f[0]==='row'?`<div class="row">${f[1].map(x=>field(x[0],x[1],'number')).join('')}</div>`:field(...f)).join('');
}
const RC={Common:'#9a9eab',Rare:'#8C6ADE',Legendary:'#D6AD60'};
const EG={Fire:'▲',Water:'≈',Earth:'■',Air:'○'};
const TH={Moon:['#8C6ADE','linear-gradient(#2a2150,#14101d)'],Sun:['#D6AD60','linear-gradient(#4a3716,#14101d)'],Star:['#7fb2d9','linear-gradient(#17314a,#14101d)']};
const PT={Ivory:['#f3efe6','#1b1b22'],Noir:['#17171d','#e9e4d6'],Gold:['#D6AD60','#1b1b22']};
function front(){
 const d=st[cur];
 if(cur==='trading'){const c=RC[d.rarity];
  return `<div class="face t" style="--c:${c}"><div class="hd"><span>${esc(d.name)}</span><small>${esc(d.rarity)}</small></div>
  <div class="art"${d.img?` style="background-image:url('${d.img}')"`:''}>${d.img?'':EG[d.element]}</div>
  <div class="box">${esc(d.desc)}<br><b>${esc(d.ability)}</b></div>
  <div class="st"><div>${esc(d.atk)}<small>Attack</small></div><div>${esc(d.def)}<small>Defense</small></div><div>${esc(d.hp)}<small>Health</small></div></div><div class="sheen"></div></div>`;}
 if(cur==='tarot'){const [c,g]=TH[d.theme];
  return `<div class="face r" style="--c:${c};--g:${g}"><div class="in"><div class="no">${esc(d.num)}</div>
  <div class="art"${d.img?` style="background-image:url('${d.img}')"`:''}>${d.img?'':esc(d.symbol)}</div>
  <h3>${esc(d.title)}</h3><p><b>Upright</b> ${esc(d.up)}</p><p><b>Reversed</b> ${esc(d.rev)}</p></div><div class="sheen"></div></div>`;}
 const [bg,fg]=PT[d.theme],red=d.suit==='♥'||d.suit==='♦',col=red?'#c8505a':fg,j=d.rank==='Joker',s=j?'★':d.suit,r=j?'J':d.rank;
 return `<div class="face p" style="--pb:${bg};--pc:${col}"><div class="cn a">${esc(r)}<small>${s}</small></div>
 <div class="mid"${d.img?` style="background-image:url('${d.img}')"`:''}>${d.img?'':s}</div><div class="cn b">${esc(r)}<small>${s}</small></div><div class="sheen"></div></div>`;
}
function back(){const c={trading:'#D6AD60',tarot:'#8C6ADE',playing:'#c8505a'}[cur];
 return `<div class="face back bk" style="--c:${c}"><div></div><b>CF</b></div>`;}
function render(){$('#inner').innerHTML=front()+back();}
$('#form').addEventListener('input',e=>{
 const t=e.target,k=t.dataset.k;if(!k)return;
 if(t.type==='file'){const f=t.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{st[cur][k]=r.result;render()};r.readAsDataURL(f);return;}
 st[cur][k]=t.value;render();
});
$('#seg').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 cur=b.dataset.t;document.querySelectorAll('#seg button').forEach(x=>x.setAttribute('aria-selected',x===b));
 $('#inner').classList.remove('flip');buildForm();render();
});
$('#flip').onclick=()=>$('#inner').classList.toggle('flip');
const tilt=$('#tilt');
tilt.addEventListener('pointermove',e=>{
 const b=tilt.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
 tilt.style.transform=`rotateY(${(x-.5)*22}deg) rotateX(${(.5-y)*22}deg)`;
 document.querySelectorAll('.sheen').forEach(s=>{s.style.setProperty('--mx',x*100+'%');s.style.setProperty('--my',y*100+'%');s.style.setProperty('--o',.55)});
});
tilt.addEventListener('pointerleave',()=>{tilt.style.transform='';document.querySelectorAll('.sheen').forEach(s=>s.style.setProperty('--o',0))});
function label(c){const d=c.data;return c.type==='trading'?d.name:c.type==='tarot'?d.title:(d.rank==='Joker'?'Joker':d.rank+d.suit)}
function chips(){
 $('#chips').innerHTML=coll.length?coll.map((c,i)=>`<div class="chip"><button data-o="${i}">${esc(label(c))} <span style="color:var(--mute)">${c.type}</span></button><button data-x="${i}" aria-label="Remove ${esc(label(c))}">✕</button></div>`).join(''):'<p class="hint">Nothing saved yet. Design a card, then choose Save to collection.</p>';
}
function persist(){try{localStorage.setItem('cardforge',JSON.stringify(coll))}catch(e){}}
$('#save').onclick=()=>{coll.push({type:cur,data:{...st[cur]}});persist();chips();$('#save').textContent='Saved';setTimeout(()=>$('#save').textContent='Save to collection',1200)};
$('#chips').addEventListener('click',e=>{
 const o=e.target.closest('[data-o]'),x=e.target.closest('[data-x]');
 if(x){coll.splice(+x.dataset.x,1);persist();chips();}
 else if(o){const c=coll[+o.dataset.o];cur=c.type;st[cur]={...c.data};
  document.querySelectorAll('#seg button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===cur));buildForm();render();}
});
try{coll=JSON.parse(localStorage.getItem('cardforge')||'[]')}catch(e){coll=[]}
buildForm();render();chips();

/* public gallery (Flask API) */
function cardHTML(type,data){const sc=cur,sd=st[type];cur=type;st[type]=data;const h=front();cur=sc;st[type]=sd;return h}
function clean(type,d){const o={};for(const f of F[type]){const items=f[0]==='row'?f[1].map(x=>[x[0],x[1],'number']):[f];for(const [k,,t] of items){if(k==='img'||t==='file')continue;let v=String((d&&d[k])??'').slice(0,200);if(Array.isArray(t)&&!t.includes(v))v=t[0];o[k]=v}}o.img='';return o}
function flash(b,t){const o=b.textContent;b.textContent=t;setTimeout(()=>b.textContent=o,1400)}
const api=(p,o)=>fetch('/api'+p,o).then(r=>{if(!r.ok)throw new Error(r.status);return r.status===204?null:r.json()});
const adminToken=(()=>{try{return localStorage.getItem('cardforge_admin')||''}catch(e){return ''}})();
async function loadGallery(){
 try{
  const list=await api('/cards?limit=24');
  const h=list.map(c=>{if(!F[c.type])return '';
   return `<div class="gc"><div class="gi">${cardHTML(c.type,clean(c.type,c.data))}</div>${adminToken?`<button class="gx" data-g="${esc(String(c.id))}" aria-label="Remove from gallery">\u2715</button>`:''}</div>`}).join('');
  $('#galgrid').innerHTML=h||'<p class="hint">No cards yet. Design one and choose Publish to gallery.</p>';
 }catch(e){$('#galgrid').innerHTML='<p class="hint">Gallery unavailable right now. Reload to try again.</p>'}
}
$('#pub').hidden=false;$('#gal').hidden=false;
$('#pub').onclick=async()=>{
 try{await api('/cards',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:cur,data:clean(cur,st[cur])})});flash($('#pub'),'Published');loadGallery()}
 catch(e){flash($('#pub'),'Could not publish')}
};
$('#galgrid').onclick=async e=>{
 const x=e.target.closest('[data-g]');if(!x)return;
 try{await api('/cards/'+x.dataset.g,{method:'DELETE',headers:{'X-Admin-Token':adminToken}});loadGallery()}catch(err){}
};
loadGallery();
