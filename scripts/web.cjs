// Keep file:// and the original script ordering in development. Only emit game assets.
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto'),vm=require('node:vm');
process.chdir(path.join(__dirname,'..'));
const read=f=>fs.readFileSync(f,'utf8');
fs.mkdirSync('dist',{recursive:true});
function asset(name,ext,bytes){
 const hash=crypto.createHash('sha256').update(bytes).digest('hex').slice(0,14);
 const target=name+'-'+hash+'.'+ext;
 fs.writeFileSync(path.join('dist',target),bytes);
 return target;
}
let html=read('index.html');
const tags=[...html.matchAll(/<script src="([a-zA-Z0-9_.-]+\.js)"><\/script>/g)];
if(!tags.length||tags.at(-1)[1]!=='systems.js')throw Error('Unexpected script order');
const block=html.slice(tags[0].index,tags.at(-1).index+tags.at(-1)[0].length);
if(block.replace(/<script src="[^"]+"><\/script>/g,'').trim())throw Error('Interleaved script blocks');
const js=tags.map(([,file])=>read(file)).join('\n;\n');
new vm.Script(js);
const bundle=asset('yazgi','js',js);
const css=read('steppe.css').replace(/url\(art\/([\w-]+)\.webp\)/g,(_,name)=>
 'url('+asset(name,'webp',fs.readFileSync('art/'+name+'.webp'))+')');
html=html.replace(block,'<script src="'+bundle+'"></script>').replace('href="steppe.css"','href="'+asset('steppe','css',css)+'"');
fs.writeFileSync('dist/index.html',html);
console.log(tags.length+' scripts → '+bundle);
