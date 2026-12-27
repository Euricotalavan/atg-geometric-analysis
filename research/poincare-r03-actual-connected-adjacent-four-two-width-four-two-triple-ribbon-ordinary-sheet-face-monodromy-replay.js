// R648 necessary labeled source-disk ribbon skeleton and factorized all nesting placements, t_Delta=2,w=4, positive majority signs. No realizability assertion.
// Labels visits (triple, unordered pair): 0=A01,1=A02,2=A12,3=B01,4=B02,5=B12.
// Mark0 negative, 1,2,3 positive. Preserved interval starts0 ends p.
// Exchanged interval starts min remaining mark, ends max. Closed components parameter direction fixed positive cross.
// Each arrangement is a labeled ordered enumeration (closed components have chosen start and order, intentionally repeated).
const pairs=[[0,1],[0,2],[1,2]];
const perm=[];function gen(a,used){if(a.length===6){perm.push(a.slice());return;}for(let i=0;i<6;i++)if(!(used>>i&1)) {a.push(i);gen(a,used|1<<i);a.pop();}}gen([],0)
function compositions(n){if(!n)return [[]];let z=[];for(let d=2;d<=n;d+=2)for(let t of compositions(n-d))z.push([d,...t]);return z}
function signCross(a,b){if(a===b)throw Error();const k=3-a-b;return [k, ((a+1)%3===b)?1:-1]}
function det(a,b,c){if(a===b||b===c||a===c)return 0;return (a+1)%3===b?1:-1}
function makeCfg(seq,lP,lE,cl,p,mask,dMask){
  let arcs=[],vinfo=Array.from({length:6},()=>[]),ends=Array(8).fill(-1),rots=Array(14),traces=[];
  let dartsV=[];
  function edge(v,w){let d=dartsV.length;dartsV.push(v,w);return [d,d+1]}
  let rem=[1,2,3].filter(x=>x!==p),start=0;
  let lens=[lP,lE,...cl];
  for(let ci=0;ci<lens.length;ci++){
    let l=lens[ci],list=seq.slice(start,start+l);start+=l;
    for(let role=0;role<2;role++){
      let vs=[],ids=[];
      if(ci<2)vs.push(ci===0?(role===0?6:10):(role===0?6+rem[0]:10+rem[0]));
      for(let q of list){let a=pairs[q%3][0],b=pairs[q%3][1];if(mask>>q&1)[a,b]=[b,a];vs.push((q/3|0)*3+(role===0?a:b));ids.push([q,a,b]);}
      if(ci<2)vs.push(ci===0?(role===0?6+p:10+p):(role===0?10+rem[1]:6+rem[1]));
      let closed=ci>=2,ins=[],outs=[];
      for(let i=0;i<vs.length-(closed?0:1);i++){let j=(i+1)%vs.length,[d,e]=edge(vs[i],vs[j]);outs[i]=d;ins[j]=e;}
      let s=ci===0?-1:1;
      for(let i=0;i<l;i++){let off=i+(closed?0:1),[q,a,b]=ids[i];let [dir,sgn]=signCross(a,b);vinfo[vs[off]].push([outs[off],ins[off],dir,sgn*s,q,ci,role]);}
      if(!closed){ends[vs[0]-6]=outs[0];ends[vs[vs.length-1]-6]=ins[vs.length-1];}
      traces.push({ci,role,closed,vs,ds:outs});
    }
  }
  let boundaryOut=[],boundaryIn=[];
  for(let i=0;i<4;i++){let [d,e]=edge(6+i,6+(i+1)%4);boundaryOut[i]=d;boundaryIn[(i+1)%4]=e}
  for(let i=0;i<4;i++){rots[6+i]=[boundaryOut[i],ends[i],boundaryIn[i]];rots[10+i]=[ends[4+i]]}
  for(let v=0;v<6;v++){let z=vinfo[v];if(z.length!==2)throw Error('incidence');let [x,y]=z,[ox,ix,dx,sx]=x,[oy,iy,dy,sy]=y;let dr=det(dx,dy,v%3)*sx*sy*((dMask>>(v/3|0)&1)?-1:1);if(!dr)throw Error('rotation');rots[v]=dr>0?[ox,oy,ix,iy]:[ox,iy,ix,oy]}
  let next=Array(dartsV.length),parent=Array.from({length:14},(_,i)=>i);
  function find(i){while(parent[i]!==i){i=parent[i]}return i}
  for(let i=0;i<14;i++){let r=rots[i];for(let j=0;j<r.length;j++)next[r[j]]=r[(j+1)%r.length]}
  for(let i=0;i<dartsV.length;i+=2){let x=find(dartsV[i]),y=find(dartsV[i+1]);parent[x]=y}
  let chi=Array(14).fill(0);
  for(let v=0;v<14;v++)chi[find(v)]++;
  for(let i=0;i<dartsV.length;i+=2)chi[find(dartsV[i])]--;
  let seen=Array(dartsV.length).fill(false),faces=[];
  for(let d=0;d<dartsV.length;d++)if(!seen[d]){let j=d,cy=[];do{seen[j]=true;cy.push(j);j=next[j^1]}while(j!==d);chi[find(dartsV[d])]++;faces.push(cy)}
  let ncomp=0;
  for(let v=0;v<14;v++)if(find(v)===v){ncomp++;if(chi[v]!==2)return null;}
  // With positive vertex rotation the face walk next(reverse(d)) traverses the exterior face of + oriented R cycle.
  let of=faces.find(f=>f.includes(boundaryOut[0]));if(of.length!==4||boundaryOut.some(d=>!of.includes(d)))throw Error('R exterior rotation');
  let pSimple=(new Set(traces[0].vs)).size===traces[0].vs.length;
  let simpleClosed=traces.filter(t=>t.closed).every(t=>new Set(t.vs).size===t.vs.length);
  let recurs=traces.filter(t=>new Set(t.vs).size<t.vs.length).length;
  return {ncomp,pSimple,simpleClosed,recurs,rots,dartsV,traces,faces,of,vinfo,boundaryOut,ends};
}


