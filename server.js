'use strict';
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const crypto=require('node:crypto');
const YEAR=2026;
const TIME_ZONE='Europe/Paris';
const gifts = [
 ['💌','Pour toi, Lily','Mon amour, je voulais que chaque matin de décembre te réserve un petit sourire. Vingt-quatre surprises, pour te rappeler que je pense à toi.'],
 ['🍫','Le trésor chocolaté','Aujourd’hui, une petite douceur au chocolat noir t’attend… ou un bon pour partager un carré de chocolat ensemble, si on en a à la maison.'],
 ['📸','Notre Ardèche','Notre balade en canoë en Ardèche : deux pagaies, un bateau et nous deux au milieu des rapides. J’ai envie de revivre encore plein d’aventures comme celle-ci avec toi. Même quand on rame, on est dans le même bateau ! 💙', {type:'photo',file:'ardeche.jpg',alt:'Notre souvenir en Ardèche'}],
 ['🧠','Connais-tu notre histoire ?','Trois petites questions sur nous. À toi de jouer !',{type:'quiz',questions:[['Quel jour a commencé notre histoire ?',['14 juin','14 juillet','24 juin'],0],['Où avons-nous passé des vacances ?',['En Bretagne','En Ardèche','En Alsace'],1],['Quelle gourmandise te ressemble le plus ?',['Chocolat blanc','Caramels','Chocolat noir'],2]]}],
 ['💙','Un petit cœur bleu','Si je pouvais mettre un peu de couleur dans toutes tes journées, je choisirais du bleu, juste pour toi.'],
 ['🧩','Énigme de décembre','Je tombe sans me faire mal, je suis froide et je fonds dans ta main. Qui suis-je ?',{type:'riddle',answers:['neige','la neige','flocon','un flocon','flocon de neige'],hint:'On en rêve souvent à Noël.'}],
 ['🎟️','Bon pour un massage','Un bon fait maison, valable quand tu le souhaites, pour un moment de détente. Aucun délai d’expiration !',{type:'coupon',label:'Un massage pour Lily'}],
 ['💫','Notre capsule temporelle','Imagine-nous dans un an. Écris un petit mot pour nos futurs nous : un rêve, une envie, une promesse ou un souvenir que tu veux garder. On pourra le relire ensemble à Noël prochain.',{type:'capsule'}],
 ['🎮','Le memory de Noël','Retrouve les quatre paires de symboles qui nous ressemblent.',{type:'memory'}],
 ['✉️','Une lettre à garder','Une vraie petite lettre écrite à la main, rien que pour toi. Réclame-la quand on se retrouve.'],
 ['🎄','Le choix de Lily','Tu choisis notre prochain film de Noël. Je m’occupe de préparer un petit coin confortable pour nous deux.'],
 ['🔐','Le code secret','Deux chiffres pour le jour, deux pour le mois de notre rencontre amoureuse. Quel code ouvre mon cœur ?',{type:'riddle',answers:['1406'],hint:'JJMM, sans espace.'}],
 ['📸','Toi et moi','Une photo de nous deux, juste pour se rappeler combien les moments simples comptent.',{type:'photo',file:'nous.jpg',alt:'Lily et moi'}],
 ['❤️','18 mois avec toi','Lily, le 14 juin 2025, notre histoire a commencé. Aujourd’hui, cela fait un an et demi que nous sommes ensemble. Merci pour les moments qu’on partage, les vacances, les rires et toutes les petites choses du quotidien. Cette photo de nous à la plage me rappelle combien j’aime ces moments à deux. J’ai hâte de retrouver le soleil, la mer et surtout toi, été après été. Joyeux 18 mois, mon amour. Je t’aime.',{type:'photo',file:'plage.jpg',alt:'Notre souvenir ensemble à la plage'}],
 ['❄️','Attrape les flocons','Attrape huit flocons avant la fin du compte à rebours. Un petit défi de Noël pour toi !',{type:'catch'}],
 ['🫙','Le bocal des petits mots','Un petit bocal ou une enveloppe de mots doux faits maison. Tu pourras en piocher un quand tu en auras envie.'],
 ['🌅','Notre prochain été','Imagine une journée d’été parfaite à deux : plage, soleil, balade et zéro obligation. On la note dans notre liste de choses à faire ensemble.'],
 ['💬','Le quiz de Lily','Encore trois questions, juste pour sourire.',{type:'quiz',questions:[['Quelle est ta couleur préférée ?',['Rouge','Bleu','Vert'],1],['Quel endroit évoque le mieux notre été ?',['La plage','La patinoire','Le désert'],0],['Combien de mois avons-nous fêtés le 14 décembre 2026 ?',['12','18','24'],1]]}],
 ['🎟️','Bon pour une soirée à deux','Une soirée sans téléphone, avec un film ou un jeu de ton choix, et du temps juste pour nous.',{type:'coupon',label:'Une soirée rien qu’à nous'}],
 ['🧩','Une devinette pour toi','Plus on en partage, plus il y en a. Ça ne s’achète pas et ça peut durer toute une vie. Qu’est-ce que c’est ?',{type:'riddle',answers:['amour','l’amour'],hint:'Ce qui nous unit, toi et moi.'}],
 ['🎨','Un petit cadeau fait main','Un marque-page bleu, fabriqué avec du papier que j’ai déjà à la maison, avec un mot doux écrit au dos.'],
 ['😂','Les dossiers de Lily','Il y a les photos romantiques… et puis il y a les dossiers ! Même dans les lendemains de soirée les plus improbables, tu restes ma Lily. Je t’aime, même en mode survie. 💙',{type:'photo',file:'souvenir.jpg',alt:'Un souvenir drôle sur le canapé'}],
 ['⭐','Une promesse pour 2027','Continuer à faire des choses ensemble, découvrir de nouveaux endroits et profiter des petits moments, même quand les journées sont chargées.'],
 ['🎁','Joyeux Noël, ma Lily','Vingt-quatre cases plus tard, il me reste encore tellement de choses à te dire. Merci d’être à mes côtés. J’espère que ce petit calendrier t’a fait sourire. Je t’aime et j’ai hâte de vivre la suite de notre histoire avec toi. Joyeux Noël !',{type:'photo',file:'noel.jpg',alt:'Notre photo de Noël'}]
];

