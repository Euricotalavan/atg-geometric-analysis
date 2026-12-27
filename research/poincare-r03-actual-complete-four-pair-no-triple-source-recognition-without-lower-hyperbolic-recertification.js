// R636 actual fixed-projection four-pair recognition over every known-sphere lower knot.
// INPUT = prior four bank JSONL parts; QFILTER = exact independent mixed complementary D output.
// Disable hyperbolic re-certification, retain exact triangular guard; add only certified mixed disk-collar absorption.
const RECERT=false,TRI=true;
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
 const init={np:ns.map((_,i)=>i),bp:r.banks.map((_,i)=>i),fp:E.map((_,i)=>i),g:r.banks.map(b=>b.g),s:r.banks.map(b=>b.g===0?1:0),known:r.banks.map(b=>b.g<=1),bf:r.banks.map(b=>b.count>=2),rim:E.map(e=>e.rims),fh:E.map(()=>0),done:[]};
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
 const claimed=new Set,nh=new Map;for(const n of nodeSet)if(ext.get(n))nh.set(n,0);
 for(const f of faceSet){
  const fs=faceSides.get(f);if(fs.size!==2)return null;
  for(const n of fs){if(ext.get(n)||claimed.has(n)||deg.get(n)!==st.rim[f])return null;claimed.add(n);nh.set(n,st.fh[f])}
 }
 if(nodeSet.some(n=>!ext.get(n)&&!claimed.has(n)))return null;
 for(let i=0;i<m.ns.length;i++)if(m.ns[i].external){
   if(nodePart(i)!==i||deg.get(i)!==m.extRims[m.ns[i].s>>1])return null
 }
 const banks=new Map;
 for(const b of bankSet){
  const ns=nodeSet.filter(n=>nb.get(n)===b),ss=active.filter(s=>s.bank===b);
  const parts=components(ns,ss);
  if(!ns.length)return null;
  const compInfo=parts.map(c=>{const C=new Set(c),se=ss.filter(e=>C.has(e.u)&&C.has(e.v));return {c,se,g:se.length-c.length+1+c.reduce((a,n)=>a+nh.get(n),0)}});if(compInfo.some(c=>c.g<0))return null;
  const actualG=compInfo.reduce((w,c)=>w+c.g,0),actualS=compInfo.filter(c=>c.g===0).length;
  if(st.known[b]&&(compInfo.some(c=>c.g>1)||actualG!==st.g[b]||actualS!==st.s[b]))return null;
  const known=st.known[b]||(RECERT&&st.bf[b]&&actualG<=1);
  const ins=ns.filter(n=>!ext.get(n)),inset=new Set(ins),ie=ss.filter(s=>inset.has(s.u)&&inset.has(s.v));
  const ic=components(ins,ie).map(c=>{const cset=new Set(c);return {
    g:ie.filter(s=>cset.has(s.u)&&cset.has(s.v)).length-c.length+1+c.reduce((a,n)=>a+nh.get(n),0),
    b:ss.filter(s=>cset.has(s.u)!==cset.has(s.v)).length,nodes:c}});
  banks.set(b,{g:actualG,s:actualS,known,mode:st.known[b]?"carried":known?"hyperbolic-branchfree-recert":"unknown",bf:st.bf[b],ns,ss,ic,compInfo,planar:ic.every(c=>c.g===0),external:ns.filter(n=>ext.get(n))})
 }
 const fs=faceSet.map(f=>({id:f,rims:st.rim[f],h:st.fh[f],banks:[...faceSides.get(f)].map(n=>nb.get(n)),nodes:[...faceSides.get(f)]}));
 return {bankOf,nodePart,facePart,active,banks,fs}
}
// Literal unreduced stable-letter subsequences on genuine updated squares;
// search all spanning trees, never cancel stable letters through bank words.
function triangular(m,st,v){
 const verts=[...v.banks.keys()],fs=v.fs,rem=m.J.filter(j=>!st.done.includes(j.k)),r=fs.length-verts.length+1;
 if(r!==rem.length||r<0||fs.some(e=>e.h!==0))return null;
 const walk=rem.map(j=>j.rays.map(a=>{
   const f=v.facePart(a.face),z=fs.find(z=>z.id===f),s=v.nodePart(a.start),e=v.nodePart(a.end);
   if(!(z.nodes.includes(s)&&z.nodes.includes(e)&&s!==e))throw Error("bad genuine square side");
   return {f,sign:s===z.nodes[0]?1:-1}
 }));
 const trySet=omit=>{
   const os=new Set(omit),tr=fs.filter(f=>!os.has(f.id));
   if(tr.length!==verts.length-1||components(verts,tr.map(f=>({u:f.banks[0],v:f.banks[1]}))).length!==1)return null;
   const lists=walk.map((w,i)=>({circle:rem[i].k,letters:w.filter(a=>os.has(a.f))})),todo=new Set(omit),remain=lists.slice(),order=[];
   while(remain.length){
     const i=remain.findIndex(x=>x.letters.filter(a=>todo.has(a.f)).length===1);if(i<0)return null;
     const a=remain[i].letters.find(a=>todo.has(a.f));order.push({circle:remain[i].circle,f:a.f,sign:a.sign});
     todo.delete(a.f);remain.splice(i,1);
   }
   if(todo.size)return null;
   return {tree:tr.map(e=>e.id),stable:omit.slice(),lists,order}
 };
 let result=null;function choose(start,arr){if(result)return;if(arr.length===r){result=trySet(arr);return}for(let i=start;i<=fs.length-(r-arr.length);i++)choose(i+1,[...arr,fs[i].id])}
 choose(0,[]);return result
}
function finish(m,st,v){
 const verts=[...v.banks.keys()],edges=v.fs.map(e=>({u:e.banks[0],v:e.banks[1]}));
 if(components(verts,edges).length!==1||edges.length!==verts.length-1)return null;
 if(v.fs.some(e=>e.rims===0&&e.h!==0))return null;
 const spheres=v.fs.filter(e=>e.rims===0),planar=v.fs.filter(e=>e.rims>0),
   parts=components(verts,planar.map(e=>({u:e.banks[0],v:e.banks[1]})));
 const opens=parts.filter(c=>c.some(b=>v.banks.get(b).external.length>0));
 if(opens.length!==1)return null;
 let remS=new Map(verts.map(b=>[b,v.banks.get(b).s]));
 for(const e of spheres)for(const b of e.banks){
  remS.set(b,remS.get(b)-1)
 }
 if([...remS.values()].some(s=>s<0))return null;
 const closed=[];
 for(const c of parts)if(c!==opens[0]){
   if(c.length!==1||v.banks.get(c[0]).g!==0||remS.get(c[0])!==0||(!v.banks.get(c[0]).known&&!v.banks.get(c[0]).bf))return null;
   closed.push(c[0])
 }
 const open=opens[0],openSet=new Set(open);
 if(open.some(b=>v.banks.get(b).g===0&&remS.get(b)<1))return null;
 const nd=planar.filter(e=>(e.rims!==1||e.h!==0)&&openSet.has(e.banks[0])&&openSet.has(e.banks[1])),pcs=components(open,nd.map(e=>({u:e.banks[0],v:e.banks[1]}))),cc=[];
 for(const c of pcs){
   const C=new Set(c),ce=nd.filter(e=>C.has(e.banks[0])&&C.has(e.banks[1]));
   const roots=c.filter(b=>v.banks.get(b).g===0),g0=roots.length,extra=ce.reduce((a,e)=>a+2*e.h+e.rims-2,0),bf=c.every(b=>v.banks.get(b).bf);
   if(bf){cc.push({banks:c,faces:ce.map(e=>e.id),g0,extra,bf:true,unknown:c.filter(b=>!v.banks.get(b).known)});continue}
   if(c.some(b=>!v.banks.get(b).known)||extra!==1-g0||ce.some(e=>e.rims<1||(e.rims===1&&e.h===0)))return null;
   if(g0===1&&remS.get(roots[0])!==1)return null;
   cc.push({banks:c,faces:ce.map(e=>e.id),g0,extra,bf:false})
 }
 return {sphereFaces:spheres.map(e=>e.id),closedSphereBanks:closed,openDiskCutComponents:cc}
}
function run(x){
 const m=build(x), start=view(m,m.init);if(!start)throw Error("invalid initial boundary graph");
 const counts={attempts:0,valid:0,complete:0,invalidUpdate:0,terminalMismatch:0,faceGuard:0,sameFaceChoices:0,unknownJoins:0};let witness=null;
 function dfs(st,path){
  const v=view(m,st);if(!v)throw Error("invalid retained state");
  let tri=TRI?triangular(m,st,v):null;
  if(st.done.length===m.J.length){
    const cc=finish(m,st,v);
    if(cc){counts.complete++;if(!witness)witness={steps:path,finalBanks:[...v.banks].map(([b,z])=>[b,z.g,z.s,z.known,z.bf,z.mode]),finalFaces:v.fs,finalDiskCutComponents:cc}}
    else counts.terminalMismatch++;
    return
  }
  for(const j of m.J.filter(j=>!st.done.includes(j.k))){
    const rs=j.rays.map(a=>({...a,f:v.facePart(a.face),s:v.nodePart(a.start),e:v.nodePart(a.end)}));
    // Current participated faces may repeat; each local rim occurrence remains distinct.
    const bs=rs.map(a=>v.bankOf(a.start)),rimEdges=j.rims.map(id=>v.active.find(s=>s.id===id));
    if(rimEdges.some((s,i)=>!s||s.bank!==bs[i]))throw Error("retained actual rim index mismatch");
    for(let a=0;a<2;a++){
      counts.attempts++;
      const merge=[a,a+2],pairs=a===0?[[0,1],[2,3]]:[[3,0],[1,2]],mids=merge.map(i=>bs[i]),
        pairEdges=pairs.map(([i,k])=>({u:rs[i].f,v:rs[k].f})),pv=[...new Set(rs.map(r=>r.f))],pc=components(pv,pairEdges).map(c=>{const C=new Set(c),e=pairEdges.filter(e=>C.has(e.u)&&C.has(e.v)).length, b=c.reduce((w,f)=>w+st.rim[f],0)-2*e,h=c.reduce((w,f)=>w+st.fh[f],0)+e-c.length+1;return {c,b,h}});
      if(pc.some(z=>z.b<0||z.h<0||z.h>1||z.b===0&&z.h!==0)){counts.faceGuard++;continue}
      if(pv.length<4)counts.sameFaceChoices++;
      const marker=merge.map(i=>{const b=bs[i],z=v.banks.get(b),rim=rimEdges[i],cp=z.compInfo.find(c=>c.c.includes(rim.u));return {
        b,g:z.g,s:z.s,cg:cp.g,cn:cp.c[0],known:z.known,mode:z.mode,bf:z.bf,planar:z.planar,rim:rim.id,essential:components(cp.c,cp.se.filter(s=>s.id!==rim.id)).length===1}});
      const same=mids[0]===mids[1], gnew=same?marker[0].g+1:marker[0].g+marker[1].g-Math.max(marker[0].cg,marker[1].cg);
      if(same&&marker[0].cn!==marker[1].cn)continue; // literal complement-star guard
      const oldKnown=marker.every(z=>z.known&&(z.cg===0||z.cg===1&&(z.planar||!!tri)&&z.essential))&&gnew<=1&&(!same||marker[0].g===0&&marker.every(z=>z.cg===0));
      const mixedDiskAbsorption=!same&&marker.every(z=>z.known&&z.cg===1)&&gnew===1&&marker.some((z,i)=>z.essential&&(z.planar||!!tri)&&!marker[1-i].essential);
      const known=oldKnown||mixedDiskAbsorption;
      const bf=marker.every(z=>z.bf);
      if(!known)counts.unknownJoins++;
      const ns={np:st.np.slice(),bp:st.bp.slice(),fp:st.fp.slice(),g:st.g.slice(),s:st.s.slice(),known:st.known.slice(),bf:st.bf.slice(),rim:st.rim.slice(),fh:st.fh.slice(),done:[...st.done,j.k]};
      const [b0,b1]=mids,bmin=Math.min(b0,b1);ns.bp=partitionJoin(ns.bp,b0,b1);ns.g[bmin]=gnew;ns.s[bmin]=same?marker[0].s:marker[0].s+marker[1].s;ns.known[bmin]=known;ns.bf[bmin]=bf;
      const pairMarks=[];
      for(let k=0;k<2;k++){
        const [i,jj]=pairs[k],u=rs[i],w=rs[jj];
        pairMarks.push({faceIds:[u.f,w.f],cutoffNodes:[u.e,w.s],mergedNodes:[u.s,w.e]});
        ns.fp=partitionJoin(ns.fp,u.f,w.f);
        ns.np=partitionJoin(ns.np,u.end,w.start);ns.np=partitionJoin(ns.np,u.start,w.end)
      }
      // All face joins simultaneous: exact graph formula χ and rim count.
      for(const c of pc){const fmin=Math.min(...c.c);ns.rim[fmin]=c.b;ns.fh[fmin]=c.h;}
      // Check current corner side-join connectivity before requiring two-sided orientability.
      let sideMap=new Map();for(const f of m.E){let k=ns.fp[f.id],s=sideMap.get(k)||new Set;s.add(ns.np[f.lo]);s.add(ns.np[f.hi]);sideMap.set(k,s)}
      if([...sideMap.values()].some(s=>s.size!==2)){counts.faceGuard++;continue}
      const av=view(m,ns);if(!av){counts.invalidUpdate++;continue}
      counts.valid++;
      dfs(ns,[...path,{circle:j.k,merge,bankIds:mids,marker,paired:pairMarks,
        triangle:tri,mixedDiskAbsorption,erasedSeams:j.rims,afterNodePartition:ns.np,afterBankPartition:ns.bp,afterFacePartition:ns.fp,
        afterBanks:[...av.banks].map(([b,z])=>[b,z.g,z.s,z.planar,z.known,z.bf,z.mode]),afterFaces:av.fs}]);
    }
  }
 }
 dfs(m.init,[]);
 return {code:x.code,row:x.i,types:x.r.types,labels:x.r.labels,q:x.r.q,
  initialNodes:m.ns,initialFaces:m.E,initialSeams:m.seams,initialThrough:m.J,counts,witness}
}
const cand=all.filter(x=>x.r.types.some(t=>t===2));
const res=cand.map(run),pass=new Set(res.filter(z=>z.witness).map(z=>z.code+"|"+z.row));
const q=JSON.parse(QFILTER),qveto=new Set(q.records.filter(z=>!z.result.rim).map(z=>z.code+"|"+z.row)),
 qsurvive=q.records.filter(z=>z.result.rim),qsurviveKeys=new Set(qsurvive.map(z=>z.code+"|"+z.row));
