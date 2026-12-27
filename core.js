/* Épargnélia financial model. All amounts are integer cents. No network. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Budget=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const POOL='pool', WALLET='wallet', OUT='outside', MAX=99999999999;
const themes=['pastel','sage','rose','lune','noir','marine','terracotta'];
const colors=['sage','rose','lune','sand','blue','peach','ink'];
const types=['overview','envelopes','challenges','wallet','intentions','budget','calendar','notes','report'];
const labels={overview:'Accueil',envelopes:'Mes pochettes',challenges:'Mes défis',wallet:'Mon porte-monnaie',intentions:'Mes intentions',budget:'Budget mensuel',calendar:'Échéances',notes:'Mes notes',report:'Suivi & bilan'};
const icons={overview:'🏠',envelopes:'🗂️',challenges:'🎯',wallet:'👛',intentions:'🌷',budget:'🗓️',calendar:'📅',notes:'📝',report:'📊'};
const id=()=>globalThis.crypto?.randomUUID?.()||'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const month=()=>today().slice(0,7);
const fmt=n=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n/100);
function parseAmount(v){const s=String(v).trim().replace(/\s/g,'').replace(',','.');if(!/^\d{1,9}(\.\d{1,2})?$/.test(s))throw Error('Indique un montant positif avec au maximum deux décimales.');const [a,b='']=s.split('.');const n=Number(a)*100+Number(b.padEnd(2,'0'));if(!Number.isSafeInteger(n)||n>MAX)throw Error('Montant trop élevé.');return n}
function requireAmount(v){const n=parseAmount(v);if(n<=0)throw Error('Le montant doit être supérieur à zéro.');return n}
function validDate(d){if(typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d))return false;const dt=new Date(d+'T00:00:00Z');return !isNaN(dt)&&dt.toISOString().slice(0,10)===d}
function makePage(type,title=labels[type]){return {id:id(),type,title,notes:'',color:({overview:'sage',envelopes:'rose',challenges:'sand',wallet:'peach',intentions:'lune',budget:'blue',calendar:'peach',notes:'sage',report:'ink'})[type]||'sage',sticker:''}}
function makeEnvelope(pageId,name,icon='✦',color='sage',target=0){return {id:id(),pageId,name,icon,color,target,archived:false}}
function splitChallenge(total,count,pattern='equal'){
 if(!Number.isSafeInteger(total)||total<=0||!Number.isInteger(count)||count<1||count>100||total<count)throw Error('Choisis un objectif suffisant pour au moins 1 centime par case (1 à 100 cases).');
 if(pattern==='equal'){const q=Math.floor(total/count),r=total%count;return Array.from({length:count},(_,i)=>q+(i<r?1:0))}
 const rest=total-count, weight=count*(count+1)/2;let previous=0;
 return Array.from({length:count},(_,i)=>{const next=Math.floor(rest*(i+1)*(i+2)/2/weight);const n=1+next-previous;previous=next;return n});
}
const phraseCategories={confiance:'Confiance',progression:'Petits pas',clarte:'Clarté & organisation',serenite:'Sérénité',possibilites:'Possibilités',gratitude:'Gratitude'};
const phraseTexts={
 confiance:['Je peux apprendre à gérer mon argent, une décision à la fois.','Mes ressources ne définissent pas ma valeur.','Je peux prendre une décision qui respecte mes besoins.','Je n’ai pas besoin de tout réussir aujourd’hui.','J’ai le droit de recommencer avec ce que j’ai.','Je fais confiance à ma capacité d’apprendre.'],
 progression:['Même un petit pas mérite d’être reconnu.','Mes progrès n’ont pas besoin d’être parfaits.','Je peux faire une pause et reprendre quand je le souhaite.','Je construis mes projets à mon rythme.','Chaque décision réfléchie est un apprentissage.','Je peux changer mon plan sans renoncer à mon projet.'],
 clarte:['Je choisis de regarder mes chiffres sans me juger.','Aujourd’hui, une petite action suffit.','Je distingue ce dont j’ai besoin de ce que je souhaite.','J’ai le droit d’adapter mes objectifs à la réalité.','Je peux préparer demain sans oublier aujourd’hui.','Je privilégie les choix qui me laissent de la marge.'],
 serenite:['Je n’ai rien à prouver par mon épargne.','Je peux être fière d’avoir pris soin de mes besoins.','Je respecte mes limites et mes priorités.','Il est normal que certains mois soient différents.','Je peux accueillir un imprévu sans me dévaloriser.','Je me donne le droit à des moments de repos.'],
 possibilites:['Je peux créer des conditions favorables à mes projets.','Je me donne la permission d’imaginer des solutions réalistes.','Je transforme mes intentions en petites actions possibles.','Je suis ouverte aux occasions d’apprendre et de progresser.','Je peux avancer vers une vie plus sereine, étape par étape.','J’accueille les opportunités sans compter sur des résultats garantis.'],
 gratitude:['Je reconnais les efforts que j’ai déjà fournis.','Je prends un instant pour remarquer ce qui fonctionne.','Je peux apprécier ce que j’ai tout en préparant mes projets.','Aujourd’hui, je remercie mon courage de commencer.','Je prends soin de ce qui compte pour moi.','Je remarque les petites victoires de ma journée.']
};
const builtInPhrases=Object.entries(phraseTexts).flatMap(([category,items])=>items.map((text,i)=>({id:'phrase-'+category+'-'+i,category,text})));
function newInspiration(){return {custom:[],favorites:[],journal:{}}}
function phrases(b,category='all'){return [...builtInPhrases,...(b.inspiration?.custom||[])].filter(x=>category==='all'||x.category===category)}
function phraseOfDay(b,date=today(),category='all',offset=0){const items=phrases(b,category);if(!items.length)return null;const day=Math.floor(Date.parse(date+'T00:00:00Z')/86400000);return items[((day+offset)%items.length+items.length)%items.length]}
function datePlus(date,days){if(!validDate(date)||!Number.isInteger(days))throw Error('Date ou durée invalide.');const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
function schedule(start='',duration=0,cadence='free'){if(!Number.isInteger(duration)||duration<0||duration>730||!['free','daily','weekly','monthly'].includes(cadence)||!(start===''||validDate(start))||(duration>0&&!validDate(start))||(duration===0&&start!==''))throw Error('Choisis une date de départ et une durée de 1 à 730 jours, ou un rythme libre.');return {start,duration,cadence,paused:false}}
function timing(c,now=today()){const q=c.schedule||schedule();if(q.paused)return {kind:'paused',label:'En pause'};if(!q.duration)return {kind:'free',label:'À ton rythme'};const end=datePlus(q.start,q.duration-1);if(now<q.start)return {kind:'planned',label:'À commencer',end};if(now>end)return {kind:'extended',label:'Rythme ajustable',end};return {kind:'active',label:'En cours',end}}
function durationGroup(c){const n=c.schedule?.duration||0;return n===0?'free':n<=7?'express':n<=30?'short':'long'}
function makeHabit(pageId,name,count,task,symbol='✧',color='sage',q=schedule()){if(!Number.isInteger(count)||count<1||count>100)throw Error('Choisis entre 1 et 100 cases.');return {id:id(),pageId,name,count,task,symbol,color,schedule:q,done:[],archived:false}}
const challengeTemplates=[
 {id:'instant',name:'Mini victoire',label:'1 jour',duration:1,count:1,target:100,pattern:'equal',symbol:'✦',color:'sand',cadence:'daily'},
 {id:'three',name:'3 petits pas',label:'3 jours',duration:3,count:3,target:300,pattern:'equal',symbol:'♡',color:'rose',cadence:'daily'},
 {id:'week',name:'Ma semaine en fleurs',label:'7 jours',duration:7,count:7,target:700,pattern:'equal',symbol:'✿',color:'sage',cadence:'daily'},
 {id:'fourteen',name:'Quinzaine de douceur',label:'14 jours',duration:14,count:14,target:1400,pattern:'equal',symbol:'❋',color:'lune',cadence:'daily'},
 {id:'month',name:'Un mois de petits pas',label:'30 jours',duration:30,count:30,target:3000,pattern:'equal',symbol:'✦',color:'blue',cadence:'daily'},
 {id:'steps',name:'Escalier progressif',label:'30 jours',duration:30,count:10,target:3000,pattern:'ascending',symbol:'◇',color:'peach',cadence:'free'},
 {id:'garden',name:'Mon jardin d’épargne',label:'Libre',duration:0,count:20,target:10000,pattern:'equal',symbol:'✿',color:'rose',cadence:'free'},
 {id:'season',name:'Mon projet de saison',label:'90 jours',duration:90,count:13,target:6500,pattern:'equal',symbol:'☀',color:'sand',cadence:'weekly'},
 {id:'half',name:'Mon horizon six mois',label:'180 jours',duration:180,count:26,target:13000,pattern:'equal',symbol:'☾',color:'lune',cadence:'weekly'},
 {id:'year',name:'52 semaines à mon rythme',label:'364 jours',duration:364,count:52,target:26000,pattern:'equal',symbol:'✦',color:'sage',cadence:'weekly'},
 {id:'months',name:'Douze rendez-vous',label:'365 jours',duration:365,count:12,target:12000,pattern:'equal',symbol:'◇',color:'blue',cadence:'monthly'}
];
const habitTemplates=[
 {id:'pause',name:'Une minute pour moi',count:1,duration:1,task:'Faire le point sur une priorité sans dépenser.'},
 {id:'clarity',name:'3 jours de clarté',count:3,duration:3,task:'Noter un choix ou une question utile sur mon budget.'},
 {id:'weekly',name:'7 petits gestes',count:7,duration:7,task:'Prendre deux minutes pour organiser mes projets.'},
 {id:'month',name:'30 moments pour mes projets',count:30,duration:30,task:'Choisir une petite action concrète, sans obligation d’achat.'}
];
function historyMonths(selected,count=6){const [y,m]=selected.split('-').map(Number);return Array.from({length:count},(_,i)=>{const d=new Date(Date.UTC(y,m-count+i,1));return d.toISOString().slice(0,7)})}
function financialOverview(b){const bal=balances(b),envelopes=b.envelopes.reduce((s,e)=>s+(bal[envelopeKey(e)]||0),0),challenges=b.challenges.reduce((s,c)=>s+(bal[challengeKey(c)]||0),0);return {pool:bal[POOL],wallet:bal[WALLET],envelopes,challenges,total:bal[POOL]+bal[WALLET]+envelopes+challenges}}
const denominations=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000];
function cashTotal(counts){if(!Array.isArray(counts)||counts.length!==denominations.length||!counts.every(n=>Number.isSafeInteger(n)&&n>=0&&n<=10000))throw Error('Chaque quantité doit être un entier de 0 à 10 000.');const total=counts.reduce((s,n,i)=>s+n*denominations[i],0);if(total>MAX)throw Error('Total trop élevé.');return total}
function walletSnapshot(b,date,counts){if(!validDate(date))throw Error('Date invalide.');cashTotal(counts);const hit=b.walletCounts.find(x=>x.date===date);if(hit)hit.counts=[...counts];else{if(b.walletCounts.length>=1000)throw Error('Limite de 1 000 relevés atteinte.');b.walletCounts.push({id:id(),date,counts:[...counts]})}return hit||b.walletCounts.at(-1)}
function latestWallet(b){return [...b.walletCounts].sort((a,c)=>c.date.localeCompare(a.date))[0]||null}
function calculate(expression){
 const src=String(expression).replace(/\s/g,'').replace(/,/g,'.').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
 if(!src||src.length>150||!/^[0-9.+*/%()\-]+$/.test(src))throw Error('Expression invalide.');
 let i=0;
 const finite=n=>{if(!Number.isFinite(n)||Math.abs(n)>1e13)throw Error('Résultat non défini ou trop grand.');return n};
 function primary(){let v;if(src[i]==='('){i++;v=addition();if(src[i++]!==')')throw Error('Parenthèse manquante.')}else{const m=src.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);if(!m)throw Error('Nombre attendu.');i+=m[0].length;v=Number(m[0])}while(src[i]==='%'){i++;v/=100}return finite(v)}
 function unary(){if(src[i]==='+'){i++;return unary()}if(src[i]==='-'){i++;return -unary()}return primary()}
 function product(){let v=unary();while(src[i]==='*'||src[i]==='/'){const op=src[i++],r=unary();if(op==='/'&&r===0)throw Error('Impossible de diviser par zéro.');v=finite(op==='*'?v*r:v/r)}return v}
 function addition(){let v=product();while(src[i]==='+'||src[i]==='-'){const op=src[i++],r=product();v=finite(op==='+'?v+r:v-r)}return v}
 const out=addition();if(i!==src.length)throw Error('Expression incomplète.');return Object.is(out,-0)?0:Number(out.toPrecision(14))
}
function makeChallenge(pageId,name,total,count,pattern='equal',symbol='✿',color='rose',q=schedule()){return {id:id(),pageId,name,amounts:splitChallenge(total,count,pattern),symbol,color,archived:false,schedule:q}}
const challengeDenoms=[50,100,200,500,1000,2000];
function makeCoinChallenge(pageId,name,counts,color='sand',q=schedule()){
 const denoms=challengeDenoms;
 if(!Array.isArray(counts)||![3,4,5,6].includes(counts.length)||!counts.every(n=>Number.isInteger(n)&&n>=0&&n<=100)||counts.reduce((s,n)=>s+n,0)<1||counts.reduce((s,n)=>s+n,0)>100)throw Error('Choisis entre 1 et 100 pièces ou billets au total.');
 const amounts=counts.flatMap((n,i)=>Array(n).fill(denoms[i]));
 return {id:id(),pageId,name,amounts,symbol:'◉',color,archived:false,schedule:q,kind:'coins'};
}
function makeBinder(name='Mon carnet budget',theme='pastel',starter=true){
 const pages=types.map(t=>makePage(t));const ep=pages[1].id,cp=pages[2].id;
 return {id:id(),name,theme,view:'a6',walletCounts:[],inspiration:newInspiration(),habits:[],cover:'botanical',font:'classic',emblem:'',coverPhoto:'',subtitle:'Un pas après l’autre',pages, envelopes:starter?[makeEnvelope(ep,'Courses','🛒','sage'),makeEnvelope(ep,'Transport','🚗','blue'),makeEnvelope(ep,'Loisirs','🎬','rose'),makeEnvelope(ep,'Imprévus','🛟','sand')]:[],challenges:starter?[makeChallenge(cp,'Mon jardin de 100 €',10000,20,'equal','✿','rose'),makeChallenge(cp,'Petits pas, grands projets',5000,10,'ascending','✦','sage'),makeChallenge(cp,'3 petits pas',300,3,'equal','♡','rose',schedule(today(),3,'daily')),makeChallenge(cp,'Mon projet de saison',6500,13,'equal','☀','sand',schedule(today(),90,'weekly')),makeCoinChallenge(cp,'Mon petit porte-monnaie',[4,4,4],'sand')]:[],ledger:[],plans:{},weeks:{},events:[]}
}
function createState(){const b=makeBinder();return {version:2,activeBinder:b.id,activePage:b.pages[0].id,binders:[b],settings:{animations:true,calculatorTheme:'rose'}}}
function envelopeKey(e){return 'e:'+e.id}
function challengeKey(c){return 'c:'+c.id}
function bucketExists(b,k){return k===POOL||k===WALLET||k===OUT||b.envelopes.some(e=>envelopeKey(e)===k)||b.challenges.some(c=>challengeKey(c)===k)}
function checkedTiles(b,c){const set=new Set();for(const t of b.ledger){if(t.challengeId===c.id){if(t.kind==='challenge')set.add(t.tile);if(t.kind==='release')set.delete(t.tile)}}return set}
function balances(b){const out={[POOL]:0,[WALLET]:0};for(const e of b.envelopes)out[envelopeKey(e)]=0;for(const c of b.challenges)out[challengeKey(c)]=0;for(const t of b.ledger){if(t.from!==OUT)out[t.from]=(out[t.from]||0)-t.amount;if(t.to!==OUT)out[t.to]=(out[t.to]||0)+t.amount}return out}
function totalBalance(b){return Object.values(balances(b)).reduce((a,c)=>a+c,0)}
function bucketName(b,key){if(key===POOL)return 'À répartir';if(key===WALLET)return 'Porte-monnaie';if(key===OUT)return 'Extérieur';return b.envelopes.find(x=>envelopeKey(x)===key)?.name||b.challenges.find(x=>challengeKey(x)===key)?.name||'Pochette'}
function checkTx(b,t){
 if(!t||!['income','expense','transfer','challenge','release'].includes(t.kind)||!Number.isSafeInteger(t.amount)||t.amount<=0||t.amount>MAX||!validDate(t.date)||!bucketExists(b,t.from)||!bucketExists(b,t.to)||t.from===t.to)throw Error('Mouvement invalide.');
 const bal=balances(b);
 if(t.from!==OUT&&(bal[t.from]||0)<t.amount)throw Error('Le solde de « '+bucketName(b,t.from)+' » est insuffisant.');
 if((t.to!==OUT&&(bal[t.to]||0)+t.amount>MAX)||(t.kind==='income'&&totalBalance(b)+t.amount>MAX))throw Error('Solde trop élevé.');
 const ordinary=k=>k===POOL||k===WALLET||k.startsWith('e:');
 if(t.kind==='income'&&(t.from!==OUT||!ordinary(t.to)))throw Error('Entrée invalide.');
 if(t.kind==='expense'&&(!ordinary(t.from)||t.to!==OUT))throw Error('Dépense invalide.');
 if(t.kind==='transfer'&&(!ordinary(t.from)||!ordinary(t.to)))throw Error('Transfert invalide.');
 if(t.kind==='challenge'||t.kind==='release'){
  const c=b.challenges.find(x=>x.id===t.challengeId);
  if(!c||!Number.isInteger(t.tile)||c.amounts[t.tile]!==t.amount)throw Error('Case de défi invalide.');
  const checked=checkedTiles(b,c).has(t.tile),key=challengeKey(c);
  if(t.kind==='challenge'&&(checked||t.to!==key||!ordinary(t.from)))throw Error('Cette case ne peut pas être remplie.');
  if(t.kind==='release'&&(!checked||t.from!==key||!ordinary(t.to)))throw Error('Cette case ne peut pas être libérée.');
 }
}
function addTx(b,tx){const t={id:id(),date:today(),note:'',...tx};checkTx(b,t);b.ledger.push(t);return t}
function monthly(b,m){const tx=b.ledger.filter(t=>t.date.startsWith(m+'-'));return {income:tx.filter(t=>t.kind==='income').reduce((s,t)=>s+t.amount,0),expense:tx.filter(t=>t.kind==='expense').reduce((s,t)=>s+t.amount,0),saved:tx.filter(t=>t.kind==='challenge'||t.kind==='release').reduce((s,t)=>s+(t.kind==='challenge'?t.amount:-t.amount),0),tx}}
function plan(b,m){return b.plans[m]||{income:0,fixed:0,variable:0,savings:0}}
// Weeks use ISO calendar dates, Monday inclusive through Sunday inclusive.
function weekStart(day=today()){if(!validDate(day))throw Error('Date invalide.');const d=new Date(day+'T12:00:00Z');return datePlus(day,-((d.getUTCDay()+6)%7))}
function weekPlan(b,week){return b.weeks?.[week]||{caps:{}}}
function weekReport(b,week) {
 if(weekStart(week)!==week)throw Error('La semaine commence le lundi.');
 const caps=weekPlan(b,week).caps,end=datePlus(week,6),bal=balances(b);
 const endBal=balances({...b,ledger:b.ledger.filter(t=>t.date<=end)});
 const rows=Object.entries(caps).map(([id,cap])=>{const e=b.envelopes.find(e=>e.id===id);if(!e)throw Error('Pochette introuvable.');const key=envelopeKey(e),spent=b.ledger.filter(t=>t.kind==='expense'&&t.from===key&&t.date>=week&&t.date<=end).reduce((s,t)=>s+t.amount,0);return {id,name:e.name,color:e.color,cap,spent,remaining:cap-spent,balance:bal[key]||0,endBalance:Math.max(0,endBal[key]||0),archived:e.archived}});
 const planned=rows.reduce((s,r)=>s+r.cap,0),spent=rows.reduce((s,r)=>s+r.spent,0),remaining=planned-spent,closed=b.ledger.filter(t=>t.weekClose===week),saved=closed.reduce((s,t)=>s+t.amount,0);
 let allowance=Math.max(0,remaining);const moves=rows.map(r=>{const amount=Math.min(allowance,Math.max(0,r.remaining),r.archived?0:Math.min(r.balance,r.endBalance));allowance-=amount;return {id:r.id,amount}}).filter(r=>r.amount>0);
 return {week,end,rows,planned,spent,remaining,saved,closed:closed.length>0,eligible:closed.length?0:moves.reduce((s,r)=>s+r.amount,0),moves:closed.length?[]:moves,closeDate:closed[0]?.date};
}
function setWeekPlan(b,week,caps){
 if(weekStart(week)!==week||!caps||typeof caps!=='object'||Array.isArray(caps))throw Error('Budget hebdomadaire invalide.');
 if(weekReport(b,week).closed)throw Error('Cette semaine est déjà clôturée.');
 let sum=0;for(const [id,cap] of Object.entries(caps)){if(!b.envelopes.some(e=>e.id===id&&!e.archived)||!Number.isSafeInteger(cap)||cap<0||cap>MAX)throw Error('Catégorie ou montant invalide.');sum+=cap}if(sum>MAX)throw Error('Budget trop élevé.');
 b.weeks??={};if(!b.weeks[week]&&Object.keys(b.weeks).length>=1000)throw Error('Limite de semaines atteinte.');b.weeks[week]={caps:{...caps}};
}
function closeWeek(b,week,dest,date=today()){
 const r=weekReport(b,week);if(r.closed)throw Error('Semaine déjà clôturée.');if(!validDate(date)||date<r.end||date>today())throw Error('Clôture possible à partir du dimanche.');
 if(!r.eligible)throw Error('Aucun reste disponible à épargner.');
 const e=b.envelopes.find(e=>e.id===dest&&!e.archived);if(!e||Object.hasOwn(weekPlan(b,week).caps,dest))throw Error('Choisis une pochette hors catégories de cette semaine.');
 if(b.ledger.length+r.moves.length>20000)throw Error('Limite du journal atteinte.');
 const copy={...b,ledger:[...b.ledger]};for(const m of r.moves)addTx(copy,{kind:'transfer',from:'e:'+m.id,to:envelopeKey(e),amount:m.amount,date,note:'Épargne fin de semaine '+week,weekClose:week});b.ledger=copy.ledger;return r.eligible;
}
function reopenWeek(b,week){
 const r=weekReport(b,week),n=b.ledger.filter(t=>t.weekClose===week).length;if(!r.closed||!b.ledger.slice(-n).every(t=>t.weekClose===week))throw Error('Cette clôture ne peut être annulée que si ses transferts sont les derniers mouvements du journal.');
 b.ledger.splice(-n); 
}