const PASSWORD=process.env.CALENDAR_PASSWORD;
if(!PASSWORD||PASSWORD.length<12){console.error('Définir CALENDAR_PASSWORD (12 caractères minimum).');process.exit(1);}
const USER='lily';
const PORT=Number(process.env.PORT||3000);
const LOCAL=process.env.LOCAL_HTTP==='1';
const sessions=new Map();
const SESSION_MS=7*24*60*60*1000;
let attempts=[];
const PHOTO_DAYS=Object.fromEntries(gifts.flatMap((g,i)=>g[3]?.type==='photo'?[[g[3].file,i+1]]:[]));
const hash=s=>crypto.createHash('sha256').update(s).digest();
const passwordHash=hash(PASSWORD);
const cookieName=LOCAL?'lily_session':'__Host-lily_session';
const cookie=(token,age)=>cookieName+'='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+age+(LOCAL?'':'; Secure');
function session(req){
 const token=(req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(cookieName+'='))?.slice(cookieName.length+1);
 if(!token||!/^[a-f0-9]{64}$/.test(token))return null;
 const expires=sessions.get(token);if(!expires||expires<Date.now()){sessions.delete(token);return null;}return token;
}
function date(){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('fr-FR',{timeZone:TIME_ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
 return Number(parts.year)*10000+Number(parts.month)*100+Number(parts.day);
}
function available(d){return Number.isInteger(d)&&d>=1&&d<=24&&date()>=YEAR*10000+1200+d;}
function headers(res){
 res.setHeader('Cache-Control','no-store, private');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('X-Frame-Options','DENY');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('X-Robots-Tag','noindex, nofollow');
 res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
 if(!LOCAL)res.setHeader('Strict-Transport-Security','max-age=31536000');
}
function send(res,status,body,type='text/plain; charset=utf-8'){res.writeHead(status,{'Content-Type':type});res.end(body);}
function json(res,status,body){send(res,status,JSON.stringify(body),'application/json; charset=utf-8');}
function redirect(res,url){res.writeHead(303,{Location:url});res.end();}
async function file(res,name,type){try{const bytes=await fs.readFile(path.join(__dirname,name));send(res,200,bytes,type);}catch(e){if(e.code==='ENOENT')send(res,404,'Fichier absent');else throw e;}}
function loginPage(error=''){
 return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Bienvenue, Lily</title><link rel="stylesheet" href="/style.css"></head><body><main><header><div class="eyebrow">✦ NOËL 2026 ✦</div><div class="ornament">♡</div><h1>Bienvenue,<br><em>Lily.</em></h1><p>Un petit monde créé rien que pour toi.</p></header><form method="post" action="/login" style="max-width:380px;margin:auto;padding:24px;border:1px solid #e8c67d55;border-radius:20px;background:#ffffff0c;display:grid;gap:12px"><label for="username">Identifiant</label><input id="username" name="username" value="Lily" autocomplete="username" required maxlength="40" style="padding:13px;border-radius:10px;font:inherit"><label for="password">Mot de passe</label><input id="password" name="password" type="password" autocomplete="current-password" required maxlength="256" style="padding:13px;border-radius:10px;font:inherit">'+(error?'<p role="alert" style="color:#ffb6b6">'+error+'</p>':'')+'<button class="action" style="background:#e8c67d;color:#163628" type="submit">Découvrir mon calendrier ♡</button></form><footer>Depuis le 14 juin 2025, toi et moi. <span>♥</span></footer></main></body></html>';
}
function readBody(req){return new Promise((resolve,reject)=>{let b='';req.on('data',chunk=>{b+=chunk;if(b.length>4096){reject(Error('body too large'));req.destroy();}});req.on('end',()=>resolve(b));req.on('error',reject);});}
function sameOrigin(req){
 const origin=req.headers.origin;if(!origin)return true;
 try{return new URL(origin).host===req.headers.host;}catch{return false;}
}
const app=http.createServer(async(req,res)=>{
 headers(res);
 try{
 const url=new URL(req.url,'http://localhost');const p=url.pathname;
 const auth=session(req);
 if(req.method==='GET'&&p==='/style.css')return await file(res,'style.css','text/css; charset=utf-8');
 if(req.method==='GET'&&p==='/login')return auth?redirect(res,'/'):send(res,200,loginPage(),'text/html; charset=utf-8');
 if(req.method==='POST'&&p==='/login'){
  if(!sameOrigin(req))return send(res,403,'Requête refusée');
  const now=Date.now();attempts=attempts.filter(t=>now-t<15*60*1000);
  if(attempts.length>=10)return send(res,429,loginPage('Trop de tentatives. Réessaie dans quelques minutes.'),'text/html; charset=utf-8');
  const form=new URLSearchParams(await readBody(req));
  const ok=crypto.timingSafeEqual(hash(form.get('password')||''),passwordHash)&&String(form.get('username')||'').trim().toLowerCase()===USER;
  if(!ok){attempts.push(now);return send(res,401,loginPage('Identifiant ou mot de passe incorrect.'),'text/html; charset=utf-8');}
  if(auth)sessions.delete(auth);
  for(const [t,e] of sessions)if(e<now)sessions.delete(t);
  const token=crypto.randomBytes(32).toString('hex');sessions.set(token,now+SESSION_MS);
  res.setHeader('Set-Cookie',cookie(token,SESSION_MS/1000));return redirect(res,'/');
 }
 if(!auth){if(p.startsWith('/api/'))return json(res,401,{error:'Connexion requise'});if(p==='/'||p==='/index.html')return redirect(res,'/login');return send(res,401,'Connexion requise');}
 if(req.method==='POST'&&p==='/logout'){if(!sameOrigin(req))return send(res,403,'Requête refusée');sessions.delete(auth);res.setHeader('Set-Cookie',cookie('',0));return redirect(res,'/login');}
 if(req.method!=='GET')return send(res,405,'Méthode non autorisée');
 if(p==='/'||p==='/index.html')return await file(res,'index.html','text/html; charset=utf-8');
 if(p==='/script.js')return await file(res,'script.js','text/javascript; charset=utf-8');
 if(p==='/api/status')return json(res,200,{date:date()});
 const match=p.match(/^\/api\/gift\/(\d{1,2})$/);
 if(match){const d=Number(match[1]);if(d<1||d>24)return json(res,404,{error:'Case inconnue'});if(!available(d))return json(res,403,{error:'Case verrouillée',date:date()});return json(res,200,{gift:gifts[d-1],date:date()});}
 const photo=p.match(/^\/photos\/([a-z]+\.jpg)$/);
 if(photo&&Object.hasOwn(PHOTO_DAYS,photo[1])){if(!available(PHOTO_DAYS[photo[1]]))return send(res,403,'Photo verrouillée');return await file(res,'photos/'+photo[1],'image/jpeg');}
 return send(res,404,'Page introuvable');
 }catch(e){if(!res.headersSent)send(res,500,'Erreur serveur');else res.end();console.error(e.message);}
});
app.listen(PORT,LOCAL?'127.0.0.1':'0.0.0.0',()=>console.log('Calendrier sur le port '+PORT));
