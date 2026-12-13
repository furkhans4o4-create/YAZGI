// The four original start regions stay addressable, including for old saves.
const firstRealm='Göktürk Kağanlığı',secondRealm='II. Göktürk Kağanlığı',westRealm='Batı Göktürk Dünyası',uygurRealm='Uygur Kağanlığı';
const eastRealm='Doğu Göktürk Kağanlığı',interregnum='Tang idaresindeki doğu boyları',
 westTang='Tang nüfuzundaki Batı Göktürk boyları',turgesh='Türgiş Kağanlığı',
 westFree='Yedisu boyları · alternatif tarih',eastFree='Ötüken boyları · alternatif tarih';
function registerEras(){
 const copy=(name,source,years,places=D.realms[source].places)=>{
  Object.defineProperty(D.realms,name,{value:{...D.realms[source],years,places}});
 };
 const east=['Ötüken','Orhun Vadisi','Altaylar','Tola Irmağı'];
 copy(eastRealm,firstRealm,[582,629],east);copy(interregnum,firstRealm,[630,681],east);
 copy(westTang,westRealm,[656,703]);copy(turgesh,westRealm,[704,765]);
 copy(westFree,westRealm,[766,99999]);copy(eastFree,uygurRealm,[840,99999]);
 D.realms[firstRealm].years=[552,581];D.realms[westRealm].years=[582,655];
 D.realms[secondRealm].years=[682,743];D.realms[uygurRealm].years=[744,839];
}
function realmFor(realm,place,y){
 if(realmActiveAt(realm,y))return realm;
 const west=[westRealm,westTang,turgesh,westFree].includes(realm)||realm===firstRealm&&['Yedisu','İli Vadisi'].includes(place);
 return (west?[westRealm,westTang,turgesh,westFree]:[firstRealm,eastRealm,interregnum,secondRealm,uygurRealm,eastFree])
  .find(r=>realmActiveAt(r,y))||realm;
}
function changeRule(){
 const y=s.year+s.age,old=s.realm,next=realmFor(old,s.place,y);
 for(const n of allNPCs())if(n.alive)n.realm=realmFor(n.realm,n.place,y);
 if(next===old)return;
 const court=ensureStateCourt(),job=currentCareer()?.role;
 (s.regimes??=[]).push({year:y,old,next,office:s.role,policies:court.activePolicies.map(p=>p.id)});
 s.realm=next;
 if(job&&['military','state'].includes(job.path)){
  archiveWorkplace('yönetim değişti');s.retiredRole=s.role;s.role=null;s.path=null;
 }
 s.stateCourt=null;ensureStateCourt();
 for(const n of s.careerContacts)if(n.statusFlags?.stateKind)n.statusFlags.formerCourt=true;
 if(s.military.active){s.military.active=false;s.military.dutyMonths=0;s.flags.postCampaignFamilyPending=true;}
 if(s.pendingDecision?.id==='campaign_call')s.pendingDecision=null;
 s.military.called=false;
 const econ=ensureEconomy();
 econ.marketIndex=Math.min(145,econ.marketIndex+12);econ.foodPressure=clamp(econ.foodPressure+8);
 econ.tradeDemand=clamp(econ.tradeDemand-12);
 s.mobility.localStanding=clamp(s.mobility.localStanding*.65);
 log(y+' · '+old+' dönemi sona erdi. Yeni siyasi çevre: '+next+'. Eski meclis dağıldı. Pazar yolları daraldı, erzak pahalandı.','major');
 s.interrupt='Yönetim değişti';
}
const storyFamilies={
 'youth11_küçük_özeleştiri':'trusted','youth13_kendi_alanın':'closeKin','youth16_yer_degistirme_karari':'closeKin',
 senior50_torunun_ilk_hatirasi:'grandchild',conditional_family_kayin_aile_mudahalesi:'inLaw',
 conditional_family_kardeslerle_eski_sorun:'sibling',conditional_family_cocugun_ogrenim_krizi:'trainingChild',
 'conditional_family_yetiskin_cocukla_catışma':'adultChild',conditional_conflict_yoldasin_destege_ihtiyaci:'comrade',
 conditional_conflict_guvenilir_yoldasin_ogudu:'trustedComrade'
};
function themeId(id){return id.replace(/_[0-9]+$/,'');}
function registerStories(){
 for(const e of EVENT_DECK){
  const theme=themeId(e.id);
  if(storyFamilies[theme])e.target=storyFamilies[theme];
  if(e.id==='child_ill')e.text='{name} gece boyunca ateşler içinde yattı. Sabah diğer çocuklar dışarı çıkarken hâlâ üşüyor.';
 }
 const follow=(id,months)=>({id,months});
 const card=(id,cat,min,max,target,text,choices,delayed=true)=>({id,cat,min,max,target,text,choices,delayed,once:true,w:18,actions:['year']});
 EVENT_DECK.push(
 card('reed_mark','Dostluk',7,15,'friend','Taşan su iki hanenin otlağını ayıran kazıkları söktü. {name} bir kazığı kendi tarafınıza çekti. Bunu yalnız sen gördün.',[
  ['Kazığı eski yerine çak',{targetRel:-5,targetRespect:7,setFlag:'reed_truth',scheduleEvent:follow('reed_witness',36)}],
  ['İkinizin sırrı olsun',{targetTrust:8,wealth:2,scheduleEvent:follow('reed_secret',36)}]],false),
 card('reed_witness','Tanıklık',10,120,'friend','Üç kış önce düzelttiğin sınır yüzünden ailen suçlanıyor. {name} o gün oradaydı. Gerçeği söylerse kendi ailesi otlağı kaybedecek.',[
  ['Onu tanıklığa çağır',{prestige:5,targetGrudge:14,targetTrust:-8,scheduleEvent:follow('reed_price',6)}],
  ['Otlağı ortak kullanmayı öner',{wealth:-2,targetRel:12,targetTrust:9,happiness:3}]]),
 card('reed_secret','Eski bir sır',10,120,'friend','Sular çekilince eski kazığın dibi ortaya çıktı. {name} kendisini ele vermemen için bütün suçu ölen çobana yüklemek istiyor.',[
  ['Payını itiraf et',{prestige:-4,targetGrudge:15,targetTrust:-10,scheduleEvent:follow('reed_price',6)}],
  ['Zararı birlikte karşıla',{wealth:-2,targetRel:6,targetRespect:5}]]),
 card('reed_price','Husumet',10,130,'friend','{name} altı aydır sofranıza gelmiyor. Şimdi otlakta bir daha sürünüzü görmek istemediğini söylüyor.',[
  ['Sınırı iki ailenin önünde yeniden çiz',{speech:2,targetTrust:8,targetGrudge:-15,prestige:-2}],
  ['Onu obanın önünde suçla',{makeTargetRival:true,targetGrudge:24,targetTrust:-18,targetRel:-20,prestige:2}]]),
 card('salt_bond','Kervan',18,90,'sibling','{name} bir yük tuz için senin damganla söz vermiş. Teslimden önce tuz ıslanmış. Alıcı evinizin önünde bekliyor.',[
  ['Zararı şimdilik üstlen',{wealth:-6,targetTrust:15,scheduleEvent:follow('salt_return',5)}],
  ['Damganın izinsiz kullanıldığını açıkla',{prestige:3,targetGrudge:16,targetTrust:-10,scheduleEvent:follow('salt_split',12)}]],false),
 card('salt_return','Kervan',18,130,'sibling','{name} beş aydır taşıdığı yükün ücretini önüne koydu. Parayı alırsan kışa hayvansız girecek.',[
  ['Ödediğin altı payı geri al',{wealth:6,targetWealth:-6,targetRel:-4}],
  ['Birlikte yük taşımayı öner',{trade:2,targetTrust:8,scheduleEvent:follow('salt_share',18)}]]),
 card('salt_share','Ortaklık',18,140,'sibling','{name} ile kurduğun ortaklığın ilk büyük hesabı kapanıyor. Eski müşteri bu kez bütün yükü peşin almak istiyor.',[
  ['Hemen sat ve kazancı bölüş',{wealth:8,targetWealth:8,targetRel:6}],
  ['Kendi payını pazara sakla',{wealth:15,trade:2,targetWealth:7,successChance:60,chanceSkill:'trade',failureEffects:{wealth:-2,targetRel:-5}}]]),
 card('salt_split','Aile',18,140,'sibling','{name} bir yıldır senden ayrı yük taşıyor. Bugün mecliste aile damgasının kime kalacağını soruyor.',[
  ['İki ayrı damgayı kabul et',{targetGrudge:-12,targetRel:4,succession:{harmony:5}}],
  ['Tek söz sahibi ol',{prestige:4,targetGrudge:12,succession:{harmony:-10}}]]),
 card('winter_pass','Dağ geçidi',18,85,'friend','Geçitten inen {name} ayağa kalkamıyor. Birlikte taşıdığınız yükü bırakırsan onu hemen obaya götürebilirsin.',[
  ['Yükü bırak ve yardım çağır',{wealth:-3,targetInjury:1,targetTrust:12}],
  ['Yükle birlikte yavaşça dön',{targetInjury:2,targetRel:-8,targetGrudge:10}]],false)
 );
}
function eventConsequences(ev,fx,n,i){
 if(!n?.alive)return;
 if(ev.id==='child_ill'||fx.targetInjury){
  const severity=fx.targetInjury||(i===0?2:1);
  npcWorldTrigger(n,'illness',{severity,years:1,source:fx.targetInjury?'geçitte yaralanma':'ateş'});
  if(fx.targetInjury)n.statusFlags.injuryYear=s.year+s.age;
  if(!n.health)registerNPCDeath(n,fx.targetInjury?'Yaralanma':'Hastalık');
 }
 if(fx.targetDeath)registerNPCDeath(n,fx.targetDeath);
}
function promptDue(month){
 if(s.pendingDecision||s.pendingEventId||s.captive||s.exile||s.military.active||!s.alive)return false;
 const now=lifeSerial(s.year+s.age,month);
 const queue=(s.delayedEvents||[]).filter(d=>d.status==='pending'&&d.payload?.dueSerial<=now)
  .sort((a,b)=>a.payload.dueSerial-b.payload.dueSerial);
 for(const due of queue){
  const e=EVENT_DECK.find(e=>e.id===due.eventId);
  if(!e||s.eventHistory.includes(e.id)||s.age>e.max||!npcById(due.targetId)?.alive){due.status='discarded';continue;}
  if(s.age<e.min||!e.choices.some(c=>!eventChoiceIssue(c)))continue;
  s.pendingEventId=e.id;s.pendingEventContext={year:s.year+s.age,age:s.age,kind:'year',month,targetId:due.targetId,delayedId:due.id,delayedPayload:due.payload};
  s.decisionOffset=0;activateLifeTab();return true;
 }
 return false;
}
function advanceSeason(){
 if(!s?.alive||s.pendingDecision||s.pendingEventId)return;
 if(!s.monthsRemaining)return ageUp();
 s.interrupt=null;
 const count=Math.min(3,s.monthsRemaining);
 for(let i=0;i<count;i++){
  const month=currentMonth(),job=currentCareer()?.role,onCampaign=s.military.active,wasCaptive=s.captive;
  const working=job&&!s.captive&&!s.military.active&&s.health>40&&!accessIssue({kind:'work'});
  const action={kind:working?'work':'wait',month,age:s.age,year:s.year+s.age};
  s.lastAction=action;
  if(working)careerWorkOutcome(job);
  s.monthsRemaining--;monthlyTick(month,action,false);
  if(!s.alive)break;
  trackLifeVarietyAction(action);trackLifePurposeAction(action);
  if(onCampaign&&!s.military.active||!wasCaptive&&s.captive)s.interrupt='Sefer sonucu';
  if(s.interrupt||s.pendingEventId||s.pendingDecision||s.health<30)break;
  if(i===count-1){
   if(working)triggerContextEvent(true,action);
   else if(s.age<5)triggerContextEvent(true,{kind:'guardian',month});
   else if(!s.captive&&!s.military.active&&Math.random()<.35)triggerContextEvent(true,{kind:'year',month});
  }
 }
 if(s.interrupt)notice(s.interrupt+' nedeniyle zaman durdu.');
 render();save();
}
