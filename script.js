'use strict';
const YEAR = 2026;
const TIME_ZONE = 'Europe/Paris';
const gifts = [
  [
    "💌",
    "Pour toi, Lily",
    "Mon amour, je voulais que chaque matin de décembre te réserve un petit sourire. Vingt-quatre surprises, pour te rappeler que je pense à toi. Et pour commencer ce calendrier, en plus de ce petit mot, tu as droit à un gros câlin de ma part. ❤️"
  ],
  [
    "🍫",
    "Le trésor chocolaté",
    "Une bonne tablette de chocolat t’attend à la maison. 🍫"
  ],
  [
    "💌",
    "Trois choses que j’aime chez toi",
    "Ton sourire, nos moments de complicité et ta façon de rendre les moments les plus simples inoubliables."
  ],
  [
    "🧠",
    "Connais-tu notre histoire ?",
    "Sept petites questions sur nous et sur moi. À toi de jouer, mon amour ! Chaque bonne réponse te fait gagner un bisou de ma part. 💋",
    {
      "type": "quiz",
      "questions": [
        [
          "Quel jour a commencé notre histoire ?",
          [
            "14 juin",
            "14 juillet",
            "24 juin"
          ],
          0
        ],
        [
          "Où avons-nous passé des vacances ?",
          [
            "En Bretagne",
            "En Ardèche",
            "En Alsace"
          ],
          1
        ],
        [
          "Quelle gourmandise te ressemble le plus ?",
          [
            "Chocolat blanc",
            "Caramels",
            "Chocolat noir"
          ],
          2
        ],
        [
          "Où avons-nous eu notre premier rendez-vous ?",
          [
            "Au cinéma",
            "Chez moi",
            "Au restaurant",
            "À la plage"
          ],
          1
        ],
        [
          "Quelle est ma couleur préférée ?",
          [
            "Bleu",
            "Vert",
            "Rouge"
          ],
          0
        ],
        [
          "Quel sport est-ce que je pratique ?",
          [
            "Basketball",
            "Football",
            "Handball"
          ],
          2
        ],
        [
          "Quel sport ai-je pratiqué avant le handball ?",
          [
            "Tennis",
            "Multisport",
            "Natation"
          ],
          1
        ]
      ],
      "reward": "kisses"
    }
  ],
  [
    "🥞",
    "Un petit-déjeuner au lit",
    "Tu as gagné un bon pour un petit-déjeuner au lit préparé par mes soins.",
    {
      "type": "coupon",
      "label": "Un petit-déjeuner au lit pour Lily"
    }
  ],
  [
    "🧩",
    "Énigme de décembre",
    "Je tombe sans me faire mal, je suis froide et je fonds dans ta main. Qui suis-je ?",
    {
      "type": "riddle",
      "answers": [
        "neige",
        "la neige",
        "flocon",
        "un flocon",
        "flocon de neige"
      ],
      "hint": "On en rêve souvent à Noël.",
      "success": "Bravo Lily ! Tu as trouvé ! Tu gagnes une nouvelle tablette de chocolat ! 🍫"
    }
  ],
  [
    "🎟️",
    "Bon pour un massage",
    "Un bon fait maison, valable quand tu le souhaites, pour un moment de détente. Aucun délai d’expiration !",
    {
      "type": "coupon",
      "label": "Un massage pour Lily"
    }
  ],
  [
    "💫",
    "Notre capsule temporelle",
    "Imagine-nous dans un an. Écris un petit mot pour nos futurs nous : un rêve, une envie, une promesse ou un souvenir que tu veux garder. On pourra le relire ensemble à Noël prochain.",
    {
      "type": "capsule"
    }
  ],
  [
    "🎮",
    "Le memory de Noël",
    "Retrouve les quatre paires de symboles qui nous ressemblent.",
    {
      "type": "memory"
    }
  ],
  [
    "🕯️",
    "Un dîner en tête-à-tête",
    "Tu as gagné un dîner en tête-à-tête avec moi. Une soirée rien que tous les deux, pour profiter l’un de l’autre. ❤️",
    {
      "type": "coupon",
      "label": "Un dîner en tête-à-tête pour Lily"
    }
  ],
  [
    "🎄",
    "Le choix de Lily",
    "Tu choisis notre prochain film de Noël. Je m’occupe de préparer un petit coin confortable pour nous deux."
  ],
  [
    "🔐",
    "Le code secret",
    "Deux chiffres pour le jour, deux pour le mois de notre rencontre amoureuse. Quel code ouvre mon cœur ?",
    {
      "type": "riddle",
      "answers": [
        "1406"
      ],
      "hint": "JJMM, sans espace."
    }
  ],
  [
    "💌",
    "Trois petits bonheurs",
    "Aujourd’hui, chacun de nous choisit trois souvenirs qui lui donnent le sourire. On se les raconte quand on se retrouve."
  ],
  [
    "❤️",
    "18 mois avec toi",
    "Lily, le 14 juin 2025, notre histoire a commencé. Aujourd’hui, cela fait un an et demi que nous sommes ensemble. Merci pour les moments qu’on partage, les vacances, les rires et toutes les petites choses du quotidien. Je repense à nos journées à la plage, au soleil et à la mer. J’ai hâte de retrouver ces moments avec toi, été après été. Joyeux 18 mois, mon amour. Je t’aime."
  ],
  [
    "❄️",
    "Attrape les flocons",
    "Attrape huit flocons avant la fin du compte à rebours. Un petit défi de Noël pour toi !",
    {
      "type": "catch"
    }
  ],
  [
    "🫙",
    "Le bocal des petits mots",
    "Un petit bocal ou une enveloppe de mots doux faits maison. Tu pourras en piocher un quand tu en auras envie."
  ],
  [
    "🌅",
    "Notre prochain été",
    "Imagine une journée d’été parfaite à deux : plage, soleil, balade et zéro obligation. On la note dans notre liste de choses à faire ensemble."
  ],
  [
    "💬",
    "Le quiz de Lily",
    "Encore trois questions, juste pour sourire.",
    {
      "type": "quiz",
      "questions": [
        [
          "Quelle est ta couleur préférée ?",
          [
            "Rouge",
            "Bleu",
            "Vert"
          ],
          1
        ],
        [
          "Quel endroit évoque le mieux notre été ?",
          [
            "La plage",
            "La patinoire",
            "Le désert"
          ],
          0
        ],
        [
          "Combien de mois avons-nous fêtés le 14 décembre 2026 ?",
          [
            "12",
            "18",
            "24"
          ],
          1
        ]
      ]
    }
  ],
  [
    "🎟️",
    "Bon pour une soirée à deux",
    "Une soirée sans téléphone, avec un film ou un jeu de ton choix, et du temps juste pour nous.",
    {
      "type": "coupon",
      "label": "Une soirée rien qu’à nous"
    }
  ],
  [
    "🧩",
    "Une devinette pour toi",
    "Plus on en partage, plus il y en a. Ça ne s’achète pas et ça peut durer toute une vie. Qu’est-ce que c’est ?",
    {
      "type": "riddle",
      "answers": [
        "amour",
        "l’amour"
      ],
      "hint": "Ce qui nous unit, toi et moi."
    }
  ],
  [
    "🎨",
    "Un petit cadeau fait main",
    "Un marque-page bleu, fabriqué avec du papier que j’ai déjà à la maison, avec un mot doux écrit au dos."
  ],
  [
    "🎲",
    "Notre défi des souvenirs",
    "Choisis un moment drôle qu’on a vécu ensemble. Je choisirai le mien, et on verra si on a pensé au même. Le perdant offre un câlin !"
  ],
  [
    "⭐",
    "Une promesse pour 2027",
    "Continuer à faire des choses ensemble, découvrir de nouveaux endroits et profiter des petits moments, même quand les journées sont chargées."
  ],
  [
    "🎁",
    "Joyeux Noël, ma Lily",
    "Vingt-quatre cases plus tard, il me reste encore tellement de choses à te dire. Merci d’être à mes côtés. J’espère que ce petit calendrier t’a fait sourire. Je t’aime et j’ai hâte de vivre la suite de notre histoire avec toi. Joyeux Noël !"
  ]
];
const order = Array.from({ length: 24 }, (_, i) => i + 1);
const $ = s=>document.querySelector(s);
const calendar = $('#calendar'), dialog = $('#giftDialog');
const key = 'avent-lily-'+YEAR;
let opened = new Set();
try {const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))opened=new Set(saved.filter(d=>Number.isInteger(d)&&d>=1&&d<=24));}catch{}
function today(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('fr-FR',{timeZone:TIME_ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(p=>[p.type,p.value]));
 return Number(parts.year)*10000+Number(parts.month)*100+Number(parts.day);
}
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
  form.append(input,submit);form.addEventListener('submit',e=>{e.preventDefault();feedback.textContent=extra.answers.some(a=>normalize(a)===normalize(input.value))?(extra.success || 'Bravo Lily ! Tu as trouvé ♡'):'Pas encore… Indice : '+extra.hint;});root.append(form,feedback);return;
 }
 if(extra.type==='quiz'){
  let i=0,score=0;const question=element('h3');const options=element('div','','game-options');root.append(question,options,feedback);
  function next(){options.replaceChildren();feedback.textContent='';if(i===extra.questions.length){question.textContent='Score : '+score+' / '+i;feedback.textContent=extra.reward==='kisses' ? 'Tu as gagné '+score+' bisou'+(score>1?'s':'')+' de ma part ! '+(score>0?'💋'.repeat(score):'♡') : 'Bien joué, mon amour ! ♡';options.append(gameButton('Rejouer',()=>{i=0;score=0;next();}));return;}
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
function openGift(day){
 if(!available(day)){ $('#note').textContent='Encore un peu de patience ! Cette surprise sera disponible le '+day+' décembre à minuit (heure de Paris).';render();return;}
 if(dialog.open)return;
 $('#note').textContent='';const [icon,title,message,extra]=gifts[day-1];
 $('#giftIcon').textContent=icon;$('#giftTitle').textContent=title;$('#giftMessage').textContent=message;$('#giftDate').textContent=day+' DÉCEMBRE '+YEAR;
 renderExtra(extra);opened.add(day);try{localStorage.setItem(key,JSON.stringify([...opened]));}catch{}render();dialog.showModal();
}
dialog.addEventListener('close',stopGame);
$('.close').addEventListener('click',()=>dialog.close());$('.action').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<24;i++){const f=document.createElement('span');f.className='flake';f.textContent=i%3===0?'✦':'·';f.style.cssText='left:'+Math.random()*100+'%;font-size:'+(8+Math.random()*10)+'px;animation-duration:'+(9+Math.random()*15)+'s;animation-delay:-'+Math.random()*20+'s';$('.snow').append(f);}}
render();setInterval(render,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});