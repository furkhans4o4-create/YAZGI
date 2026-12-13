const test=require('node:test'),assert=require('node:assert/strict'),game=require('./harness.cjs');
const adult="s.age=30;s.health=95;s.wealth=100;s.monthsRemaining=12;";
test('newborn care cannot select a career, an adult course or an answer',()=>{
 const {run}=game();
 assert.equal(run("availablePlans().map(a=>a.key).join()"),'care');
 assert.equal(run("runPlan('study-smith')"),false);
 assert.equal(run("s.pendingDecision={month:1};runPlan('care')"),false);
 assert.equal(run('s.monthsRemaining'),12);
});
test('quarterly work tracks months and experience once and preserves summary',()=>{
 const {run}=game();
 run(adult+"s.role=D.careers.find(r=>r.id==='smith').name;s.skills.craft=80;runPlan('job');load()");
 const months=run('12-s.monthsRemaining');
 assert.ok(months>0);
 for(const field of ['s.careerMonths.smith','s.experience.craft','careerProfile("smith").months','s.workplace.months'])assert.equal(run(field),months);
 assert.equal(run('s.planSelection'),'job');
 assert.ok(run('s.timeline[0].text').includes(months+' ay'));
});
test('education plan stops for the first evaluation and respects minimum age',()=>{
 const {run}=game();run("s.age=9;s.health=95");
 assert.equal(run("runPlan('study-smith')"),false);
 run("s.age=10;educationProfile('smith').months=5;runPlan('study-smith')");
 assert.equal(run("educationProfile('smith').evaluations"),1);
 assert.equal(run("educationProfile('smith').months"),6);
 assert.equal(run("s.monthsRemaining"),11);
});
test('plans cannot skip births or consume a following year',()=>{
 const {run}=game();
 run(adult+"s.partner=normalizeNPC({gender:'female',age:28,name:'Ada'});s.married=true;s.pregnancy={remaining:2};runPlan('daily')");
 assert.equal(run('s.children.length'),1);
 assert.equal(run('s.monthsRemaining'),10);
 run("s.monthsRemaining=1;runPlan('daily')");
 assert.equal(run('s.monthsRemaining'),0);
 assert.equal(run("runPlan('daily')"),false);
 assert.equal(run('s.age'),30);
});
test('an invalid delayed record cannot hide a second due decision in the same month',()=>{
 const {run}=game();
 run(adult+`s.friends=[normalizeNPC({id:'friend1',name:'Ay',age:29})];
 s.delayedEvents=['missing','reed_witness'].map(eventId=>({eventId,id:eventId,status:'pending',targetId:'friend1',payload:{dueSerial:lifeSerial()}}));
 runPlan('daily')`);
 assert.equal(run('s.delayedEvents[0].status'),'discarded');
 assert.equal(run('s.pendingEventId'),'reed_witness');
 assert.equal(run('s.monthsRemaining'),11);
 assert.equal(run("runPlan('daily')"),false);
});
test('stale tab cannot overwrite a newer save, explicit reload restores autosave',()=>{
 const {run,storage}=game(),raw=run("packed({...s,name:'Yeni'})");
 storage.set('yazgi_full_v1',raw);
 assert.equal(run('save()'),false);
 assert.equal(storage.get('yazgi_full_v1'),raw);
 assert.equal(run("$('saveConflict').hidden"),false);
 run("load()");assert.equal(run('s.name'),'Yeni');
 assert.equal(run('save()'),true);
 assert.equal(run("$('saveConflict').hidden"),true);
});
