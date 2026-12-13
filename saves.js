// Save envelope has an independent format version. State v94 remains readable.
const AUTO='yazgi_full_v1',SLOTS=[AUTO,'yazgi_slot_1','yazgi_slot_2','yazgi_slot_3'];
function fingerprint(raw){
 let h=2166136261;
 for(let i=0;i<raw.length;i++)h=Math.imul(h^raw.charCodeAt(i),16777619);
 return (h>>>0).toString(16);
}
function packed(x){
 const raw=JSON.stringify(x);
 return JSON.stringify({format:'YAZGI',schema:2,at:Date.now(),checksum:fingerprint(raw),state:x});
}
function unpack(raw){
 if(!raw||raw.length>16000000)throw Error('Kayıt boş ya da boyut sınırını aşıyor.');
 const obj=JSON.parse(raw);
 if(obj?.format==='YAZGI'&&(obj.schema!==2||fingerprint(JSON.stringify(obj.state))!==obj.checksum))throw Error('Kayıt doğrulaması başarısız.');
 const x=obj?.format==='YAZGI'?obj.state:obj;
 if(!x||!Object.hasOwn(D.realms,x.realm)||!Number.isInteger(x.age)||x.age<0||!Number.isInteger(x.year)||x.version>SAVE_VERSION||
  typeof x.name!=='string'||!['male','female'].includes(x.gender))throw Error('Uyumsuz kayıt.');
 return {state:x,at:obj.at||0};
}
function readSlot(key){
 try{return unpack(localStorage.getItem(key));}catch{return null;}
}
function writeSlot(key,raw){
 if(!SLOTS.includes(key))throw Error('Geçersiz yuva.');
 const prev=localStorage.getItem(key);
 if(prev&&prev!==raw&&readSlot(key))localStorage.setItem(key+'.bak',prev);
 localStorage.setItem(key,raw);
}
// Detect stale tabs even if their storage event has not yet arrived.
let lastAuto=null;
function externalSave(raw){
 const changed=raw!==lastAuto;
 $('saveConflict').hidden=!changed;
 return changed;
}
if(document.body)window.addEventListener('storage',event=>{
 if(event.key===AUTO||event.key===null)externalSave(localStorage.getItem(AUTO));
});
function save(){
 if(!s)return;
 try{
  if(externalSave(localStorage.getItem(AUTO)))return false;
  const raw=packed(s);
  writeSlot(AUTO,raw);lastAuto=raw;return true;
 }
 catch{notice('Otomatik kayıt yapılamadı. Kayıtlar ekranından dosyaya aktar.');return false;}
}
function legacySnapshot(raw){
 if(!localStorage.getItem('yazgi_legacy'))localStorage.setItem('yazgi_legacy',raw);
 for(let v=37;v<=94;v++)if(!localStorage.getItem('yazgi_before_v'+v))localStorage.setItem('yazgi_before_v'+v,'@yazgi_legacy');
}
function restore(raw){
 const old=s;
 try{
  const {state:x}=unpack(raw);
  if(x.version!==SAVE_VERSION||!JSON.parse(raw).format)legacySnapshot(raw);
  clearTransient();s=migrateState(x);
  if(!realmActiveAt(s.realm,s.year+s.age))changeRule();
  render();$('newModal').classList.remove('show');$('heirModal').classList.remove('show');
  activateLifeTab();if(!s.alive)showHeirModal();
  return true;
 }catch(error){s=old;if(old)render();return false;}
}
function load(){
 try{
  const raw=localStorage.getItem(AUTO);lastAuto=raw;externalSave(raw);if(!raw)return;
  if(restore(raw))return;
  const backup=localStorage.getItem(AUTO+'.bak');
  if(backup&&restore(backup)){notice('Otomatik kayıt bozuk. Önceki yedek açıldı.');return;}
  notice('Kayıt okunamadı. Kayıtlar ekranından bir yedek seç.');
 }catch{notice('Depolama alanı kullanılamıyor.');}
}
function safeImport(raw){
 const {state}=unpack(raw);
 // Imported saves are data, including the old HTML-formatted chronicle.
 function inspect(node,depth=0){
  if(depth>90)throw Error('Kayıt yapısı geçersiz.');
  if(typeof node==='string'){
   return node.replace(/<\/?(?:b|i)>/gi,'').replaceAll('<','‹').replaceAll('>','›').replaceAll('"','”').replaceAll("'",'’').replaceAll('\\','∖');
  }
  if(node&&typeof node==='object')for(const k of Object.keys(node)){
   if(['__proto__','constructor','prototype'].includes(k)||/[<>"'&\\]/.test(k))throw Error('Geçersiz alan.');
   node[k]=inspect(node[k],depth+1);
  }
  return node;
 }
 return packed(inspect(state));
}
function savePanel(msg=''){
 const rows=SLOTS.map((key,i)=>{
  const rec=readSlot(key),x=rec?.state,bak=readSlot(key+'.bak');
  return '<section><strong>'+(i?'Yuva '+i:'Otomatik')+'</strong><p>'+(x?safeText(x.name)+' · '+x.age+' yaş · '+x.legacy?.generation+'. nesil · '+(x.year+x.age)+'<br>'+new Date(rec.at).toLocaleString('tr-TR'):localStorage.getItem(key)?'Bozuk kayıt':'Boş')+'</p>'+
  (s&&i?'<button onclick="manualSave('+i+')">Kaydet</button>':'')+(rec?'<button onclick="openSlot('+i+')">Yükle</button>':'')+
  (bak?'<button onclick="openSlot('+i+',true)">Yedeği aç · '+safeText(bak.state.name)+'</button>':'')+'</section>';
 }).join('');
 showPanel('Kayıtlar','<p role="status">'+safeText(msg)+'</p><div class="slots">'+rows+'</div>'+
 (s?'<button onclick="exportLife()">Bu yaşamı dışa aktar</button>':'')+
 '<label class="fileButton">Dosyadan içe aktar<input hidden type="file" accept=".json" onchange="importLife(this.files[0])"></label>');
}
function manualSave(i){
 try{if(readSlot(SLOTS[i])&&!confirm('Bu yuvanın önceki kaydı yedeğe taşınsın mı?'))return;
 writeSlot(SLOTS[i],packed(s));savePanel('Kaydedildi.');}catch{savePanel('Yazılamadı. Dosyaya aktararak yedekleyebilirsin.');}
}
function openSlot(i,backup=false){
 const raw=localStorage.getItem(SLOTS[i]+(backup?'.bak':''));
 if(!restore(raw))return savePanel('Bu kayıt açılamadı.');
 if(i===0&&!backup){lastAuto=raw;externalSave(raw);}
 resumeGame();
}
function resumeGame(){
 $('panel').close();document.body.classList.remove('hub-visible');$('yazgiHub').setAttribute('aria-hidden','true');
}
function exportLife(){
 const url=URL.createObjectURL(new Blob([packed(s)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='Yazgi-'+s.legacy.generation+'-'+(s.year+s.age)+'.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function importLife(file){
 if(!file)return;
 try{
  if(file.size>16000000||!restore(safeImport(await file.text())))throw Error();
  resumeGame();notice('Dosya açıldı. İlk eylemde otomatik kaydedilecek.');
 }catch{savePanel('Dosya bozuk veya uyumsuz. Mevcut yaşam korunuyor.');}
}