function inv(w){return w.slice().reverse().map(x=>-x)}
function red(w){let r=[];for(let x of w)if(x){if(r.length&&r[r.length-1]===-x)r.pop();else r.push(x)}return r}
function cyc(w){let r=red(w);while(r.length>1&&r[0]===-r[r.length-1])r=r.slice(1,-1);return r}
function sub(w,g,expr){let r=[];for(let x of w){if(Math.abs(x)===g)r.push(...(x>0?expr:inv(expr)));else r.push(x)}return red(r)}
function pathTree(vertices,edges,forced,root){
  let uf=Array.from({length:vertices},(_,i)=>i);function find(i){while(uf[i]!==i)i=uf[i];return i}
  let T=new Set();
  for(let i of [...forced,...edges.map((_,i)=>i).filter(i=>!forced.includes(i))]){
    let [a,b]=edges[i],x=find(a),y=find(b);if(x!==y){uf[x]=y;T.add(i)}
  }
  if(T.size!==vertices-1)throw Error('disconnected tree');
  let adj=Array.from({length:vertices},()=>[]);
  for(let i of T){let[a,b]=edges[i];adj[a].push([b,i+1]);adj[b].push([a,-i-1])}
  let paths=Array(vertices),q=[root];paths[root]=[];
  for(let i=0;i<q.length;i++){let v=q[i];for(let [w,d] of adj[v])if(paths[w]===undefined){paths[w]=[...paths[v],d];q.push(w)}}
  return {T,paths}
}
function build(z){
 let dv=z.dartsV.slice(),rots=z.rots.map(x=>x.slice()),jds=[];
 for(let i=0;i<4;i++){let v=10+i,d=dv.length;dv.push(v,v);rots[v]=[d,z.ends[4+i],d+1];jds.push(d)}
 let next=Array(dv.length);for(let r of rots)for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];
 let seen=Array(dv.length).fill(false),faces=[];
 for(let d=0;d<dv.length;d++)if(!seen[d]){let j=d,c=[];do{seen[j]=true;c.push(j);j=next[j^1]}while(j!==d);faces.push(c)}
 let outer=faces.findIndex(f=>f.includes(z.boundaryOut[0]));if(faces[outer].length!==4)throw Error('outer');
 let holes=jds.map(d=>faces.findIndex(f=>f.includes(d)));if(holes.some((h,i)=>faces[h].length!==1||faces[h][0]!==jds[i]))throw Error('hole');
 let relFaces=faces.filter((_,i)=>i!==outer&&!holes.includes(i));
 if(faces.length!==12||relFaces.length!==7)throw Error('faces');
 // map source darts to directed lower edge ids (positive index+1 is the recorded true traversal).
 let verts=Array.from({length:14},(_,v)=>v<6?(v/3|0):2+(v-6)%4);
 let ledges=[],names=[],map=[];
 function assign(ds,name){
   let id=ledges.length+1,d=ds[0],a=verts[dv[d]],b=verts[dv[d^1]];
   ledges.push([a,b]);names.push(name);
   for(let d of ds){if(verts[dv[d]]!==a||verts[dv[d^1]]!==b)throw Error('pair edge mismatch');if(map[d]!==undefined||map[d^1]!==undefined)throw Error('duplicate edge');map[d]=id;map[d^1]=-id;}
 }
 for(let ci=0;ci<z.traces.length/2;ci++){
   let a=z.traces[2*ci],b=z.traces[2*ci+1];
   for(let i=0;i<a.ds.length;i++)assign([a.ds[i],b.ds[i]],(ci===0?'p':ci===1?'e':'c'+(ci-2)+'_')+i)
 }
 let long=[];for(let i=0;i<4;i++){long.push(ledges.length);assign([z.boundaryOut[i]],'L'+i)}
 let cu=[];for(let i=0;i<4;i++){cu.push(ledges.length);assign([jds[i]],'m'+i)}
 if(map.some(x=>x===undefined)||map.length!==dv.length)throw Error('not all darts assigned');
 let lt=pathTree(6,ledges,long.slice(0,3),2).T;
 let mu=ledges.length+1;
 let img=(x)=>{
   let i=Math.abs(x)-1,s=Math.sign(x);
   if(lt.has(i))return [];
   let j=cu.indexOf(i);if(j>=0)return [s*(j===0?1:-1)*mu]; // m_i=-sigma_i
   return [x]
 }
 let word=ds=>red(ds.flatMap(d=>img(map[d])));
 let rels=relFaces.map(word);let lambda=long[3]+1;
 rels.push([lambda,mu,-lambda,-mu]);
 let sedges=[];for(let d=0;d<dv.length;d+=2)sedges.push([dv[d],dv[d+1]]);
 let st=pathTree(14,sedges,z.boundaryOut.slice(0,3).map(d=>d>>1),6);
 function sourceWord(w){return word(w.map(x=>2*(Math.abs(x)-1)+(x<0?1:0)))}
 let cuffs=[];for(let i=0;i<4;i++){
   let path=st.paths[10+i],c=[...path,(jds[i]>>1)+1,...inv(path)];
   cuffs.push({source:c,lower:sourceWord(c)})
 }
 return {faces,outer,holes,relFaces,ledges,names:[...names,'mu'],map,lt:[...lt],st:[...st.T],rels,cuffs,mu,lambda}
}

