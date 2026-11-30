'use strict';
const YEAR = 2026;
const TIME_ZONE = 'Europe/Paris';
let serverDate = 0;
const order = [7,18,3,14,22,1,11,9,20,5,16,2,23,12,8,19,4,15,21,6,13,10,17,24];
const $ = s=>document.querySelector(s);
const calendar = $('#calendar'), dialog = $('#giftDialog');
const key = 'avent-lily-'+YEAR;
let opened = new Set();
try {const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))opened=new Set(saved.filter(d=>Number.isInteger(d)&&d>=1&&d<=24));}catch{}
function today(){return serverDate;}
function available(day, date=today()){return date >= YEAR*10000+1200+day;}
function render(){
 const date=today();
 const currentOpen=[...opened].filter(d=>available(d,date)).length;
 const allowed=order.filter(d=>available(d,date)).length;
 $('#status').textContent=allowed===0?'Rendez-vous le 1er décembre !':allowed===24?'Joyeuses fêtes !':allowed+' surprise'+(allowed>1?'s':'')+' disponible'+(allowed>1?'s':'');
 $('#progressText').textContent=currentOpen+' / 24';$('#progress').style.width=(currentOpen/24*100)+'%';$('.track').setAttribute('aria-valuenow',currentOpen);
 for(const button of calendar.children){const d=Number(button.dataset.day), unlocked=available(d,date), seen=unlocked&&opened.has(d);button.className='door '+(seen?'opened':unlocked?'available':'locked')+(d===24?' final':'');button.querySelector('.symbol').textContent=seen?'♡':unlocked?'🎁':'🔒';button.querySelector('small').textContent=seen?'Ouverte':unlocked?'À découvrir':'À venir';button.setAttribute('aria-label',d+' décembre, '+(seen?'ouverte':unlocked?'disponible':'verrouillée'));}
}
for(const day of order){const button=document.createElement('button');button.type='button';button.dataset.day=day;button.innerHTML='<span class="symbol" aria-hidden="true"></span><span class="num">'+day+'</span><small></small>';button.addEventListener('click',()=>openGift(day));calendar.append(button);}
let gameTimer = null;
function stopGame(){if(gameTimer!==null){clearInterval(gameTimer);gameTimer=null;}}
function element(tag,text,cls){const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;}
function gameButton(text,fn){const b=element('button',text,'game-button');b.type='button';b.addEventListener('click',fn);return b;}
function normalize(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/’/g,"'");}
function renderExtra(extra){
 stopGame();const root=$('#giftExtra');root.replaceChildren();if(!extra)return;
 const feedback=element('p','','feedback');feedback.setAttribute('aria-live','polite');
 if(extra.type==='photo'){
  const img=element('img','','souvenir');img.alt=extra.alt;
  const fallback=element('div','♡ Un souvenir à ajouter ensemble','photo-placeholder');
  img.addEventListener('error',()=>{img.hidden=true;fallback.hidden=false;});fallback.hidden=true;
  img.src='photos/'+extra.file;root.append(img,fallback);return;
 }
 if(extra.type==='capsule'){
  const storageKey=key+'-capsule';
  const input=element('textarea','','capsule-input');input.rows=5;input.maxLength=2000;input.placeholder='Chers nous du futur…';input.setAttribute('aria-label','Message pour nos futurs nous');
  try{input.value=localStorage.getItem(storageKey)||'';}catch{}
  const save=gameButton('Garder notre message 💙',()=>{if(!input.value.trim()){feedback.textContent='Écris un petit mot avant de l’enregistrer.';return;}try{localStorage.setItem(storageKey,input.value);feedback.textContent='Ton message est enregistré sur cet appareil ! ♡';}catch{feedback.textContent='Impossible de sauvegarder ici. Copie ton message pour le garder.';}});
  root.append(input,save,feedback,element('p','Ce message reste sur cet appareil. Tu peux le relire ou le modifier ici.','capsule-note'));return;
 }
 if(extra.type==='coupon'){root.append(element('div',extra.label+' · Bon valable sans limite','coupon'));return;}
 if(extra.type==='riddle'){
  const form=element('form','','riddle');const input=element('input');input.placeholder='Ta réponse…';input.setAttribute('aria-label','Ta réponse');input.required=true;
  const submit=element('button','Valider','game-button');submit.type='submit';
  form.append(input,submit);form.addEventListener('submit',e=>{e.preventDefault();feedback.textContent=extra.answers.some(a=>normalize(a)===normalize(input.value))?'Bravo Lily ! Tu as trouvé ♡':'Pas encore… Indice : '+extra.hint;});root.append(form,feedback);return;
 }
 if(extra.type==='quiz'){
  let i=0,score=0;const question=element('h3');const options=element('div','','game-options');root.append(question,options,feedback);
  function next(){options.replaceChildren();feedback.textContent='';if(i===extra.questions.length){question.textContent='Score : '+score+' / '+i;feedback.textContent='Bien joué, mon amour ! ♡';options.append(gameButton('Rejouer',()=>{i=0;score=0;next();}));return;}
   const [q,choices,correct]=extra.questions[i];question.textContent=(i+1)+' / '+extra.questions.length+' · '+q;
   choices.forEach((choice,k)=>options.append(gameButton(choice,()=>{if(k===correct)score++;[...options.children].forEach(b=>b.disabled=true);feedback.textContent=k===correct?'Bonne réponse ! ♡':'La bonne réponse était : '+choices[correct];options.append(gameButton('Continuer',()=>{i++;next();}));})));
  }next();return;
 }
 if(extra.type==='memory'){
  const board=element('div','','memory');root.append(board,feedback);let symbols=['💙','🍫','🌊','🎄','💙','🍫','🌊','🎄'];for(let i=symbols.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[symbols[i],symbols[j]]=[symbols[j],symbols[i]];}
  let first=null,busy=false,pairs=0;symbols.forEach((symbol,i)=>{const b=gameButton('?',()=>{if(b.disabled||busy||first===b)return;b.textContent=symbol;if(!first){first=b;return;}const previous=first;first=null;if(previous.textContent===symbol){previous.disabled=b.disabled=true;pairs++;feedback.textContent=pairs===4?'Bravo ! Tous les souvenirs retrouvés ♡':pairs+' / 4 paires';}else{busy=true;setTimeout(()=>{previous.textContent=b.textContent='?';busy=false;},650);}});b.setAttribute('aria-label','Carte '+(i+1));board.append(b);});root.append(gameButton('Rejouer',()=>renderExtra(extra)));return;
 }
 if(extra.type==='catch'){
  const arena=element('div','','arena');const flake=gameButton('❄',()=>{score++;if(score>=8){stopGame();arena.replaceChildren();feedback.textContent='Bravo Lily ! Tu as attrapé les huit flocons ♡';}else{move();update();}});flake.classList.add('catch-flake');let score=0,seconds=20;
  function move(){flake.style.left=(Math.random()*78)+'%';flake.style.top=(Math.random()*68)+'%';}
  function update(){feedback.textContent=score+' / 8 flocons · '+seconds+' s';}
  root.append(arena,feedback,gameButton('Commencer / Rejouer',()=>{stopGame();score=0;seconds=20;arena.replaceChildren(flake);move();update();gameTimer=setInterval(()=>{seconds--;update();if(seconds<=0){stopGame();arena.replaceChildren();feedback.textContent='Temps écoulé ! Tu peux réessayer.';}},1000);}));feedback.textContent='Appuie sur commencer.';
 }
}
async function refresh(){
 try{const response=await fetch('/api/status',{cache:'no-store'});if(response.status===401){location.replace('/login');return;}if(!response.ok)throw Error();serverDate=(await response.json()).date;render();}
 catch{ $('#note').textContent='Connexion indisponible. Réessaie dans un instant.'; }
}
let loadingGift=false;
async function openGift(day){
 if(loadingGift||dialog.open)return;loadingGift=true;
 try{
  const response=await fetch('/api/gift/'+day,{cache:'no-store'});
  if(response.status===401){location.replace('/login');return;}
  if(response.status===403){const payload=await response.json();serverDate=payload.date;$('#note').textContent='Encore un peu de patience ! Cette surprise sera disponible le '+day+' décembre à minuit (heure de Paris).';render();return;}
  if(!response.ok)throw Error();
  const payload=await response.json();serverDate=payload.date;
  $('#note').textContent='';const [icon,title,message,extra]=payload.gift;
  $('#giftIcon').textContent=icon;$('#giftTitle').textContent=title;$('#giftMessage').textContent=message;$('#giftDate').textContent=day+' DÉCEMBRE '+YEAR;
  renderExtra(extra);opened.add(day);try{localStorage.setItem(key,JSON.stringify([...opened]));}catch{}render();dialog.showModal();
 }catch{$('#note').textContent='Connexion indisponible. Réessaie dans un instant.';}finally{loadingGift=false;}
}
dialog.addEventListener('close',stopGame);
$('.close').addEventListener('click',()=>dialog.close());$('.action').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<24;i++){const f=document.createElement('span');f.className='flake';f.textContent=i%3===0?'✦':'·';f.style.cssText='left:'+Math.random()*100+'%;font-size:'+(8+Math.random()*10)+'px;animation-duration:'+(9+Math.random()*15)+'s;animation-delay:-'+Math.random()*20+'s';$('.snow').append(f);}}
render();refresh();setInterval(refresh,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});