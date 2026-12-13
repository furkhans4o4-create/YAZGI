// Local synthesis. A soft pentatonic plucked line, filtered wind and short action cues.
const defaults={music:24,ambient:22,effects:48,lang:'tr',resolution:'auto',motion:true};
let prefs={...defaults},audio,bus={},lastCue=0;
try{Object.assign(prefs,JSON.parse(localStorage.getItem('yazgi.options')||'{}'));}catch{}
function storeOptions(){
 try{localStorage.setItem('yazgi.options',JSON.stringify(prefs));}catch{}
 document.body.classList.toggle('still',!prefs.motion);
 for(const k of Object.keys(bus))bus[k].gain.setTargetAtTime(prefs[k]/100,audio.currentTime,.03);
}
function note(key,f,d,amp,t=0,type='sine',slide=1){
 if(!audio||document.hidden)return;
 const o=audio.createOscillator(),g=audio.createGain(),start=audio.currentTime+t;
 o.type=type;o.frequency.setValueAtTime(f,start);o.frequency.exponentialRampToValueAtTime(f*slide,start+d);
 g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(amp,start+.012);
 g.gain.exponentialRampToValueAtTime(.0001,start+d);
 o.connect(g).connect(bus[key]);o.start(start);o.stop(start+d+.01);
}
function cue(mode){
 if(!audio||performance.now()-lastCue<150)return;lastCue=performance.now();
 const motif={birth:[294,440,587],death:[196,147,98],marry:[330,392,494,660],win:[196,294,392],choice:[247,294],forge:[920,1380,1840],horse:[93,77,105,70],battle:[120,80,65],archery:[850],market:[523,392]};
 (motif[mode]||[292]).forEach((f,i)=>note('effects',f,mode==='death'?2:mode==='horse'?.14:.52,.12,i*(mode==='forge'?.005:.11),'triangle',mode==='archery'?.18:mode==='horse'?.45:1));
}
function startAudio(){
 if(!window.AudioContext)return;
 if(audio){if(audio.state==='suspended')audio.resume();return;}
 audio=new AudioContext();
 for(const name of ['music','ambient','effects']){bus[name]=audio.createGain();bus[name].gain.value=prefs[name]/100;bus[name].connect(audio.destination);}
 const b=audio.createBuffer(1,audio.sampleRate*5,audio.sampleRate),data=b.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),lfo=audio.createOscillator(),amp=audio.createGain();
 source.buffer=b;source.loop=true;filter.type='lowpass';filter.frequency.value=370;amp.gain.value=170;lfo.frequency.value=.09;
 lfo.connect(amp).connect(filter.frequency);lfo.start();source.connect(filter).connect(bus.ambient);source.start();
 let beat=0;
 const motifs=[[147,220,294,330,294,220,196,147],[196,247,294,392,330,294,220,196],[220,294,330,440,392,330,294,220]];
 setInterval(()=>{
  if(document.hidden)return;
  const scene=$('avatar')?.dataset.location;
  if(['1','3','6'].includes(scene)&&Math.random()<.36)note('ambient',120+Math.random()*260,.07,.044,0,'triangle',.35);
  if(scene==='4'&&Math.random()<.32)note('ambient',160+Math.random()*190,.55,.026,0,'triangle',1.25);
  if(beat%4===0)note('music',73.42,4,.095);
  if(beat%12<8){const f=motifs[Math.floor(beat/12)%3][beat%12];note('music',f,2,.13);note('music',f*2,1,.036,.016,'triangle');}
  beat++;
 },860);
 document.addEventListener('visibilitychange',()=>document.hidden?audio.suspend():audio.resume());
}
function actionCue(action){
 const id=String(action.id||'');
 if(action.kind==='work'&&s.role==='Demirci'||action.kind==='workshop')cue('forge');
 else if(id==='ok'||id==='archery')cue('archery');
 else if(id==='at'||id==='horse')cue('horse');
 else if(action.kind==='military')cue('battle');
 else if(action.kind==='marry')cue('marry');
 else if(id.includes('market'))cue('market');
}
