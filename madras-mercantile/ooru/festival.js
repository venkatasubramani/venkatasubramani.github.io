'use strict';
const pantry=[
 {name:'Lemon rice',icon:'🍋',group:'Grain',cost:3},
 {name:'Mini idlis',icon:'🍚',group:'Grain',cost:4},
 {name:'Chickpea sundal',icon:'🫘',group:'Pulse',cost:4},
 {name:'Carrot poriyal',icon:'🥕',group:'Vegetable',cost:3},
 {name:'Guava wedges',icon:'🍐',group:'Fruit',cost:3},
 {name:'Keerai kootu',icon:'🥬',group:'Pulse + vegetable',cost:6}
];
const crowds=[
 ['Beach cricket XI','We just wrapped up a match. Something with a pulse and a fruit, please!','Pulse','Fruit',16],
 ['Mylapore music club','We’re sharing supper before the concert. Grain and vegetables for us.','Grain','Vegetable',14],
 ['College film crew','The next scene starts soon. Can we get a grain and pulse combo?','Grain','Pulse',15],
 ['Sunday sketch club','Something colourful for our break. Vegetables and fruit, please!','Vegetable','Fruit',15],
 ['Evening walkers','We’d love some fruit alongside a grain dish.','Grain','Fruit',13],
 ['Book fair volunteers','Packing books made us hungry. A pulse and vegetable plate sounds good.','Pulse','Vegetable',14]
];
const helpers=[['Meena','Chef','Cuts ingredient costs by ₹1 per plate.'],['Arun','Caller','Brings two more customers to this service.'],['Kavi','Buyer','Waives the ₹8 stall fee this service.']];
function festivalSeed(){let u=new URL(location.href).searchParams.get('market');return u&&/^\d{1,8}$/.test(u)?Number(u):null}
function serviceList(seed){let r=seed>>>0;function roll(n){r=(Math.imul(1664525,r)+1013904223)>>>0;return Math.floor(r/4294967296*n)}let pool=crowds.map((_,i)=>i);return Array.from({length:3},()=>({guest:pool.splice(roll(pool.length),1)[0],visitors:7+roll(5)}))}
function newService(){return {plate:[],price:14,batch:8,helper:null}}
function beginFestival(seed){return {seed,home:front(),levels:state.progress[front()].slice(),orders:serviceList(seed),results:[],plan:newService(),stage:'cook',claimed:false}}
function marketNumbers(f){
 const p=f.plan,order=f.orders[f.results.length],guest=crowds[order.guest],groups=new Set(p.plate.flatMap(i=>pantry[i].group.split(' + ').map(x=>x.toLowerCase())));
 const requests=[guest[2],guest[3]].filter(x=>groups.has(x.toLowerCase())).length;
 const per=p.plate.reduce((v,i)=>v+pantry[i].cost,0)-(p.helper===0?1:0);
 const cost=Math.max(0,per)*p.batch+(p.helper===2?0:8);
 const demand=Math.max(0,order.visitors+(p.helper===1?2:0)-(2-requests)*3-Math.max(0,p.price-guest[4])*2+(p.price<guest[4]?1:0));
 const sold=Math.min(demand,p.batch);
 return {requests,sold,demand,cost,profit:sold*p.price-cost,health:requests===2?sold:0,waste:p.batch-sold,price:p.price,batch:p.batch,plate:p.plate.slice(),helper:p.helper,guest:order.guest}
}
const cashText=v=>v<0?'−₹'+Math.abs(v):'₹'+v;
function serviceTotals(f){return f.results.reduce((t,r)=>({profit:t.profit+r.profit,health:t.health+r.health,waste:t.waste+r.waste}),{profit:0,health:0,waste:0})}
const takeawayTasks=['Compare the unit prices of two pantry items','Plan a two-dish meal using two food groups','Explain the difference between revenue and profit'];
function takeawayCard(){const notes=state.marketNotes||[],escape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));return '<details class="takeaway"><summary>Try a real-world quest · '+notes.length+' saved</summary><p>Choose something to try at home. Your field notes stay in this browser.</p><label>Quest<select id="realQuest">'+takeawayTasks.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select></label><label>What did you discover?<input id="realNote" maxlength="150" placeholder="One thing I learned"></label>'+marketButton('note','Save field note','class="primary"')+'<div>'+notes.slice(0,4).map(n=>'<p><b>'+takeawayTasks[n.quest]+'</b><br>'+escape(n.text)+'</p>').join('')+'</div></details>'}
function marketButton(action,label,extra=''){return '<button data-market="'+action+'" '+extra+'>'+label+'</button>'}
function festivalView(){
 const f=state.festival,el=$('festival');let intro=!f,done=f?.stage==='end',receipt=f?.stage==='receipt';
 let title=intro?'Marina Night Market':done?'The shutters are down':receipt?'Service receipt':'Marina Night Market';
 let hero='<div class="festivalHero"><div><span class="nightTag">CHENNAI • MARINA BEACH</span><h2>'+title+'</h2></div></div>';
 if(intro){el.innerHTML=hero+'<div class="marketIntro"><div><h3>Can you feed the queue and turn a profit?</h3><p>Three crowds. Six dishes. One crew. Build a two-dish plate, name your price, and see who buys it.</p><p class="subtle">Win a trading house upgrade with ₹60 profit, or a kitchen upgrade with 16 plates that meet both requests. One win earns one upgrade.</p></div>'+marketButton('start',festivalSeed()===null?'Light the stove →':'Play the shared market →','class="serve"')+'</div>';return}
 const total=serviceTotals(f);
 const hud='<div class="marketHud"><span>Service <b>'+Math.min(3,f.results.length+(receipt||done?0:1))+'/3</b></span><span>Profit <b>'+cashText(total.profit)+'</b></span><span>Matched plates <b>'+total.health+'</b></span></div>';
 if(done){const can=p=>f.home===front()&&state.progress[f.home][p]===f.levels[p]&&f.levels[p]<3&&(p===0?total.profit>=60:total.health>=16);
 let awards=[0,1].filter(can);el.innerHTML=hero+hud+'<article class="ticket"><h3>'+((total.health>=16&&total.profit>=60)?'Neighbourhood favourite!':total.profit>=60?'Market merchant!':total.health>=16?'Crowd favourite!':'Your first customers have spoken')+'</h3><p>'+total.health+' plates met both requests. '+total.waste+' prepared plates went unsold.</p><p class="subtle">Targets: ₹60 profit for business · 16 matched plates for health.</p>'+f.results.map((r,i)=>'<div class="recap"><span>'+ (i+1)+'. '+crowds[r.guest][0]+'</span><b>'+cashText(r.profit)+' · '+r.health+' matched</b></div>').join('')+(f.claimed?'<p>✓ District upgrade collected.</p>':awards.length?(permits()?'<p>Choose one upgrade in '+places[f.home]+'. Each costs one permit.</p>'+awards.map(p=>marketButton('claim',p===0?'Upgrade trading house':'Upgrade kitchen','data-i="'+p+'" class="serve"')).join(' '):'<p>Your upgrade is ready when your next permit arrives.</p>'):'')+'<div class="nightActions">'+marketButton('retry','Replay this queue')+marketButton('fresh','New queue')+marketButton('share','Challenge a friend')+'</div><p id="shareInfo" role="status"></p>'+takeawayCard()+'</article>';return}
 if(receipt){const r=f.results.at(-1);el.innerHTML=hero+hud+'<article class="ticket"><div class="eyebrow">'+crowds[r.guest][0]+'</div><h3>'+ (r.requests===2?'“That’s exactly what we ordered!”':r.requests===1?'“You got one of our favourites.”':'“We were hoping for a different plate.”')+'</h3><p>'+r.plate.map(i=>pantry[i].icon+' '+pantry[i].name).join(' + ')+'</p><div class="recap"><span>'+r.sold+' sold × ₹'+r.price+'</span><b>'+cashText(r.sold*r.price)+'</b></div><div class="recap"><span>Batch and stall costs</span><b>'+cashText(r.cost)+'</b></div><div class="recap"><span>Service profit</span><b>'+cashText(r.profit)+'</b></div><p>'+ (r.waste?r.waste+' plates left over. A smaller batch would have cut waste.':r.demand>r.sold?(r.demand-r.sold)+' more people wanted a plate. A larger batch could have served them.':'Every plate found a buyer.')+'</p>'+marketButton('next',f.results.length===3?'Close the stall →':'Meet the next crowd →','class="serve"')+'</article>';return}
 const p=f.plan,o=f.orders[f.results.length],guest=crowds[o.guest],r=marketNumbers(f),used=f.results.map(x=>x.helper);
 el.innerHTML=hero+hud+'<div class="nightGrid"><article class="ticket"><div class="eyebrow">At the counter · '+o.visitors+' customers</div><h3>'+guest[0]+'</h3><blockquote>“'+guest[1]+'”</blockquote><p>Usual budget <b>₹'+guest[4]+'</b> per plate.</p><h4>Pick two dishes <small>'+p.plate.length+'/2</small></h4><div class="pantry">'+pantry.map((v,i)=>marketButton('ingredient','<span class="dishIcon">'+v.icon+'</span><strong>'+v.name+'</strong><small>'+v.group+' · ₹'+v.cost+'</small>','data-i="'+i+'" aria-pressed="'+p.plate.includes(i)+'" '+(!p.plate.includes(i)&&p.plate.length===2?'disabled':'') )).join('')+'</div></article><article class="ticket"><h3>Run the counter</h3><label>Price per plate<select data-field="price">'+[10,12,14,16,18,20].map(n=>'<option '+(n===p.price?'selected':'')+' value="'+n+'">₹'+n+'</option>').join('')+'</select></label><label>Batch size<select data-field="batch">'+[5,8,11,14].map(n=>'<option '+(n===p.batch?'selected':'')+' value="'+n+'">'+n+' plates</option>').join('')+'</select></label><label>Crew assist<select data-field="helper"><option value="">Save the crew for later</option>'+helpers.map((x,i)=>'<option value="'+i+'" '+(p.helper===i?'selected':'')+' '+(used.includes(i)?'disabled':'')+'>'+x[0]+' · '+x[1]+(used.includes(i)?' (used)':'')+'</option>').join('')+'</select></label><p class="subtle">'+(p.helper===null?'Chef cuts cost, caller draws customers, buyer waives rent. Each helps once.':helpers[p.helper][2])+'</p><div class="recap"><span>Batch cost incl. fee</span><b>'+cashText(r.cost)+'</b></div>'+marketButton('serve',p.plate.length===2?'Serve '+p.batch+' plates →':'Choose two dishes','class="serve" '+(p.plate.length!==2?'disabled':''))+'</article></div>';
}
async function shareNight(f){
 const u=new URL(location.href);u.search='';u.hash='';u.searchParams.set('market',f.seed);const t=serviceTotals(f),msg='My Marina stall made '+cashText(t.profit)+' and served '+t.health+' matched plates. Try the same three crowds!';
 try{if(navigator.share){await navigator.share({title:'Ooru · Marina Night Market',text:msg,url:u.href});return}await navigator.clipboard.writeText(msg+' '+u.href);$('shareInfo').textContent='Challenge link copied.'}catch(e){if(e.name!=='AbortError'&&$('shareInfo'))$('shareInfo').textContent=u.href}
}
function festivalChange(action,i,value){
 if(!volatile)state=load();let f=state.festival;
 if(action==='start'&&!f)state.festival=beginFestival(festivalSeed()??Math.floor(Math.random()*1e8));
 else if(!f)return;
 else if(f.stage==='end'&&['retry','fresh'].includes(action))state.festival=beginFestival(action==='retry'?f.seed:Math.floor(Math.random()*1e8));
 else if(action==='invite'&&festivalSeed()!==null)state.festival=beginFestival(festivalSeed());
 else if(action==='note'&&f.stage==='end'&&takeawayTasks[i]&&typeof value==='string'&&value.trim()){state.marketNotes=[{quest:i,text:value.trim().slice(0,150)},...(state.marketNotes||[])].slice(0,40)}
 else if(action==='claim'&&f.stage==='end'&&!f.claimed&&[0,1].includes(i)){const total=serviceTotals(f);if(f.home===front()&&state.progress[f.home][i]===f.levels[i]&&f.levels[i]<3&&permits()>0&&(i===0?total.profit>=60:total.health>=16)){state.progress[f.home][i]++;state.latest=Math.max(state.latest,day());f.claimed=true}}
 else if(action==='next'&&f.stage==='receipt')f.stage=f.results.length===3?'end':'cook';
 else if(f.stage==='cook'){const p=f.plan;if(action==='ingredient'&&pantry[i]){if(p.plate.includes(i))p.plate=p.plate.filter(k=>k!==i);else if(p.plate.length<2)p.plate.push(i)}
 if(action==='price'&&[10,12,14,16,18,20].includes(value))p.price=value;
 if(action==='batch'&&[5,8,11,14].includes(value))p.batch=value;
 if(action==='helper'&&(value===null||helpers[value]&&!f.results.some(r=>r.helper===value)))p.helper=value;
 if(action==='serve'&&p.plate.length===2){f.results.push(marketNumbers(f));f.stage='receipt';f.plan=newService()}}
 save();refresh();
}
function nightAction(a,i,v){const work=()=>festivalChange(a,i,v);if(navigator.locks)return navigator.locks.request(KEY,work);return work()}
document.addEventListener('DOMContentLoaded',()=>{const panel=$('festival');panel.onclick=e=>{const b=e.target.closest('[data-market]');if(!b)return;const a=b.dataset.market;if(a==='note'){const input=$('realNote');if(!input.value.trim()){input.focus();return}const update=nightAction('note',Number($('realQuest').value),input.value);Promise.resolve(update).then(()=>{const detail=panel.querySelector('.takeaway');if(detail)detail.open=true});return}if(a==='share'){shareNight(state.festival);return}nightAction(a,Number(b.dataset.i))};panel.onchange=e=>{let field=e.target.dataset.field;if(field)nightAction(field,null,e.target.value===''?null:Number(e.target.value))};
 if(festivalSeed()!==null&&state.festival&&state.festival.seed!==festivalSeed()){modal('<h2>A friend challenged your stall</h2><p>Start their queue to replace your current market run. Your district upgrades stay yours.</p><button class="primary" id="joinQueue">Play their queue</button>');$('joinQueue').onclick=()=>{close();nightAction('invite')}}
});
