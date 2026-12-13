// The simulator owns local progress. A platform client can register after initialization.
const known=new Set(['adult','military','captive','free','family','parent','heir','rich','bey','old','trained','reconciled']);
let platform=null;
exports.attach=adapter=>{platform=adapter};
exports.unlock=id=>{
 if(!known.has(id)||!platform)return false;
 try{return platform.unlock('YAZGI_'+id.toUpperCase());}catch{return false;}
};
