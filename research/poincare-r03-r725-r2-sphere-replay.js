// Exact R725 replay. Run: node research/poincare-r03-r725-r2-sphere-replay.js
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const here=__dirname,read=n=>fs.readFileSync(path.join(here,n),"utf8");
const stem="atg-seat2-r725-r2-sphere-",t="poincare-r03-r725-two-cap-torus-native-ribbon-canonical-register-";
for(const k of ["A","B"]){const result=new Function(read(t+k+"-source.js"))();assert.equal(JSON.stringify(result),read(t+k+"-raw.json"));console.log("T10",k,"exact");}
for(const kind of ["joint","cap-decoder"]){const manifest=JSON.parse(read(stem+kind+"-manifest.txt"));for(const [n,size] of Object.entries(manifest))assert.equal(Buffer.byteLength(read(n)),size,n);}
const files=fs.readdirSync(here),parts=prefix=>files.filter(n=>n.startsWith(prefix)&&/\d\d\.txt$/.test(n)).sort().map(read).join("");
const D={},X={};
for(const k of ["a","b"]){
 const src=read(stem+"joint-"+k+"-source.txt"), input=JSON.parse(read(stem+"joint-"+k+"-input.txt"));
 D[k]=new Function("input",src)(input);
 for(const f of ["source","groups","comp","cache","result"])assert.equal(JSON.stringify(D[k][f]),parts(stem+"joint-"+k+"-"+f+"-"),k+":"+f);
 X[k]=new Function("D","variant",read(stem+"cap-decoder-source.txt"))(D[k],k.toUpperCase());
 assert.equal(JSON.stringify(X[k]),parts(stem+"cap-decoder-"+k+"-"),k+":decoder");
 const Z=new Function("D","X","variant",read(stem+"moving-bridge-source.txt"))(D[k],X[k],k.toUpperCase());
 assert.equal(JSON.stringify(Z),read(stem+"moving-bridge-"+k+".txt"),k+":bridge");
 console.log("Joint, cap decoder, moving bridge",k,"exact");
}
