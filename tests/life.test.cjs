const test=require('node:test'),assert=require('node:assert/strict'),game=require('./harness.cjs');
const adult='s.age=35;s.health=95;s.skill=85;s.wealth=100;s.monthsRemaining=12;';
test('one month worked counts once, including path XP',()=>{
 const {run}=game();run(adult+"s.role=D.careers.find(r=>r.id==='smith').name;s.skills.craft=80;workRole()");
 assert.equal(run('s.careerMonths.smith'),1);assert.equal(run('s.experience.craft'),1);assert.equal(run('careerProfile("smith").months'),1);
 assert.equal(run('s.workplace.months'),1);
});
test('a saved NPC pregnancy delivers once after nine months with both IDs',()=>{
 const {run}=game();run(adult+`s.siblings=[normalizeNPC({name:'Ada',gender:'female',age:23,partner:normalizeNPC({name:'Aras',age:25,gender:'male'})})];
 expectNPC(s.siblings[0],s.siblings[0].partner);save();load();
 for(let i=1;i<=8;i++)monthlyTick(i,{kind:'wait'},false)`);
 assert.equal(run('s.siblings[0].descendants.length'),0);run("monthlyTick(9,{kind:'wait'},false);save();load()");
 assert.equal(run('s.siblings[0].descendants.length'),1);
 assert.ok(run('s.siblings[0].descendants[0].parentIds.join()===[s.siblings[0].partner.id,s.siblings[0].id].join()'));
 assert.equal(run('s.siblings[0].postpartum'),3);assert.equal(run('expectNPC(s.siblings[0],s.siblings[0].partner)'),false);
});
test('heir keeps chosen parent and career, not subsequent spouse',()=>{
 const {run}=game();run(adult+`s.age=56;s.exPartners=[normalizeNPC({id:'bio',name:'A',age:54,gender:'female'})];s.partner=normalizeNPC({name:'B',age:51,gender:'female'});
 s.children=[normalizeNPC({name:'Kaya',age:27,parentIds:[s.id,'bio'],role:'Demirci',roleHistory:[{year:s.year+54,role:'Demirci'}]})];die();continueAsHeir(0);save();load()`);
 assert.equal(run('s.parents[1].id'),'bio');assert.equal(run('s.origins.role'),'Demirci');assert.equal(run('s.careerMonths.smith'),24);
});
test('all packs have unique identities and every social outcome has a selector',()=>{
 const {run}=game();assert.ok(run('new Set(EVENT_DECK.map(e=>e.id)).size===EVENT_DECK.length'));
 assert.ok(run('EVENT_DECK.every(e=>e.target||e.choices.every(c=>!Object.keys(c[1]).some(k=>k.startsWith("target"))))'));
 run('s.age=5;s.eventHistory=["child5_oyun_taslari_1"]');
 assert.ok(run('!eligibleContextEvents({kind:"year"}).some(e=>e.id.startsWith("child5_oyun_taslari_"))'));
});
test('the same friend returns after exactly 36 months across saves',()=>{
 const {run}=game();run(`s.age=10;s.friends=[normalizeNPC({id:'friend1',name:'Ay',age:11})];s.pendingEventId='reed_mark';s.pendingEventContext={month:4,targetId:'friend1'};chooseContextEvent(0);save();load();s.age+=3;`);
 assert.equal(run('promptDue(3)'),false);assert.equal(run('promptDue(4)'),true);assert.equal(run('s.pendingEventContext.targetId'),'friend1');
 assert.equal(run('s.pendingEventId'),'reed_witness');
});
test('744 closes the earlier court and its offices exactly once',()=>{
 const {run}=game();run(adult+`s.realm=secondRealm;s.year=744-s.age;s.role='Elçi';ensureStateCourt().activePolicies=[{id:'old'}];changeRule();changeRule();`);
 assert.equal(run('s.realm'),"Uygur Kağanlığı");assert.equal(run('s.role'),null);assert.equal(run('s.regimes.length'),1);
 assert.equal(run('s.stateCourt.activePolicies.length'),0);assert.equal(run('realmFor(westRealm,"Talas",704)'),"Türgiş Kağanlığı");
});
test('important births interrupt seasonal automation',()=>{
 const {run}=game();run(adult+`s.partner=normalizeNPC({gender:'female',name:'Al',age:28});s.married=true;s.pregnancy={remaining:2};advanceSeason()`);
 assert.equal(run('s.monthsRemaining'),10);assert.equal(run('s.children.length'),1);
});
test('damaged autosave falls back without overwriting the bad bytes',()=>{
 const {run,storage}=game();run("s.name='Önce';save();s.name='Sonra';save()");
 storage.set('yazgi_full_v1','{');run('load()');assert.equal(run('s.name'),'Önce');assert.equal(storage.get('yazgi_full_v1'),'{');
});
test('manual saves are independent, imports verify checksums, legacy survives',()=>{
 const {run}=game();run("writeSlot(SLOTS[1],packed(s));s.name='Yeni';save()");
 assert.ok(run("readSlot(SLOTS[1]).state.name!==s.name"));assert.throws(()=>run("safeImport(packed(s).replace('Yeni','X'))"));
 assert.ok(run("restore(safeImport(JSON.stringify(s)))"));
});
