// R634. Independent exact derivative of the actual fixed-projection minimum
// four-pair bank roster. INPUT is the four predecessor output JSONL strings
// concatenated in their recorded order. Run with new Function("INPUT","console",raw)
// or an ordinary JavaScript engine providing INPUT. No geography oracle.
// Passing choice is only a sufficient marked recognition test for a supplied actual chart.
(function(){
const norm=s=>s.trim().split(/\n/).map(x=>JSON.parse(x));
const records=norm(INPUT), trees=records.filter(t=>t.rows), last=records.at(-1);
if(trees.length!==77||last.totals.configs!==129)throw Error("wrong predecessor roster");
const all=trees.flatMap(t=>t.rows.map((r,i)=>({c:t.code,p:t.p,r,i})));
const candidate=x=>x.r.types.filter(t=>t===2).length===1&&x.r.banks.every(b=>b.g<=1)&&x.r.edges.every(e=>e.rims<=2);
const nkey=(s,l)=>s+","+l;
function evaluate(x){
 const r=x.r, p=x.p, lv=r.labels, bankOf=new Map;
 const bankNs=r.banks.map((b,i)=>{
   const a=[...b.ext.map(F=>nkey(2*F+1,0)),...b.I.flatMap(c=>c.v.map(([s,l])=>nkey(s,l)))];
   for(const n of a){if(bankOf.has(n))throw Error("duplicate actual boundary node");bankOf.set(n,i)}
   return a
 });
 // External node copies are the high-side 0; the internal chart nodes
 // are exactly the side/copy labels archived for its actual cofrontier.
 const S=[],through=[];
 function add(s,i,t,j,k,sector,th=false){
   const a=nkey(s,i),b=nkey(t,j),u=bankOf.get(a),v=bankOf.get(b);
   if(u===undefined||v===undefined||u!==v)throw Error("bad marked seam");
   const id=S.length;S.push({id,a,b,bank:u,k,sector,th});
   if(th)through.push(S[id])
 }
 const eMap=new Map(r.edges.map((e,i)=>[e.F+","+e.i,{...e,id:i}]));
 let sq;
 p.forEach((pair,k)=>{
   const type=r.types[k], [A,F]=lv[pair[0][0]]===type?pair[0]:pair[0].slice().reverse(),
     [B,G]=lv[pair[1][0]]===type?pair[1]:pair[1].slice().reverse();
   const cf=type===2?3-r.q[k][0]:1,cg=type===2?3-r.q[k][1]:1;
   add(2*F+1,0,2*G+1,cg,k,"max");add(2*F+1,cf,2*G+1,0,k,"max");
   add(2*A+1,0,2*G,cg,k,"latAG");add(2*B+1,0,2*F,cf,k,"latBF");
   if(type===2){
     const [qf,qg]=r.q[k];
     add(2*A,1,2*B,1,k,"min",true);
     add(2*F+1,qf,2*G+1,qg,k,"max",true);
     add(2*A+1,1,2*G,qg,k,"latAG",true);
     add(2*B+1,1,2*F,qf,k,"latBF",true);
     // Genuine directed square I_A, t_G, −t_F, −I_B. All indices are
     // the distinct actual (F,copy i) indexes, not just original F.
     sq=[eMap.get(A+",1"),eMap.get(G+","+qg),eMap.get(F+","+qf),eMap.get(B+",1")]
   }
 });
 if(!sq||through.length!==4||sq.some(e=>!e))throw Error("bad square");
 const [e0,e1,e2,e3]=sq;
 if(e0.b!==e1.a||e1.b!==e2.b||e2.a!==e3.b||e3.a!==e0.a)throw Error("square orientation does not close");
 const bs=[e0.a,e0.b,e1.b,e2.a], sec=["min","latAG","max","latBF"], rims=sec.map(s=>through.find(e=>e.sector===s));
 if(rims.some((s,i)=>!s||s.bank!==bs[i]))throw Error("incorrect genuine quadrant seam");
 // Also verify the archived actual genera and every seam graph component.
 function connected(bank,omit=-1){
   const adj=new Map(bankNs[bank].map(v=>[v,[]]));
   for(const s of S)if(s.bank===bank&&s.id!==omit){adj.get(s.a).push(s.b);adj.get(s.b).push(s.a)}
   const vis=new Set([bankNs[bank][0]]),todo=[bankNs[bank][0]];
   for(let j=0;j<todo.length;j++)for(const w of adj.get(todo[j]))if(!vis.has(w)){vis.add(w);todo.push(w)}
   return vis.size===bankNs[bank].length
 }
 for(let i=0;i<bankNs.length;i++){
   const E=S.filter(s=>s.bank===i).length;
   if(!connected(i)||E-bankNs[i].length+1!==r.banks[i].g)throw Error("archived bank genus mismatch")
 }
 const opts=[];
 for(let a=0;a<2;a++){
   const merge=[a,a+2], cutoff=[1-a,3-a], pairs=a===0?[[0,1],[2,3]]:[[3,0],[1,2]];
   const pSizes=pairs.map(([i,j])=>sq[i].rims+sq[j].rims-2);
   const M=merge.map(i=>({bank:bs[i],g:r.banks[bs[i]].g,
     cofrontierPlanar:r.banks[bs[i]].I.every(c=>c.g===0),
     seam:rims[i],essential:connected(bs[i],rims[i].id)}));
   const pass=new Set(sq.map(e=>e.id)).size===4&&pSizes.every(s=>s>=1&&s<=2)&&
     new Set(M.map(z=>z.bank)).size===2&&M.some(z=>z.g===1)&&
     M.every(z=>z.g===0||(z.cofrontierPlanar&&z.essential));
   // Check the actual resulting graph-of-pieces incidence if a marked
   // smoothing choice passes: two old face-pairs become two new edges
   // with their cut-off sector opposite the newly merged bank.
   let after=null;
   if(pass){
     const [u,v]=M.map(z=>z.bank);const mm=i=>i===v?u:i;
     const oldRemoved=new Set(sq.map(e=>e.id));
     const kept=r.edges.map((e,i)=>({...e,id:i})).filter(e=>!oldRemoved.has(e.id))
       .map(e=>({old:e.id,a:mm(e.a),b:mm(e.b),rims:e.rims}));
     pairs.forEach(([i,j],k)=>{
       const q=(a===0?(k===0?1:3):(k===0?0:2));
       kept.push({joined:[sq[i].id,sq[j].id],a:mm(bs[q]),b:u,rims:pSizes[k]})
     });
     const verts=r.banks.map((b,i)=>i).filter(i=>i!==v);
     const adj=new Map(verts.map(i=>[i,[]]));
     for(const e of kept){adj.get(e.a).push(e.b);adj.get(e.b).push(e.a)}
     const seen=new Set([verts[0]]),todo=[verts[0]];
     for(let t=0;t<todo.length;t++)for(const w of adj.get(todo[t]))if(!seen.has(w)){seen.add(w);todo.push(w)}
     const genus=verts.map(i=>({bank:i,g:i===u?(M.every(z=>z.g===1)?1:0):r.banks[i].g}));
     if(seen.size!==verts.length||kept.length!==verts.length-1)throw Error("actual SC smoothing graph must be tree");
     after={vertices:verts,edges:kept,genus}
   }
   opts.push({merge,cutoff,pairs:pairs.map(([i,j])=>[sq[i].id,sq[j].id]),pSizes,M,pass,after});
 }
 return {code:x.c,row:x.i,labels:lv,types:r.types,q:r.q,
   square:sq.map(e=>[e.id,e.F,e.i,e.a,e.b,e.rims]),sectorBanks:bs,
   options:opts,pass:opts.some(o=>o.pass)}
}
const testRows=all.filter(candidate).map(evaluate), pass=new Set(testRows.filter(x=>x.pass).map(x=>x.code+"|"+x.row));
const recognized=trees.filter(t=>t.rows.every((r,i)=>r.recognized||pass.has(t.code+"|"+i)));
const old=trees.filter(t=>t.rows.every(r=>r.recognized));
console.log(JSON.stringify({kind:"strict-one-through",testRows}));
console.log(JSON.stringify({totalRows:all.length,totalOriginals:trees.length,testedRows:testRows.length,
 testedOriginals:new Set(testRows.map(x=>x.code)).size,passingRows:pass.size,passingChoices:testRows.reduce((s,x)=>s+x.options.filter(o=>o.pass).length,0),
 priorRecognizedRows:all.filter(x=>x.r.recognized).length,priorRecognizedOriginals:old.length,
 recognizedRows:all.filter(x=>x.r.recognized||pass.has(x.c+"|"+x.i)).length,recognizedOriginals:recognized.length,
 additionalOriginals:recognized.filter(t=>!old.includes(t)).map(t=>t.code),
 remainingRows:all.length-all.filter(x=>x.r.recognized||pass.has(x.c+"|"+x.i)).length,
 remainingOriginals:trees.length-recognized.length}));
})();