// A physical cash payment updates the ledger and the denomination count atomically.
// A category is optional: the internal transfer followed by the expense keeps weekly tracking exact.
function cashPayment(b,paid,change,category='',note=''){
 cashTotal(paid);cashTotal(change);
 const prev=latestWallet(b);if(!prev)throw Error('Enregistre d’abord les billets et les pièces de ton porte-monnaie.');
 if(prev.date>today()||cashTotal(prev.counts)!==balances(b)[WALLET])throw Error('Mets d’abord le comptage et le solde suivi en concordance.');
 if(paid.some((n,i)=>n>prev.counts[i]))throw Error('Tu ne peux pas utiliser plus de billets ou de pièces que tu en as.');
 const amount=cashTotal(paid)-cashTotal(change),after=prev.counts.map((n,i)=>n-paid[i]+change[i]);cashTotal(after);
 if(amount<=0||amount>balances(b)[WALLET])throw Error('Le montant dépensé doit être positif et disponible.');
 const e=category?b.envelopes.find(e=>e.id===category&&!e.archived):null;if(category&&!e)throw Error('Catégorie indisponible.');
 if(b.ledger.length+(e?2:1)>20000)throw Error('Le journal est plein.');
 const copy={...b,ledger:[...b.ledger],walletCounts:b.walletCounts.map(x=>({...x,counts:[...x.counts]}))},group=id(),date=today();
 if(e)addTx(copy,{kind:'transfer',from:WALLET,to:envelopeKey(e),amount,date,note:'Paiement espèces · '+e.name,cashGroup:group});
 addTx(copy,{kind:'expense',from:e?envelopeKey(e):WALLET,to:OUT,amount,date,note:note||'Dépense en espèces',cashGroup:group,cashBefore:[...prev.counts],cashAfter:[...after],cashBeforeDate:prev.date});
 walletSnapshot(copy,date,after);b.ledger=copy.ledger;b.walletCounts=copy.walletCounts;return amount;
}
function undoCashPayment(b){
 const t=b.ledger.at(-1),last=latestWallet(b);
 if(!t?.cashGroup||t.kind!=='expense'||!Array.isArray(t.cashBefore)||!last||last.date!==t.date||JSON.stringify(last.counts)!==JSON.stringify(t.cashAfter))throw Error('Ce paiement ne peut pas être annulé automatiquement après un autre comptage ou mouvement.');
 const n=b.ledger.at(-2)?.cashGroup===t.cashGroup?2:1;
 if(t.cashBeforeDate===t.date)last.counts=[...t.cashBefore];else b.walletCounts=b.walletCounts.filter(x=>x.id!==last.id);
 b.ledger.splice(-n);return t.amount;
}

