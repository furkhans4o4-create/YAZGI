// All plans end within the current year. Never pick a response on the player's behalf.
function availablePlans(){
 if(!s?.alive||!s.monthsRemaining||s.captive||s.pendingEventId||s.pendingDecision)return [];
 if(s.age<5)return [{key:'care',label:'Aile bakımı',kind:'guardian'}];
 const options=[{key:'daily',label:s.military.active?'Seferi sürdür':'Gündelik yaşam',kind:'wait'}];
 if(currentCareer())options.push({key:'job',label:s.role,kind:'work'});
 if(s.health<100||s.ailments.length)options.push({key:'rest',label:'Dinlen ve iyileş',kind:'health',id:'rest'});
 for(const [id,def] of Object.entries(EDUCATION_TRACKS)){
  options.push({key:'study-'+id,label:def.name,kind:'education',id});
 }
 return options.filter(a=>!accessIssue(a));
}
function renderPlan(){
 const options=availablePlans();
 $('periodPlan').hidden=!options.length;
 if(!options.length)return;
 const select=$('planSelect');
 select.replaceChildren(...options.map(a=>new Option(a.label,a.key)));
 if(options.some(a=>a.key===s.planSelection))select.value=s.planSelection;
 select.disabled=options.length===1;
}
function planStats(plan){
 const values={'Servet':s.wealth,'Sağlık':s.health,'Mutluluk':s.happiness,'İtibar':s.prestige};
 if(plan.kind==='education'){const skill=EDUCATION_TRACKS[plan.id].skill;values[skillName(skill)]=s.skills[skill];}
 return values;
}
function runPlan(key){
 const plan=availablePlans().find(a=>a.key===key);
 if(!plan)return false;
 const start=s.monthsRemaining,stats=planStats(plan),onDuty=s.military.active;
 const lateCount=()=>ensureCredit().contracts.reduce((total,c)=>total+(c.lateTotal||0),0);
 s.planSelection=key;s.interrupt=null;notice('');
 let reason='';
 while(s.alive&&s.monthsRemaining>0){
  const month=currentMonth(),action={kind:plan.kind,month,year:s.year+s.age,age:s.age};
  if(plan.id)action.id=plan.id;
  reason=accessIssue(action);
  if(reason)break;
  const late=lateCount(),ailments=new Set(s.ailments.map(x=>x.id));
  s.lastAction=action;
  if(action.kind==='education')educationMonth(plan.id);
  if(action.kind==='work')jobMonth();
  if(action.kind==='health')treatHealth(false);
  s.wealth=Math.max(0,Math.round(s.wealth));
  s.monthsRemaining--;
  monthlyTick(month,action,false);
  if(!s.alive)break;
  trackLifeVarietyAction(action);trackLifePurposeAction(action);
  if(s.pendingDecision||s.pendingEventId){reason='Karar zamanı';break;}
  if(s.interrupt){reason=s.interrupt;break;}
  if(s.captive||onDuty!==s.military.active){reason=s.captive?'Tutsaklık':'Sefer durumu değişti';break;}
  if(s.health<30||s.ailments.some(x=>!ailments.has(x.id))){reason='Sağlığına dikkat et';break;}
  if(lateCount()>late){reason='Ödeme aksadı';break;}
  if(action.kind==='health'&&s.health>=100&&!s.ailments.length){reason='İyileştin';break;}
  if(action.kind==='education'&&[6,18,36,60].includes(educationProfile(plan.id).months)){reason='Ustanın sınaması';break;}
  // Seek a relevant decision at the end of each quarter, without filler cards.
  if(month%3===0){
   const kind=action.kind==='wait'&&!onDuty?'year':action.kind;
   if(triggerContextEvent(true,{...action,kind,noFallback:true})){reason='Karar zamanı';break;}
  }
 }
 if(s.alive){
  const diff=Object.entries(planStats(plan)).map(([name,val])=>[name,val-stats[name]])
   .filter(([,d])=>d).map(([name,d])=>name+' '+(d>0?'+':'')+d);
  const recap=[plan.label,(start-s.monthsRemaining)+' ay',...diff,reason||'Yıl sonu'];
  log(safeText(recap.join(' · ')),'major');
  activateLifeTab();
 }
 render();save();return true;
}