/* Actual physical fiber labels: at each ordinary triple, labels 0,1,2 denote its
 * three actual old points. At each true contact radial mark they denote selected
 * old ramified point, other ramified point, singleton point respectively.
 * The common ordinary radial section and degree-one singleton give trivial
 * transport of these labels on every outer segment. Every inner meridian swaps 0,1. */
const roster=[{"p":1,"P":4,"E":2,"cl":[],"seq":[0,3,2,4,5,1],"mask":0,"ds":2,"tracks":[[6,0,3,1,3,7],[10,1,4,2,5,11],[8,4,0,13],[12,5,2,9]]},{"p":1,"P":4,"E":2,"cl":[],"seq":[0,3,2,4,5,1],"mask":48,"ds":1,"tracks":[[6,0,3,1,5,7],[10,1,4,2,3,11],[8,5,0,13],[12,4,2,9]]},{"p":1,"P":4,"E":2,"cl":[],"seq":[0,3,2,5,4,1],"mask":50,"ds":2,"tracks":[[6,0,3,1,5,7],[10,1,4,2,4,11],[8,5,2,13],[12,3,0,9]]},{"p":3,"P":4,"E":2,"cl":[],"seq":[0,3,2,4,1,5],"mask":18,"ds":2,"tracks":[[6,0,3,1,5,9],[10,1,4,2,3,13],[7,2,4,12],[11,0,5,8]]},{"p":3,"P":4,"E":2,"cl":[],"seq":[0,3,2,4,1,5],"mask":34,"ds":1,"tracks":[[6,0,3,1,3,9],[10,1,4,2,5,13],[7,2,5,12],[11,0,4,8]]},{"p":3,"P":4,"E":2,"cl":[],"seq":[0,3,2,5,1,4],"mask":32,"ds":1,"tracks":[[6,0,3,1,5,9],[10,1,4,2,4,13],[7,0,3,12],[11,2,5,8]]}];
const I=[0,1,2],SW=[1,0,2];
function equal(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function assert(x,s){if(!x)throw Error(s)}
function lab(v){return v<6?v%3:v<10?0:2}
function invP(p){let r=[];for(let i=0;i<3;i++)r[p[i]]=i;return r}
function compose(p,q){return p.map(x=>q[x])} // path traversal first p, then q
function test(c){
 let z=makeCfg(c.seq,c.P,c.E,c.cl,c.p,c.mask,c.ds);
 assert(z&&z.ncomp===1&&equal(z.traces.map(t=>t.vs),c.tracks),"exact connected census row");
 let dv=z.dartsV.slice();for(let i=0;i<4;i++)dv.push(10+i,10+i);
 let b=build(z),p=[],forced=[];
 for(let ci=0;ci<z.traces.length/2;ci++){
   let a=z.traces[2*ci],b=z.traces[2*ci+1];
   for(let i=0;i<a.ds.length;i++){
     let rr=Array(3).fill(-1),e=[a.ds[i],b.ds[i]];
     for(let d of e){
       let u=lab(dv[d]),v=lab(dv[d^1]);assert(rr[u]===-1,"paired source points distinct");rr[u]=v
     }
     let u=rr.indexOf(-1);assert(u>=0&&new Set(rr.filter(x=>x>=0)).size===2,"paired end points distinct");
     rr[u]=[0,1,2].find(t=>!rr.includes(t));assert(new Set(rr).size===3,"true permutation");
     p.push(rr);forced.push(e.map(d=>[lab(dv[d]),lab(dv[d^1])]));
   }
 }
 for(let i=0;i<4;i++){p.push(I);forced.push([[0,0],[2,2]])}
 for(let i=0;i<4;i++){p.push(SW);forced.push([[2,2]])}
 assert(p.length===b.ledges.length,"all lower edges represented");
 for(let d=0;d<b.map.length;d++){
   let e=b.map[d],q=p[Math.abs(e)-1];assert(q.length===3&&new Set(q).size===3,"mapped perm");
   let r=e>0?q:invP(q);assert(r[lab(dv[d])]===lab(dv[d^1]),"actual selected source lift disagrees");
 }
 let faces=b.relFaces.map((face,i)=>{
   let lower=face.map(d=>b.map[d]),start=lab(dv[face[0]]),steps=[I],q=I;
   for(let e of lower){q=compose(q,e>0?p[e-1]:invP(p[-e-1]));steps.push(q)}
   assert(q[start]===start,"source closed path must fix its actual point");return {i,face,lower,start,steps,end:q,bad:!equal(q,I)}
 });
 assert(faces.some(x=>x.bad),"no actual face veto in stated row");
 return {c,dv,rots:z.rots,sourceTracks:z.traces.map(t=>t.vs),edgeNames:b.names.slice(0,-1),ledges:b.ledges,map:b.map,perms:p,forced,faces};
}
for(let c of roster)console.log(JSON.stringify(test(c)));
console.log(JSON.stringify({rows:roster.length,nonidentityFaceWitness:roster.length,scope:"all connected necessary P4/E2 adjacent-endpoint rows"}))