function validateState(s){
 const fail=()=>{throw Error('Ce fichier ne correspond pas à une sauvegarde Épargnélia valide.')};
 const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
 const str=(v,max=200)=>typeof v==='string'&&v.length<=max;
 const text=(v,max=200)=>str(v,max)&&v.trim().length>0;
 const ident=v=>text(v,100)&&/^[a-zA-Z0-9_-]+$/.test(v);
 const unique=(list)=>Array.isArray(list)&&new Set(list.map(x=>x?.id)).size===list.length&&list.every(x=>obj(x)&&ident(x.id));
 const amt=v=>Number.isSafeInteger(v)&&v>=0&&v<=MAX;
 const mth=v=>typeof v==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(v);
 if(!obj(s)||![1,2].includes(s.version)||!unique(s.binders)||!s.binders.length||s.binders.length>30||!obj(s.settings)||typeof s.settings.animations!=='boolean'||(s.settings.calculatorTheme!==undefined&&!['rose','mint','lilac','sky'].includes(s.settings.calculatorTheme)))fail();
 for(const b of s.binders){
  if(!text(b.name,80)||!str(b.subtitle,100)||!themes.includes(b.theme)||!['botanical','linen','dots','stars'].includes(b.cover)||(b.font!==undefined&&!['classic','modern','hand'].includes(b.font))||(b.emblem!==undefined&&!['','✳','✿','♡','✦','☾','◇'].includes(b.emblem))||(b.coverPhoto!==undefined&&(!str(b.coverPhoto,600000)||(b.coverPhoto!==''&&!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(b.coverPhoto))))||!unique(b.pages)||!b.pages.length||b.pages.length>100||!unique(b.envelopes)||b.envelopes.length>1000||!unique(b.challenges)||b.challenges.length>200||!unique(b.ledger)||b.ledger.length>20000||!unique(b.events)||b.events.length>2000||!obj(b.plans))fail();
  for(const p of b.pages)if(!types.includes(p.type)||!text(p.title,80)||!str(p.notes,30000)||!colors.includes(p.color)||(p.sticker!==undefined&&!['','✳','✿','♡','✦','☾','◇'].includes(p.sticker)))fail();
  for(const e of b.envelopes)if(!b.pages.some(p=>p.id===e.pageId&&p.type==='envelopes')||!text(e.name,80)||!text(e.icon,12)||!colors.includes(e.color)||!amt(e.target)||typeof e.archived!=='boolean')fail();
  for(const c of b.challenges)if(!b.pages.some(p=>p.id===c.pageId&&p.type==='challenges')||!text(c.name,80)||!text(c.symbol,12)||!colors.includes(c.color)||!Array.isArray(c.amounts)||!c.amounts.length||c.amounts.length>100||!c.amounts.every(x=>amt(x)&&x>0)||c.amounts.reduce((a,x)=>a+x,0)>MAX||typeof c.archived!=='boolean')fail();
  if(s.version===2){
   const qs=q=>obj(q)&&typeof q.paused==='boolean'&&typeof q.start==='string'&&Number.isInteger(q.duration)&&q.duration>=0&&q.duration<=730&&['free','daily','weekly','monthly'].includes(q.cadence)&&((q.duration===0&&q.start==='')||(q.duration>0&&validDate(q.start)));
   if(!['a6','large'].includes(b.view)||!unique(b.walletCounts)||b.walletCounts.length>1000||new Set(b.walletCounts.map(x=>x.date)).size!==b.walletCounts.length||!unique(b.habits)||b.habits.length>100||!obj(b.inspiration)||!unique(b.inspiration.custom)||b.inspiration.custom.length>200||!Array.isArray(b.inspiration.favorites)||b.inspiration.favorites.length>236||new Set(b.inspiration.favorites).size!==b.inspiration.favorites.length||!obj(b.inspiration.journal))fail();
   for(const w of b.walletCounts){if(!validDate(w.date))fail();try{cashTotal(w.counts)}catch{fail()}}
   for(const c of b.challenges)if(!qs(c.schedule)||(c.kind!==undefined&&(c.kind!=='coins'||!c.amounts.every(a=>challengeDenoms.includes(a)))))fail();
   for(const h of b.habits)if(!b.pages.some(p=>p.id===h.pageId&&p.type==='challenges')||!text(h.name,80)||!text(h.task,300)||!text(h.symbol,12)||!colors.includes(h.color)||!Number.isInteger(h.count)||h.count<1||h.count>100||!Array.isArray(h.done)||new Set(h.done).size!==h.done.length||!h.done.every(i=>Number.isInteger(i)&&i>=0&&i<h.count)||typeof h.archived!=='boolean'||!qs(h.schedule))fail();
   for(const a of b.inspiration.custom)if(!text(a.text,240)||!Object.hasOwn(phraseCategories,a.category)||builtInPhrases.some(x=>x.id===a.id))fail();
   for(const f of b.inspiration.favorites)if(!phrases(b).some(a=>a.id===f))fail();
   for(const [day,j] of Object.entries(b.inspiration.journal))if(!validDate(day)||!obj(j)||!['intention','reason','action','gratitude'].every(k=>str(j[k],2000)))fail();
  }
  for(const [m,p] of Object.entries(b.plans))if(!mth(m)||!obj(p)||!['income','fixed','variable','savings'].every(k=>amt(p[k])))fail();
  for(const e of b.events)if(!text(e.title,80)||!validDate(e.date)||!amt(e.amount)||typeof e.done!=='boolean')fail();
  if(b.weeks===undefined)b.weeks={};
  if(!obj(b.weeks)||Object.keys(b.weeks).length>1000)fail();
  for(const [w,q] of Object.entries(b.weeks)){if(!validDate(w)||weekStart(w)!==w||!obj(q)||!obj(q.caps)||Object.entries(q.caps).some(([id,v])=>!b.envelopes.some(e=>e.id===id)||!amt(v))||Object.values(q.caps).reduce((a,v)=>a+v,0)>MAX)fail()}
  for(const t of b.ledger)if(t.weekClose!==undefined){const w=t.weekClose;if(!validDate(w)||!b.weeks[w]||t.kind!=='transfer'||!Object.hasOwn(b.weeks[w].caps,t.from.slice(2))||!t.from.startsWith('e:')||!t.to.startsWith('e:')||Object.hasOwn(b.weeks[w].caps,t.to.slice(2))||t.date<datePlus(w,6))fail()}
  for(let i=0;i<b.ledger.length;i++){const t=b.ledger[i];if(t.cashGroup===undefined)continue;if(!ident(t.cashGroup))fail();
   if(t.kind==='transfer'){const next=b.ledger[i+1];if(t.from!==WALLET||!next||next.cashGroup!==t.cashGroup||next.kind!=='expense'||next.from!==t.to||next.amount!==t.amount||next.date!==t.date)fail()}
   else if(t.kind==='expense'){if(!validDate(t.cashBeforeDate)||t.cashBeforeDate>t.date)fail();try{if(cashTotal(t.cashBefore)-cashTotal(t.cashAfter)!==t.amount)fail()}catch{fail()}
    if(t.from!==WALLET&&b.ledger[i-1]?.cashGroup!==t.cashGroup)fail();
   }else fail();
  }
  // Replay to detect negative balances, invalid references, and inconsistent challenge check states.
  const copy={...b,ledger:[]};
  for(const t of b.ledger){if(!str(t.note,300))fail();try{checkTx(copy,t)}catch{fail()}copy.ledger.push(t)}
 }
 const b=s.binders.find(x=>x.id===s.activeBinder);if(!b||!b.pages.some(p=>p.id===s.activePage))fail();
 if(s.version===1){for(const x of s.binders){x.view='a6';x.walletCounts=[];x.inspiration=newInspiration();x.habits=[];for(const c of x.challenges)c.schedule=schedule();if(!x.pages.some(p=>p.type==='wallet')&&x.pages.length<100)x.pages.splice(Math.min(3,x.pages.length),0,makePage('wallet'));if(!x.pages.some(p=>p.type==='intentions')&&x.pages.length<100)x.pages.splice(Math.min(4,x.pages.length),0,makePage('intentions'));}s.version=2;return validateState(s)}
 if(s.settings.calculatorTheme===undefined)s.settings.calculatorTheme='rose';
 return s
}
return {cashPayment,undoCashPayment,challengeDenoms,weekStart,weekPlan,weekReport,setWeekPlan,closeWeek,reopenWeek,POOL,WALLET,OUT,MAX,themes,colors,types,labels,icons,id,today,month,fmt,parseAmount,requireAmount,validDate,makePage,makeEnvelope,makeChallenge,splitChallenge,makeBinder,createState,envelopeKey,challengeKey,checkedTiles,balances,totalBalance,bucketName,checkTx,addTx,monthly,plan,validateState,phraseCategories,builtInPhrases,phrases,phraseOfDay,schedule,timing,datePlus,durationGroup,makeHabit,challengeTemplates,habitTemplates,historyMonths,financialOverview,calculate,makeCoinChallenge,denominations,cashTotal,walletSnapshot,latestWallet};
});
