// Monthly family lifecycle. Partner summaries in the graph are projections, never a second parent.
let processingMonth = 0;
function familyPair(a,b){
 if(!a?.alive||!b?.alive||a.id===b.id||a.gender===b.gender||Math.min(a.age,b.age)<18||
    Math.min(a.health??80,b.health??80)<35||a.parentIds?.includes(b.id)||b.parentIds?.includes(a.id)||
    a.parentIds?.some(id=>b.parentIds?.includes(id)))return null;
 const [mother,father]=a.gender==='female'?[a,b]:[b,a];
 if(mother.age>=45||mother.postpartum>0||s.pregnancy?.motherId===mother.id||
    s.expecting?.some(p=>p.motherId===mother.id))return null;
 return {motherId:mother.id,fatherId:father.id,remaining:9,started:lifeSerial()};
}
function expectNPC(n,partner){
 if(n===s.partner||n.statusFlags?.childInLawFor||partner?.id===s.id)return false;
 const p=familyPair(n,partner);
 if(!p)return false;
 (s.expecting??=[]).push({...p,houseId:n.id});
 rememberNPC(n,'family','Çocuk bekliyor.',4);
 return true;
}
function familyMonth(month,people){
 const byId=new Map(people.map(n=>[n.id,n]));
 byId.set(s.id,s);
 for(const n of people)if(n.partner&&!byId.has(n.partner.id))byId.set(n.partner.id,n.partner);
 for(const n of byId.values())if(n.postpartum>0)n.postpartum--;
 if(s.pregnancy&&!s.pregnancy.motherId){
  const legacy=s.pregnancy;s.pregnancy=null;
  const p=familyPair(s,s.partner);
  if(p)s.pregnancy={...p,remaining:Math.max(1,Math.min(9,legacy.remaining||9))};
 }
 function pending(p){
  const m=byId.get(p.motherId),f=byId.get(p.fatherId),house=byId.get(p.houseId);
  if(!m?.alive||m.age<18||!p.fatherId||p.fatherId===m.id||f?.age<18)return false;
  if(--p.remaining>0)return true;
  const g=pick(['male','female']),realm=m.realm||house?.realm||s.realm;
  const baby=normalizeNPC({name:pick(D.realms[realm][g]),gender:g,age:0,wealth:0,prestige:0,
   birthYear:s.year+s.age,birthMonth:month,parentIds:[p.fatherId,p.motherId],
   rel:80,realm,place:m.place||house?.place||s.place,tribe:house?.tribe||m.tribe||s.tribe},'Çocuk');
  m.postpartum=3;
  if([p.fatherId,p.motherId].includes(s.id)){
   s.children.push(baby);ensureChildProfile(baby);unlock('parent');
   log(safeText(baby.name)+' dünyaya geldi. İlk üç ayı toparlanmaya ayırıyorsunuz.','major');
   s.interrupt='Doğum';cue('birth');
  }else if(s.parents.some(n=>baby.parentIds.includes(n.id))){
   baby.type=g==='male'?'Erkek kardeş':'Kız kardeş';s.siblings.push(baby);
   log('Kardeşin '+safeText(baby.name)+' dünyaya geldi.','major');s.interrupt='Kardeş';
  }else if(house){
   house.descendants.push(baby);house.children=house.descendants.length;
   rememberNPC(house,'family',baby.name+' dünyaya geldi.',5);
   if(s.children.includes(house)){
    const profile=ensureAdultChildProfile(house);profile.births++;ensureFamilyBranches().grandchildrenBorn++;
    profile.familyReadiness=clamp(profile.familyReadiness+3);
    familyBranchRecord(house,baby.name+' aileye katıldı.','birth',{grandId:baby.id});
    s.interrupt='Torun';
   }
   if(s.children.includes(house)||s.siblings.includes(house))log(safeText(house.name)+' ailesine '+safeText(baby.name)+' katıldı.','major');
  }
  return false;
 }
 if(s.pregnancy&&!pending(s.pregnancy))s.pregnancy=null;
 s.expecting=(s.expecting||[]).filter(pending);
}
function inheritPersonalHistory(old,c){
 s.origins={birthYear:c.birthYear??s.year,birthMonth:c.birthMonth||1,memories:c.memories||[],roles:c.roleHistory||[],
  traits:c.traits||[],goal:c.goal,upbringing:c.upbringing,role:c.role};
 s.postpartum=c.postpartum||0;
 s.delayedEvents=(old.delayedEvents||[]).filter(d=>d.status==='pending'&&d.payload?.dueSerial&&d.targetId!==c.id);
 s.eventArchive=(old.eventArchive||[]).slice(-300);
 s.expecting=[...(old.expecting||[])];
 if(old.pregnancy?.motherId&&old.pregnancy.motherId!==old.id)s.expecting.push({...old.pregnancy,houseId:old.pregnancy.motherId});
 s.pregnancy=s.expecting.find(p=>[p.motherId,p.fatherId].includes(c.id))||null;
 s.expecting=s.expecting.filter(p=>p!==s.pregnancy);
 const otherId=c.parentIds?.find(id=>id!==old.id);
 const other=[old.partner,...(old.exPartners||[]),...old.relatives].find(n=>n&&n.id===otherId);
 if(otherId)s.parents=s.parents.slice(0,1).concat(other?[{...other,type:other.gender==='female'?'Ana':'Ata'}]:[]);
 s.parents[0].parentIds=old.parents.map(n=>n.id);
 s.relatives=s.relatives.filter(n=>!s.parents.some(p=>p.id===n.id)&&n.id!==s.id);
 for(const n of s.relatives)if(!old.parents.some(p=>p.id===n.id)&&old.parents.some(p=>p.parentIds?.includes(n.id)))n.type=n.gender==='male'?'Büyük dede':'Büyük nine';
 const role=D.careers.find(r=>r.name===c.role&&r.age<=c.age);
 if(role&&role.path!=='state'&&role.path!=='military'){
  s.role=role.name;s.path=role.path;
  const start=c.roleHistory?.at(-1)?.year;
  if(Number.isInteger(start))s.careerMonths[role.id]=s.experience[role.path]=Math.max(0,Math.min(c.age-role.age,old.year+old.age-start)*12);
 }
}
function practiceSkill(k,n){
 ensureSkills();
 if(n<=0){s.skills[k]=clamp(s.skills[k]+n);return;}
 const level=s.skills[k]||0, training=s.lastAction?.kind==='education'&&EDUCATION_TRACKS[s.lastAction.id]?.skill===k;
 const practice=(s.practice??={})[k]??={fraction:0};
 practice.year=s.year+s.age;
 const capacity=(s.health<35?.55:s.health<60?.8:1)*(s.age>=65&&['riding','combat','archery'].includes(k)?.8:1);
 const study=training?1.16:1;
 const aptitude=s.skill>=70?1.06:1;
 const rate=level<45?1:level<70?.52:level<90?.32:.18;
 const gain=practice.fraction+Math.min(4,n)*rate*capacity*study*aptitude;
 s.skills[k]=clamp(level+Math.floor(gain));practice.fraction=gain%1;
}
function inactiveSkills(){
 for(const [k,p] of Object.entries(s.practice||{}))if(s.year+s.age-p.year>3&&s.skills[k]>35){
  s.skills[k]--;p.year=s.year+s.age-2;
 }
}
