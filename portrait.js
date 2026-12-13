// Integer-coordinate drawing on separate transparent sprite layers.
function drawHero(){
 const v=characterVisualLoadout(),a=ensureAppearance();
 const scene=['Elçi','Boy Beyi','Bitigçi'].includes(s.role)&&v.pose==='idle'?5:
  s.age<2?6:({camp:1,forest:2,forge:3,market:4,sickroom:6,captivity:6,battlefield:7,stable:1,memorial:1})[v.scene]??0;
 const avatar=$('avatar');
 avatar.style.backgroundPosition=(scene%2)*100+'% '+(Math.floor(scene/2)*100/3)+'%';
 avatar.dataset.location=scene;
 avatar.innerHTML='';
 const female=s.gender==='female',baby=s.age<3,young=s.age<14;
 const ink='#211831',shade='#754439',light='#ffda9d',skin=({light:'#efb581',wheat:'#d99061',tan:'#c17b52',deep:'#98553b'})[a.skin];
 const hair=appearanceGreyLevel()>57?'#cec4aa':({black:'#241d28',brown:'#553139',auburn:'#903e24',lightbrown:'#936039'})[a.hairColor]||'#392934';
 const coat=baby?'#e9d7bc':v.costume.base,gold=s.wealth>70?'#ffcb59':v.costume.trim;
 const scale=baby?.68:young?.82:1;
 let ctx;
 function layer(id){
  const el=document.createElement('canvas');el.width=64;el.height=64;el.dataset.layer=id;
  el.style.width=el.style.height=(Math.round(164*scale))+'px';avatar.appendChild(el);ctx=el.getContext('2d');
 }
 function box(c,x,y,w=1,h=1){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
 function stroke(c,x,y,X,Y,w=1){
  const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);
  for(let i=0;i<=n;i++)box(c,Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),w,w);
 }
 function oval(c,x,y,w,h){for(let j=-h;j<=h;j++){const dx=Math.round(w*Math.sqrt(1-j*j/(h*h)));box(c,x-dx,y+j,dx*2+1,1);}}
 layer('silhouette');
 if(!baby&&v.visibleEquipment&&v.slots.weapon){
  stroke(ink,6,13,25,54,4);stroke('#a76c37',7,13,26,54,2);stroke(gold,5,24,17,19,2);
 }
 oval(ink,31,23,14,16);
 if(!baby&&(['long','braid','shoulder'].includes(a.hair)||female))box(hair,17,24,28,24);
 layer('robe');
 const width=baby?17:female?22:26;
 oval(ink,32,63,width,23);oval(coat,32,63,width-2,21);
 box(shade,26,32,12,14);box(skin,29,36,8,9);
 for(let j=0;j<11;j++){box('#00000028',32-width+2,56+j,Math.min(j+2,10),1);box('#ffffff20',43,46+j,Math.min(j,6),1);}
 stroke(ink,22,42,37,56,5);stroke(gold,23,42,37,56,3);
 stroke(ink,39,41,20,63,5);stroke(gold,40,41,21,63,3);stroke('#fff2ba',40,41,21,63);
 if(!baby&&v.visibleEquipment&&v.slots.body==='armor'){
  layer('armor');
  for(let j=0;j<4;j++)for(let i=0;i<7;i++){let x=12+i*6,y=49+j*5;box(ink,x,y,6,5);box('#677282',x,y,5,4);box('#c2c4ba',x,y,5);box(gold,x+2,y+2);}
 }
 layer('face');
 oval(shade,32,26,12,14);oval(skin,33,25,11,14);box(skin,19,26,3,5);
 box('#b2664a',22,23,3,10);box('#b2664a',25,32,2,3);box(light,41,21,2,5);
 if(!baby){stroke(hair,25,23,31,24,2);stroke(hair,37,24,42,23,2);}
 for(const x of [29,39]){box(ink,x-2,27,5);if(s.alive){box(ink,x,27,2,young?3:2);box('#fff6d1',x,27);}}
 box(shade,35,31,2);box(light,35,29);box(shade,32,34,5);box(light,33,35,3);
 if(appearanceScarCount()){stroke('#984139',25,26,29,33);stroke('#ffc697',26,27,30,34);}
 if(s.age>=55){box(shade,24,29,3);box(shade,41,30,2);box(shade,31,20,7);}
 layer('hair');
 if(a.hair!=='shaved'||baby){
  oval(hair,31,15,13,7);box(hair,19,16,5,11);
  stroke(hair,23,23,31,15,3);stroke(hair,34,14,43,20,2);
  for(let i=0;i<4;i++)stroke(appearanceGreyLevel()>25?'#a49a8a':'#ffffff24',21+i*3,17,26+i*3,12);
 }
 if(!female&&s.age>=18&&(a.beard!=='none'||s.age>=50)){
  stroke(hair,25,32,31,39,3);stroke(hair,31,39,41,34,3);box(hair,31,39,6,4);box(hair,30,33,9);
 }
 if(female&&!baby||a.hair==='braid'){
  for(let i=0;i<6;i++){oval(hair,20+i%2,33+4*i,3,3);box('#ffffff38',19+i%2,32+i*4,2);}
  box(gold,18,52,5,2);box(gold,20,30,2,4);
 }
 if(v.headwear!=='none'&&!baby){
  layer('headdress');oval(ink,31,13,14,10);oval(v.headwear==='war'?'#758491':coat,31,13,13,9);
  box(ink,15,14,32,7);box(gold,16,15,30,4);box('#fff0b2',17,16,29);
  box(ink,29,14,6,6);box('#38a8aa',30,15,4,4);
 }
 if(!s.alive)avatar.style.filter='grayscale(1)';
 else avatar.style.filter='';
 const preview=document.querySelector('.appearancePreview');
 if(preview){preview.innerHTML='';const copy=avatar.cloneNode(true);copy.removeAttribute('id');copy.querySelectorAll('canvas').forEach((c,i)=>c.getContext('2d').drawImage(avatar.children[i],0,0));preview.append(copy);}
}
