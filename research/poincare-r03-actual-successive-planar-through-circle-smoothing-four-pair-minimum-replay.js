// R634 exact sufficient recognition search. Input INPUT is concatenated four
// marked-bank JSONL archive strings of the prior four-pair fixed-p minimum census.
// No realization or obstruction from unsuccessful search is asserted.
(function(){
const archive=INPUT.trim().split(/\n/).map(JSON.parse), rows=archive.slice(0,-1), old=archive.at(-1).totals;
if(rows.length!==77||old.configs!==129)throw Error("incorrect predecessor archive");
const all=rows.flatMap(t=>t.rows.map((r,i)=>({code:t.code,p:t.p,r,i})));
function build(x){
 const r=x.r,p=x.p,lv=r.labels,ns=[],keyMap=new Map,bOf=[];
 function addNode(s,l,b,external){let k=s+","+l;if(keyMap.has(k))throw Error("duplicate actual side node");keyMap.set(k,ns.length);bOf.push(b);ns.push({s,l,b,external});}
 r.banks.forEach((b,i)=>{
   b.ext.forEach(F=>addNode(2*F+1,0,i,true));
   b.I.forEach(c=>c.v.forEach(([s,l])=>addNode(s,l,i,false)))
 });
 const node=(s,l)=>keyMap.get(s+","+l);
 const E=r.edges.map((e,i)=>({...e,id:i,lo:node(2*e.F,e.i),hi:node(2*e.F+1,e.i)})),
   emap=new Map(E.map(e=>[e.F+","+e.i,e]));
 if(E.some(e=>e.lo===undefined||e.hi===undefined||bOf[e.lo]!==e.a||bOf[e.hi]!==e.b))throw Error("bad archived face edge");
 const seams=[],J=[];
 function add(s,i,t,j,k,sector,th=false){
  const a=node(s,i),b=node(t,j);
  if(a===undefined||b===undefined||bOf[a]!==bOf[b])throw Error("unmatched genuine seam");
  const id=seams.length;seams.push({id,a,b,k,sector,th});return id
 }
 p.forEach((pair,k)=>{
  const type=r.types[k], [A,F]=lv[pair[0][0]]===type?pair[0]:pair[0].slice().reverse(),
    [B,G]=lv[pair[1][0]]===type?pair[1]:pair[1].slice().reverse();
  const cf=type===2?3-r.q[k][0]:1,cg=type===2?3-r.q[k][1]:1;
  add(2*F+1,0,2*G+1,cg,k,"max");add(2*F+1,cf,2*G+1,0,k,"max");
  add(2*A+1,0,2*G,cg,k,"latAG");add(2*B+1,0,2*F,cf,k,"latBF");
  if(type===2){
   const [qf,qg]=r.q[k];
   const min=add(2*A,1,2*B,1,k,"min",true), max=add(2*F+1,qf,2*G+1,qg,k,"max",true),
     latAG=add(2*A+1,1,2*G,qg,k,"latAG",true),latBF=add(2*B+1,1,2*F,qf,k,"latBF",true);
   const es=[emap.get(A+",1"),emap.get(G+","+qg),emap.get(F+","+qf),emap.get(B+",1")];
   if(es.some(e=>!e))throw Error("missing marked face in true square");
   const rays=es.map((e,i)=>({face:e.id,start:i<=1?e.lo:e.hi,end:i<=1?e.hi:e.lo}));
   const rims=[min,latAG,max,latBF];
   if(rays.some((a,i)=>{const s=seams[rims[i]],b=rays[(i+3)%4].end;return !((s.a===a.start&&s.b===b)||(s.b===a.start&&s.a===b))}))
      throw Error("true cyclic square/rim order mismatch");
   J.push({k,rays,rims});
  }
 });
 const extRims=lv.map((_,i)=>p.flat().filter(e=>e.includes(i)).length);
 const init={np:ns.map((_,i)=>i),bp:r.banks.map((_,i)=>i),fp:E.map((_,i)=>i),g:r.banks.map(b=>b.g),rim:E.map(e=>e.rims),done:[]};
 return {x,ns,bOf,E,seams,J,init,extRims}
}
function partitionJoin(arr,a,b){
 const rep=Math.min(arr[a],arr[b]),other=Math.max(arr[a],arr[b]);
 return arr.map(x=>x===other?rep:x)
}
function components(nodes,edges){
 const adj=new Map(nodes.map(n=>[n,[]]));for(const s of edges){adj.get(s.u).push(s.v);adj.get(s.v).push(s.u)}
 const vis=new Set,parts=[];
 for(const n of nodes)if(!vis.has(n)){const q=[n];vis.add(n);for(let i=0;i<q.length;i++)for(const w of adj.get(q[i]))if(!vis.has(w)){vis.add(w);q.push(w)}parts.push(q)}
 return parts
}
function view(m,st){
 const bankOf=n=>st.bp[m.bOf[n]],nodePart=n=>st.np[n],facePart=e=>st.fp[e];
 const nodeSet=[...new Set(st.np)],bankSet=[...new Set(st.bp)],faceSet=[...new Set(st.fp)],
   active=m.seams.filter(s=>!(s.th&&st.done.includes(s.k))).map(s=>({...s,u:nodePart(s.a),v:nodePart(s.b),bank:bankOf(s.a)}));
 const nb=new Map,ext=new Map,faceSides=new Map,deg=new Map(nodeSet.map(i=>[i,0]));
 for(let i=0;i<m.ns.length;i++){
  const n=nodePart(i),b=bankOf(i),e=m.ns[i].external;
  if(nb.has(n)&&(nb.get(n)!==b||ext.get(n)!==e))return null;
  nb.set(n,b);ext.set(n,e)
 }
 for(const s of active){
  if(nb.get(s.u)!==nb.get(s.v)||nb.get(s.u)!==s.bank)return null;
  deg.set(s.u,deg.get(s.u)+1);deg.set(s.v,deg.get(s.v)+1)
 }
 for(const f of faceSet)faceSides.set(f,new Set);
 for(const e of m.E){const fs=faceSides.get(facePart(e.id));fs.add(nodePart(e.lo));fs.add(nodePart(e.hi))}
 const claimed=new Set;
 for(const f of faceSet){
  const fs=faceSides.get(f);if(fs.size!==2)return null;
  for(const n of fs){if(ext.get(n)||claimed.has(n)||deg.get(n)!==st.rim[f])return null;claimed.add(n)}
 }
 if(nodeSet.some(n=>!ext.get(n)&&!claimed.has(n)))return null;
 for(let i=0;i<m.ns.length;i++)if(m.ns[i].external){
   if(nodePart(i)!==i||deg.get(i)!==m.extRims[m.ns[i].s>>1])return null
 }
 const banks=new Map;
 for(const b of bankSet){
  const ns=nodeSet.filter(n=>nb.get(n)===b),ss=active.filter(s=>s.bank===b);
  if(!ns.length||components(ns,ss).length!==1||ss.length-ns.length+1!==st.g[b])return null;
  const ins=ns.filter(n=>!ext.get(n)),inset=new Set(ins),ie=ss.filter(s=>inset.has(s.u)&&inset.has(s.v));
  const ic=components(ins,ie).map(c=>{const cset=new Set(c);return {
    g:ie.filter(s=>cset.has(s.u)&&cset.has(s.v)).length-c.length+1,
    b:ss.filter(s=>cset.has(s.u)!==cset.has(s.v)).length,nodes:c}});
  banks.set(b,{g:st.g[b],ns,ss,ic,planar:ic.every(c=>c.g===0)})
 }
 const fs=faceSet.map(f=>({id:f,rims:st.rim[f],banks:[...faceSides.get(f)].map(n=>nb.get(n)),nodes:[...faceSides.get(f)]}));
 return {bankOf,nodePart,facePart,active,banks,fs}
}
function finish(m,st,v){
 const verts=[...v.banks.keys()],edges=v.fs.map(e=>({u:e.banks[0],v:e.banks[1]}));
 if(components(verts,edges).length!==1||edges.length!==verts.length-1)return null;
 // Independent necessary disk-cut Euler/rank check for the genuine final
 // planar tree. This is a consistency test; a failed search proves nothing.
 const ed=v.fs.filter(e=>e.rims!==1),parts=components(verts,ed.map(e=>({u:e.banks[0],v:e.banks[1]}))),cc=[];
 for(const c of parts){
  const cset=new Set(c),ce=ed.filter(e=>cset.has(e.banks[0])&&cset.has(e.banks[1]));
  if(ce.some(e=>e.rims<2))return null;
  const extra=ce.reduce((s,e)=>s+e.rims-2,0),g0=c.filter(b=>v.banks.get(b).g===0).length;
  if(extra!==1-g0)return null;
  cc.push({banks:c,faces:ce.map(e=>e.id),g0,extra})
 }
 return cc
}
function run(x){
 const m=build(x), start=view(m,m.init);if(!start)throw Error("invalid initial boundary graph");
 const counts={attempts:0,valid:0,complete:0,invalidUpdate:0,terminalMismatch:0};let witness=null;
 function dfs(st,path){
  const v=view(m,st);if(!v)throw Error("invalid retained state");
  if(st.done.length===m.J.length){
    const cc=finish(m,st,v);
    if(cc){counts.complete++;if(!witness)witness={steps:path,finalBanks:[...v.banks].map(([b,z])=>[b,z.g]),finalFaces:v.fs,finalDiskCutComponents:cc}}
    else counts.terminalMismatch++;
    return
  }
  for(const j of m.J.filter(j=>!st.done.includes(j.k))){
    const rs=j.rays.map(a=>({...a,f:v.facePart(a.face),s:v.nodePart(a.start),e:v.nodePart(a.end)}));
    if(new Set(rs.map(a=>a.f)).size!==4)continue;
    const bs=rs.map(a=>v.bankOf(a.start)),rimEdges=j.rims.map(id=>v.active.find(s=>s.id===id));
    if(rimEdges.some((s,i)=>!s||s.bank!==bs[i]))throw Error("retained actual rim index mismatch");
    for(let a=0;a<2;a++){
      counts.attempts++;
      const merge=[a,a+2],pairs=a===0?[[0,1],[2,3]]:[[3,0],[1,2]],mids=merge.map(i=>bs[i]),
        pg=pairs.map(([i,k])=>st.rim[rs[i].f]+st.rim[rs[k].f]-2);
      if(new Set(mids).size!==2||pg.some(z=>z<1)||!mids.some(b=>v.banks.get(b).g===1))continue;
      const marker=merge.map(i=>{const b=bs[i],z=v.banks.get(b),rim=rimEdges[i];return {
        b,g:z.g,planar:z.planar,rim:rim.id,essential:components(z.ns,z.ss.filter(s=>s.id!==rim.id)).length===1}});
      if(marker.some(z=>z.g===1&&(!z.planar||!z.essential)))continue;
      const ns={np:st.np.slice(),bp:st.bp.slice(),fp:st.fp.slice(),g:st.g.slice(),rim:st.rim.slice(),done:[...st.done,j.k]};
      const [b0,b1]=mids,bmin=Math.min(b0,b1);ns.bp=partitionJoin(ns.bp,b0,b1);ns.g[bmin]=st.g[b0]+st.g[b1]-1;
      const pairMarks=[];
      for(let k=0;k<2;k++){
        const [i,jj]=pairs[k],u=rs[i],w=rs[jj],fmin=Math.min(u.f,w.f);
        pairMarks.push({faceIds:[u.f,w.f],cutoffNodes:[u.e,w.s],mergedNodes:[u.s,w.e],rims:pg[k]});
        ns.fp=partitionJoin(ns.fp,u.f,w.f);ns.rim[fmin]=pg[k];
        ns.np=partitionJoin(ns.np,u.end,w.start);ns.np=partitionJoin(ns.np,u.start,w.end)
      }
      const av=view(m,ns);if(!av){counts.invalidUpdate++;continue}
      counts.valid++;
      dfs(ns,[...path,{circle:j.k,merge,bankIds:mids,marker,paired:pairMarks,
        erasedSeams:j.rims,afterNodePartition:ns.np,afterBankPartition:ns.bp,afterFacePartition:ns.fp,
        afterBanks:[...av.banks].map(([b,z])=>[b,z.g,z.planar]),afterFaces:av.fs}]);
    }
  }
 }
 dfs(m.init,[]);
 return {code:x.code,row:x.i,types:x.r.types,labels:x.r.labels,q:x.r.q,
  initialNodes:m.ns,initialFaces:m.E,initialSeams:m.seams,initialThrough:m.J,counts,witness}
}
const cand=all.filter(x=>x.r.types.some(t=>t===2)&&x.r.banks.every(b=>b.g<=1));
const res=cand.map(run),pass=new Set(res.filter(z=>z.witness).map(z=>z.code+"|"+z.row)),
 oldHit=r=>r.types.every(t=>t===1)&&r.banks.every(b=>b.g<=1),
 prior=all.filter(x=>oldHit(x.r)), priorComplete=rows.filter(t=>t.rows.every(oldHit)),
 recognized=rows.filter(t=>t.rows.every((r,i)=>oldHit(r)||pass.has(t.code+"|"+i)));
const by={};
for(const z of res){
 const k=z.types.filter(t=>t===2).length,o=by[k]||(by[k]={tested:0,passing:0,attempts:0,valid:0,complete:0,invalidUpdate:0,terminalMismatch:0});
 o.tested++;if(z.witness)o.passing++;for(const key of ["attempts","valid","complete","invalidUpdate","terminalMismatch"])o[key]+=z.counts[key];
 // The source tree rank and genuine boundary updates agree in this finite run.
 if(z.counts.invalidUpdate||z.counts.terminalMismatch)throw Error("unexpected finite inconsistency");
}
for(const z of res)console.log(JSON.stringify(z));
console.log(JSON.stringify({totalMarked:all.length,totalOriginals:rows.length,testedMixed:cand.length,recognizedMixed:pass.size,by,
 priorAllK0Recognized:prior.length,priorAllK0Complete:priorComplete.length,combinedRecognized:prior.length+pass.size,
 combinedComplete:recognized.length,newCompleteCodes:recognized.filter(t=>!priorComplete.includes(t)).map(t=>t.code),
 remainingMarked:all.length-prior.length-pass.size,remainingOriginals:rows.length-recognized.length}));
})();