const words={
 tr:['Devam et','Yeni hayat','Kayıtlar','Ayarlar','Müzik','Ortam','Efektler','Tam ekran','Pencere','Hareket','Dil','Menü dili','Kapat','Bozkırda bir ömür'],
 en:['Continue','New life','Saves','Settings','Music','Ambience','Effects','Fullscreen','Windowed','Motion','Language','Menu language','Close','A life on the steppe']
};
function tr(i){return (words[prefs.lang]||words.tr)[i];}
function translateShell(){
 document.querySelectorAll('[data-word]').forEach(e=>e.textContent=tr(+e.dataset.word));
 $('hubPlay').disabled=!s;
 $('resumeInfo').textContent=s?[s.name,s.age,s.place,s.year+s.age].join(' · '):'';
}
function showPanel(title,html){
 $('panelTitle').textContent=title;$('panelBody').innerHTML=html;
 if(!$('panel').open)$('panel').showModal();
}
function setScreen(full){
 if(window.desktop)return desktop.screen(full,prefs.resolution);
 if(full&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>notice('Tam ekran kullanılamadı.'));
 if(!full&&document.fullscreenElement)document.exitFullscreen();
}
function settings(){
 showPanel(tr(3),['music','ambient','effects'].map((key,i)=>'<label>'+tr(i+4)+'<input type="range" min="0" max="100" value="'+prefs[key]+'" oninput="prefs.'+key+'=Number(this.value);storeOptions();this.nextSibling.value=this.value"><output>'+prefs[key]+'</output></label>').join('')+
 '<label>'+tr(9)+'<input type="checkbox" '+(prefs.motion?'checked':'')+' onchange="prefs.motion=this.checked;storeOptions()"></label>'+
 '<label>'+tr(11)+'<select onchange="prefs.lang=this.value;storeOptions();translateShell();settings()"><option value="tr">Türkçe</option><option value="en" '+(prefs.lang==='en'?'selected':'')+'>English</option></select></label>'+
 (window.desktop?'<label>Çözünürlük<select onchange="prefs.resolution=this.value;storeOptions();setScreen(false)">'+['auto','1280x720','1600x900','1920x1080','2560x1440'].map(x=>'<option '+(x===prefs.resolution?'selected':'')+'>'+x+'</option>').join('')+'</select></label>':'')+
 '<button onclick="setScreen(true)">'+tr(7)+'</button><button onclick="setScreen(false)">'+tr(8)+'</button>'+
 '<p>'+(prefs.lang==='en'?'Story and simulation text are in Turkish.':'Oyun ve hikâye dili Türkçe.')+'</p>');
}
const geography={'Ötüken':[70,51],'Orhun Vadisi':[78,62],'Selenge':[80,26],'Tola Irmağı':[90,48],'Altaylar':[50,32],'İli Vadisi':[34,56],'Yedisu':[27,40],Suyab:[20,63],Talas:[11,50],'Çu Vadisi':[16,76],Fergana:[8,89],'Ordu-Balık':[81,39],Turfan:[54,85],Beşbalık:[45,69]};
function worldMap(){
 const ds=migrationDestinations(),points=[{realm:s.realm,place:s.place},...ds];
 showPanel('Göç yolları · '+(s.year+s.age),'<div class="map">'+points.map((p,i)=>{
  const [x,y]=geography[p.place]||[50,50];
  return '<button style="left:'+x+'%;top:'+y+'%" '+(!i?'class="here" disabled':'onclick="routeInfo('+(i-1)+')"')+'>'+safeText(p.place)+'</button>';
 }).join('')+'</div><p>Şematik harita · '+safeText(s.realm)+' · '+safeText(s.place)+'</p><div id="routeInfo">Bir yer seçerek yol masrafını ve göç koşullarını görebilirsin.</div>');
}
function routeInfo(i){
 const d=migrationDestinations()[i];if(!d)return;
 $('routeInfo').innerHTML='<h3>'+safeText(d.place)+' · '+safeText(d.realm)+'</h3>'+['alone','household','kin'].map((m,j)=>{
  const issue=migrationIssue(d.realm,d.place,m);
  return '<p><button '+(issue?'disabled':'')+' onclick="depart('+i+','+j+')">'+['Tek başına','Hanenle','Akrabalarınla'][j]+' · '+migrationCost(d,m)+' servet</button> '+(issue?safeText(issue):'Yol riski %'+Math.round(migrationRisk(d,m)*100))+'</p>';
 }).join('');
}
function depart(i,j){
 const d=migrationDestinations()[i];if(d&&migrateTo(d.realm,d.place,['alone','household','kin'][j]))$('panel').close();
}
function refreshScene(){
 drawHero();translateShell();renderPlan();
 const ready=s.monthsRemaining;
 $('season').textContent=ready?Math.min(3,ready)+' ay ilerle':'Yeni yıl';
 $('season').title='Sağlığın elverirse mesleğini sürdür. Önemli gelişmelerde dur.';
 $('ageBtn').textContent=ready?'Yılı tamamla':'Yeni yıl';
 $('season').hidden=!ready;
 $('monthRights').textContent=ready+' ay kaldı';
 $('quickActions').hidden=s.age<5;
 $('status').textContent=statusText();
 const stages=s.age<5?'İlk yıllar':s.age<12?'Çocukluk':s.age<18?'Gençlik':s.age<50?'Yetişkinlik':'Tecrübe';
 const pending=s.pregnancy?'Doğuma '+s.pregnancy.remaining+' ay':(s.postpartum||s.partner?.postpartum)?'Doğum sonrası bakım':s.role||stages;
 $('focus').textContent=pending;
 const left=$('lifeCare');
 const details=document.createElement('details');details.open=s.health<45||!!s.ailments.length||s.captive||s.exile;
 details.innerHTML='<summary>Sağlık ve bakım</summary>';
 for(const item of [...left.children])if(!item.matches('.grid2,.note,.sectionTitle'))details.append(item);
 left.append(details);
 if(s.origins)$('tab-soy').insertAdjacentHTML('afterbegin','<article class="card"><h3>Devraldığın yaşam · '+safeText(s.origins.role)+'</h3>'+s.origins.memories.slice(0,4).map(m=>'<p>'+safeText(m.text||m.note||m.kind)+'</p>').join('')+'</article>');
 for(const name of ['aile','gorev','varlik','tore','soy','faaliyet','yetisme']){
  const tab=$('tab-'+name);
  for(const item of [...tab.children]){
   if(!item.matches('div.card,section.card')||item.children.length<4||!item.firstElementChild?.matches('h3,h4'))continue;
   const box=document.createElement('details'),title=document.createElement('summary');
   title.textContent=item.firstElementChild.textContent;box.append(title);item.before(box);item.firstElementChild.remove();box.append(item);
  }
 }
}
function bootShell(){
 if(!document.body)return;
 storeOptions();translateShell();if(window.desktop&&prefs.resolution!=='auto')setScreen(false);document.addEventListener('pointerdown',startAudio);document.addEventListener('keydown',startAudio);
 document.addEventListener('keydown',e=>{if(e.key==='F11'){e.preventDefault();setScreen(window.desktop?'toggle':!document.fullscreenElement);}});
 if(!s&&new URLSearchParams(location.search).has('play'))openNew();
}
