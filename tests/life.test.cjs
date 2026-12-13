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