if(all.length!==129||rows.length!==77||cand.length!==64||q.records.length!==48||qsurvive.length!==12||qveto.size!==36)throw Error("wrong exact marked comparison archive");
const k0=r=>r.types.every(t=>t===1);
const by={};for(const z of res){
 const k=z.types.filter(t=>t===2).length,o=by[k]||(by[k]={tested:0,passing:0,attempts:0,valid:0,complete:0,invalidUpdate:0,terminalUnrecognized:0,faceGuard:0,sameFaceChoices:0,unknownJoins:0});
 o.tested++;if(z.witness)o.passing++;for(const key of ["attempts","valid","complete","invalidUpdate","faceGuard","sameFaceChoices","unknownJoins"])o[key]+=z.counts[key];
 o.terminalUnrecognized+=z.counts.terminalMismatch;
 if(z.counts.invalidUpdate)throw Error("unexpected physical graph update inconsistency");
}
const status=all.map(x=>({code:x.code,row:x.i,types:x.r.types,method:k0(x.r)?"all-k0":pass.has(x.code+"|"+x.i)?"actual-smoothing":qveto.has(x.code+"|"+x.i)?"complementary-D-veto":"open"}));
const complete=rows.filter(t=>t.rows.every((r,i)=>k0(r)||pass.has(t.code+"|"+i)||qveto.has(t.code+"|"+i)));
const witnesses=res.filter(z=>qsurviveKeys.has(z.code+"|"+z.row));
if(witnesses.length!==12||witnesses.some(z=>!z.witness)||status.some(s=>s.method==="open")||complete.length!==77)throw Error("unrecognized final row or missing genuine witness");
const summary={lowerHyperbolicRequired:false,mixedDiskAbsorptionEnabled:true,totalMarked:all.length,totalOriginals:rows.length,allK0:status.filter(s=>s.method==="all-k0").length,mixedTested:cand.length,mixedRecognized:pass.size,
 oldComplementaryDRejected:qveto.size,actualMixedRemainingVeto:status.filter(s=>s.method==="complementary-D-veto").length,
 finalHandled:status.filter(s=>s.method!=="open").length,finalOriginals:complete.length,allTwelveResidualPass:witnesses.every(z=>!!z.witness),by,
 residualVetoRows:status.filter(s=>s.method==="complementary-D-veto"),allMarkedStatus:status,
 allMixedCounts:res.map(z=>({code:z.code,row:z.row,types:z.types,recognized:!!z.witness,counts:{...z.counts,terminalUnrecognized:z.counts.terminalMismatch}}))};
const key='(0()1(1(0()))2(3(2()3())))';
const explicitMixed=witnesses.filter(z=>z.witness.steps.some(a=>a.mixedDiskAbsorption));
if(explicitMixed.length!==1||explicitMixed[0].code!==key||explicitMixed[0].row!==0||explicitMixed[0].witness.steps.filter(a=>a.mixedDiskAbsorption).length!==1||witnesses.some(z=>z.witness.steps.some(a=>a.afterBanks.some(b=>b.includes('hyperbolic-branchfree-recert')))))throw Error('unexpected geometric re-certification or explicit mixed witness mismatch');
console.log(JSON.stringify(summary));
for(const z of witnesses)console.log(JSON.stringify(z));
})();