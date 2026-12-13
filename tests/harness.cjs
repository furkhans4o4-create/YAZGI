const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
function game(){
 const elements=new Map(),storage=new Map();let seed=42;
 const math=Object.create(Math);math.random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/2**32};
 const element=id=>{if(!elements.has(id))elements.set(id,{value:id==='gender'?'male':'',textContent:'',innerHTML:'',style:{},dataset:{},disabled:false,title:'',classList:{add(){},remove(){},toggle(){}},addEventListener(){},querySelectorAll(){return []},insertAdjacentHTML(_,x){this.innerHTML+=x},getBoundingClientRect(){return {left:0,width:500}},setPointerCapture(){},releasePointerCapture(){}});return elements.get(id)};
 const c={console,Math:math,Date,setTimeout,clearTimeout,alert(){throw Error('Unexpected popup')},document:{getElementById:element,querySelectorAll(){return []},querySelector(){return null},addEventListener(){}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}};c.window=c;vm.createContext(c);
 const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],c);for(const m of html.matchAll(/<script src="([^"]+)"\s*><\/script>/g))vm.runInContext(fs.readFileSync(path.join(__dirname,'..',m[1]),'utf8'),c);const run=code=>vm.runInContext(code,c);run('createLife()');return {run,storage};
}
module.exports=game
