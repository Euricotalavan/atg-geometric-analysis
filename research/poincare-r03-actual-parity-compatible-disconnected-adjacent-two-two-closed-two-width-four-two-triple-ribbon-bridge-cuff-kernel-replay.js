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

function cycles(dv,rots){
 let next=Array(dv.length).fill(-1);
 for(let r of rots)for(let i=0;i<r.length;i++){
   let d=r[i];if(next[d]!==-1)throw Error("duplicate rotation dart");
   if(!Number.isInteger(d)||dv[d]!==dv[r[(i+1)%r.length]])throw Error("nonlocal rotation");
   next[d]=r[(i+1)%r.length]
 }
 if(next.some(d=>d<0))throw Error("missing rotation dart");
 let seen=Array(dv.length).fill(false),faces=[];
 for(let d=0;d<dv.length;d++)if(!seen[d]){
   let j=d,c=[];do{if(seen[j])throw Error("invalid face");seen[j]=true;c.push(j);j=next[j^1]}while(j!==d);faces.push(c)
 }
 return faces
}
function sameCyclic(a,b){
 return a.length===b.length&&a.some((_,i)=>a.every((x,k)=>b[(k-i+a.length)%a.length]===x))
}
function build(z,pface,cface){
 if(z.ncomp!==2||pface===cface||pface===z.faces.findIndex(f=>f.includes(z.boundaryOut[0])))throw Error("invalid bridge placement");
 let dv=z.dartsV.slice(),rots=z.rots.map(x=>x.slice()),jds=[],bridge=null,oldD=dv.length;
 for(let i=0;i<4;i++){let v=10+i,d=dv.length;dv.push(v,v);rots[v]=[d,z.ends[4+i],d+1];jds.push(d)}
 let preFaces=cycles(dv,rots);
 if(preFaces.length!==14)throw Error("wrong connected-component ribbon face count");
 let liftedFaces=z.faces.map(f=>{
    let k=preFaces.findIndex(q=>q.includes(f[0]));
    if(k<0||!sameCyclic(preFaces[k].filter(d=>d<oldD),f))throw Error("old face not preserved");
    return k
 });
 if(new Set(liftedFaces).size!==z.faces.length)throw Error("old faces merged");
 let preHoles=jds.map(d=>preFaces.findIndex(f=>f.includes(d)));
 if(preHoles.some((h,i)=>preFaces[h].length!==1||preFaces[h][0]!==jds[i])||new Set([...preHoles,...liftedFaces]).size!==14)throw Error("cuff caps");
 let a0=z.faces[pface][0],b0=z.faces[cface][0],a=dv[a0^1],b=dv[b0^1],d=dv.length;
 let preP=liftedFaces[pface],preC=liftedFaces[cface];if(preP===preC)throw Error("same old face");
 dv.push(a,b);
 let bridgeTurns=[];
 for(let [v,rin,e] of [[a,a0^1,d],[b,b0^1,d+1]]){
   let rr=rots[v],i=rr.indexOf(rin);if(i<0)throw Error('bridge corner');
   let outgoing=rr[(i+1)%rr.length];bridgeTurns.push({v,incoming:rin^1,reverseIncoming:rin,oldOutgoing:outgoing,newOutgoing:e});
   rr.splice(i+1,0,e)
 }
 bridge=d;
 let faces=cycles(dv,rots);
 if(faces.length!==13)throw Error("not connected sphere ribbon");
 let merge=faces.findIndex(f=>f.includes(bridge));
 if(merge<0||!faces[merge].includes(bridge+1))throw Error("no merged face");
 let merged=faces[merge],expected=new Set([...preFaces[preP],...preFaces[preC],bridge,bridge+1]);
 if(merged.length!==expected.size||merged.some(x=>!expected.has(x)))throw Error("incorrect two-face merge");
 // Verify exact cyclic traversal: after bridge forward, child cycle starts at its old outgoing corner
 // and after bridge backward parent cycle starts at its old outgoing corner.
 let rotate=(w,start)=>{let i=w.indexOf(start);if(i<0)throw Error("missing corner");return [...w.slice(i),...w.slice(0,i)]};
 let expectWord=[bridge,...rotate(preFaces[preC],bridgeTurns[1].oldOutgoing),bridge+1,...rotate(preFaces[preP],bridgeTurns[0].oldOutgoing)];
 if(!sameCyclic(merged,expectWord))throw Error("wrong joined face word");
 for(let f=0;f<preFaces.length;f++)if(f!==preP&&f!==preC&&!faces.some(w=>sameCyclic(w,preFaces[f])))throw Error("changed unrelated face");
 let outer=faces.findIndex(f=>f.includes(z.boundaryOut[0]));if(faces[outer].length!==4||z.boundaryOut.some(d=>!faces[outer].includes(d)))throw Error("outer");
 let holes=jds.map(d=>faces.findIndex(f=>f.includes(d)));if(holes.some((h,i)=>faces[h].length!==1||faces[h][0]!==jds[i]))throw Error("hole");
 if(outer===merge||holes.includes(merge))throw Error("bridge entered cap");
 let relFaces=faces.filter((_,i)=>i!==outer&&!holes.includes(i));
 if(relFaces.length!==8)throw Error("noncap faces");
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
 if(bridge!==null)assign([bridge],'B0');if(map.length!==dv.length||Array.from({length:dv.length},(_,d)=>d).some(d=>!Number.isInteger(map[d])||map[d]!==-map[d^1]))throw Error('not all darts assigned');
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
 let st=pathTree(14,sedges,[...z.boundaryOut.slice(0,3).map(d=>d>>1),...(bridge!==null?[bridge>>1]:[])],6);
 function sourceWord(w){return word(w.map(x=>2*(Math.abs(x)-1)+(x<0?1:0)))}
 let cuffs=[];for(let i=0;i<4;i++){
   let path=st.paths[10+i],c=[...path,(jds[i]>>1)+1,...inv(path)];
   cuffs.push({source:c,lower:sourceWord(c)})
 }
 return {dv,rots,bridge,bridgeTurns,preFaces,liftedFaces,preP,preC,merged,expectWord,faces,outer,holes,relFaces,ledges,names:[...names,'mu'],map,lt:[...lt],st:[...st.T],rels,cuffs,mu,lambda}
}
function simplify(b){
 let rels=b.rels.map(cyc).filter(w=>w.length),cuffs=b.cuffs.map(c=>c.lower.slice()),moves=[];
 while(true){
   let sel=null;
   for(let i=0;i<rels.length;i++){
     let w=rels[i],count=new Map();for(let x of w){let g=Math.abs(x);count.set(g,(count.get(g)||0)+1)}
     for(let [g,n] of count)if(n===1&&g!==b.mu){let j=w.findIndex(x=>Math.abs(x)===g),u=w.slice(0,j),v=w.slice(j+1);let expr=w[j]>0?[...inv(u),...inv(v)]:[...v,...u];sel={i,g,expr:red(expr),rel:w};break}
     if(sel)break;
   }
   if(!sel)break;
   let {i,g,expr,rel}=sel;moves.push({g,expr,rel});rels=rels.filter((_,j)=>i!==j).map(w=>cyc(sub(w,g,expr))).filter(w=>w.length);cuffs=cuffs.map(w=>sub(w,g,expr))
 }
 return {rels,cuffs,moves}
}

function equal(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function assert(ok,why){if(!ok)throw Error(why)}
function applyPivots(b,ps){
 let rs=b.rels.map(cyc),cs=b.cuffs.map(c=>c.lower),moves=[];
 for(let [i,g] of ps){
  let w=rs[i];assert(w&&w.filter(x=>Math.abs(x)===g).length===1,"pivot");
  let j=w.findIndex(x=>Math.abs(x)===g),u=w.slice(0,j),v=w.slice(j+1);
  let ex=red(w[j]>0?[...inv(u),...inv(v)]:[...v,...u]);
  moves.push({i,g,ex,rel:w});
  rs=rs.map((w,k)=>k===i?[]:cyc(sub(w,g,ex)));
  cs=cs.map(w=>sub(w,g,ex));
 }
 let remaining=b.names.map((_,i)=>i+1).filter(g=>!b.lt.includes(g-1)&&!(g>=13&&g<=16)&&!moves.some(m=>m.g===g));
 assert([...rs.flat(),...cs.flat()].every(x=>remaining.includes(Math.abs(x))),'nonremaining letter');
 return {rels:rs.filter(w=>w.length),cuffs:cs,moves,remaining};
}
function checkCertificate(s,cert){
 let proved=new Map();
 function apply(w,trace){
   w=w.slice();
   for(let [j,k] of trace){
      let q=proved.get(j);assert(q&&k>=0&&k+q.l.length<=w.length&&equal(w.slice(k,k+q.l.length),q.l),"invalid reduction");
      w.splice(k,q.l.length,...q.r)
   }
   return w
 }
 let gs=new Set(s.remaining);
 let checked=[];
 for(let q of cert.rules){
   let p=q.pr,A,B;
   if(p.free!==undefined){
      assert(gs.has(Math.abs(p.free)),"not genuine generator");
      A=[p.free,-p.free];B=[];
   }else if(p.rel!==undefined){
      let r=s.rels[p.rel],v=p.v;
      assert(r&&v.length===r.length&&[r,inv(r)].some(w=>w.some((_,i)=>equal([...w.slice(i),...w.slice(0,i)],v))),"not actual rotated relator");
      assert(0<=p.k&&p.k<=v.length,"split");
      A=v.slice(0,p.k);B=inv(v.slice(p.k));
   }else{
      let a=proved.get(p.i),b=proved.get(p.j);assert(a&&b,"unproved overlap");
      assert(p.kind==="overlap"&&p.k>0&&p.k<=a.l.length&&p.k<=b.l.length&&equal(a.l.slice(-p.k),b.l.slice(0,p.k)),"bad overlap");
      A=[...a.r,...b.l.slice(p.k)];
      B=[...a.l.slice(0,-p.k),...b.r];
   }
   let L=apply(A,p.traceA),R=apply(B,p.traceB);if(p.swap)[L,R]=[R,L];
   assert(equal(L,q.l)&&equal(R,q.r),"certificate endpoints");
   assert(!proved.has(q.id),"duplicate rule");
   proved.set(q.id,q);checked.push({id:q.id,inputA:A,inputB:B,l:L,r:R});
 }
 let final=cert.traces.map(t=>{
   let input=t.source.flatMap(x=>x>0?s.cuffs[x-1]:inv(s.cuffs[-x-1]));
   let output=apply(input,t.trace);
   assert(equal(output,t.w),"wrong final result");
   return {...t,input};
 });
 assert(equal(final[0].w,final[1].w),"different words");
 let sourceKernel=red([...final[0].source,...inv(final[1].source)]),abel=[0,0,0,0];
 for(let g of sourceKernel)abel[Math.abs(g)-1]+=Math.sign(g);
 assert(abel.some(x=>x!==0),"source homology vanishes");
 return {checked,final,sourceKernel,abel}
}

/* Literal 16 P2/E2 one-length-2-closed necessary records after true face-sign
 * parity and all previous filters. Independently regenerate with prior exact
 * new nesting parity replay keys 1/2/2/2 and 3/2/2/2, DETAIL=true. */
const sourceCensus=[{"key":"1/2/2/2","record":{"seq":[0,3,1,4,2,5],"mask":0,"ds":2,"tracks":[[6,0,3,7],[10,1,4,11],[8,0,3,13],[12,2,5,9],[1,4],[2,5]],"vc":[0,1,0,0,1,0,0,0,0,0,1,1,0,0],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[2,2,2,"5","5",2,2,"5","5"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[1,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"1/2/2/2","record":{"seq":[0,3,1,4,2,5],"mask":18,"ds":1,"tracks":[[6,0,3,7],[10,1,4,11],[8,2,5,13],[12,0,3,9],[1,4],[2,5]],"vc":[0,1,0,0,1,0,0,0,0,0,1,1,0,0],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[2,2,2,"5","5",2,2,"5","5"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[1,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"1/2/2/2","record":{"seq":[0,3,1,4,2,5],"mask":36,"ds":2,"tracks":[[6,0,3,7],[10,1,4,11],[8,0,3,13],[12,2,5,9],[2,5],[1,4]],"vc":[0,1,0,0,1,0,0,0,0,0,1,1,0,0],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[1,2,2,"5","5",2,2,"5","5"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[2,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"1/2/2/2","record":{"seq":[0,3,1,4,2,5],"mask":54,"ds":1,"tracks":[[6,0,3,7],[10,1,4,11],[8,2,5,13],[12,0,3,9],[2,5],[1,4]],"vc":[0,1,0,0,1,0,0,0,0,0,1,1,0,0],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[1,2,2,"5","5",2,2,"5","5"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[2,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"1/2/2/2","record":{"seq":[0,3,1,4,5,2],"mask":0,"ds":2,"tracks":[[6,0,3,7],[10,1,4,11],[8,0,3,13],[12,2,5,9],[4,1],[5,2]],"vc":[0,1,0,0,1,0,0,0,0,0,1,1,0,0],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[2,2,2,"5","5",2,2,"5","5"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[1,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"1/2/2/2","record":{"seq":[0,3,1,4,5,2],"mask":18,"ds":1,"tracks":[[6,0,3,7],[10,1,4,11],[8,2,5,13],[12,0,3,9],[4,1],[5,2]],"vc":[0,1,0,0,1,0,0,0,0,0,1,1,0,0],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[2,2,2,"5","5",2,2,"5","5"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[1,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"1/2/2/2","record":{"seq":[0,3,1,4,5,2],"mask":36,"ds":2,"tracks":[[6,0,3,7],[10,1,4,11],[8,0,3,13],[12,2,5,9],[5,2],[4,1]],"vc":[0,1,0,0,1,0,0,0,0,0,1,1,0,0],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[1,2,2,"5","5",2,2,"5","5"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[2,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"1/2/2/2","record":{"seq":[0,3,1,4,5,2],"mask":54,"ds":1,"tracks":[[6,0,3,7],[10,1,4,11],[8,2,5,13],[12,0,3,9],[5,2],[4,1]],"vc":[0,1,0,0,1,0,0,0,0,0,1,1,0,0],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[1,2,2,"5","5",2,2,"5","5"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[2,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"3/2/2/2","record":{"seq":[0,3,4,1,2,5],"mask":0,"ds":2,"tracks":[[6,0,3,9],[10,1,4,13],[7,3,0,12],[11,5,2,8],[1,4],[2,5]],"vc":[0,1,0,0,1,0,0,0,0,0,1,0,0,1],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[2,2,2,"6","6",2,2,"6","6"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[1,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"3/2/2/2","record":{"seq":[0,3,4,1,2,5],"mask":18,"ds":1,"tracks":[[6,0,3,9],[10,1,4,13],[7,5,2,12],[11,3,0,8],[1,4],[2,5]],"vc":[0,1,0,0,1,0,0,0,0,0,1,0,0,1],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[2,2,2,"a","a",2,2,"a","a"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[1,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"3/2/2/2","record":{"seq":[0,3,4,1,2,5],"mask":36,"ds":2,"tracks":[[6,0,3,9],[10,1,4,13],[7,3,0,12],[11,5,2,8],[2,5],[1,4]],"vc":[0,1,0,0,1,0,0,0,0,0,1,0,0,1],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[1,2,2,"6","6",2,2,"6","6"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[2,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"3/2/2/2","record":{"seq":[0,3,4,1,2,5],"mask":54,"ds":1,"tracks":[[6,0,3,9],[10,1,4,13],[7,5,2,12],[11,3,0,8],[2,5],[1,4]],"vc":[0,1,0,0,1,0,0,0,0,0,1,0,0,1],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[1,2,2,"a","a",2,2,"a","a"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[2,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"3/2/2/2","record":{"seq":[0,3,4,1,5,2],"mask":0,"ds":2,"tracks":[[6,0,3,9],[10,1,4,13],[7,3,0,12],[11,5,2,8],[4,1],[5,2]],"vc":[0,1,0,0,1,0,0,0,0,0,1,0,0,1],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[2,2,2,"6","6",2,2,"6","6"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[1,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"3/2/2/2","record":{"seq":[0,3,4,1,5,2],"mask":18,"ds":1,"tracks":[[6,0,3,9],[10,1,4,13],[7,5,2,12],[11,3,0,8],[4,1],[5,2]],"vc":[0,1,0,0,1,0,0,0,0,0,1,0,0,1],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[2,2,2,"a","a",2,2,"a","a"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[1,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"3/2/2/2","record":{"seq":[0,3,4,1,5,2],"mask":36,"ds":2,"tracks":[[6,0,3,9],[10,1,4,13],[7,3,0,12],[11,5,2,8],[5,2],[4,1]],"vc":[0,1,0,0,1,0,0,0,0,0,1,0,0,1],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[1,2,2,"6","6",2,2,"6","6"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[2,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}},{"key":"3/2/2/2","record":{"seq":[0,3,4,1,5,2],"mask":54,"ds":1,"tracks":[[6,0,3,9],[10,1,4,13],[7,5,2,12],[11,3,0,8],[5,2],[4,1]],"vc":[0,1,0,0,1,0,0,0,0,0,1,0,0,1],"cf":[[0,1,2,3,7,8,9],[4,5,6]],"fOut":9,"passing":[{"parent":[-1,0],"total":18,"base":6,"short":6,"nullBase":2,"nullShort":2,"monoBase":6,"monoShort":6,"monoNullBase":2,"monoNullShort":2,"local":[{"t":6,"b":2,"s":2,"mb":2,"ms":2,"groups":[[1,2,2,"a","a",2,2,"a","a"]]},{"t":3,"b":3,"s":3,"mb":3,"ms":3,"groups":[[2,1,1,"1","1",1,1,"1","1"],[0,2,2,"6","6",2,2,"6","6"]]}]}]}}];
const certificates=[{"id":1,"pivots":[[4,7],[7,5],[0,3],[2,8],[3,4],[1,12]],"certificate":{"traces":[{"source":[-1],"trace":[],"w":[17,-18,-17]},{"source":[2],"trace":[],"w":[17,-18,-17]}],"rules":[]}},{"id":3,"pivots":[[4,8],[6,5],[0,3],[2,7],[1,6]],"certificate":{"traces":[{"source":[-1],"trace":[],"w":[17,-18,-17]},{"source":[2],"trace":[],"w":[17,-18,-17]}],"rules":[]}},{"id":5,"pivots":[[4,8],[7,5],[0,3],[2,7],[3,4],[1,12]],"certificate":{"traces":[{"source":[-1],"trace":[],"w":[17,-18,-17]},{"source":[2],"trace":[],"w":[17,-18,-17]}],"rules":[]}},{"id":7,"pivots":[[4,7],[6,5],[0,3],[2,8],[1,6]],"certificate":{"traces":[{"source":[-1],"trace":[],"w":[17,-18,-17]},{"source":[2],"trace":[],"w":[17,-18,-17]}],"rules":[]}},{"id":9,"pivots":[[4,8],[7,5],[0,3],[2,7],[3,4],[1,12]],"certificate":{"traces":[{"source":[-1],"trace":[],"w":[17,-18,-17]},{"source":[2],"trace":[],"w":[17,-18,-17]}],"rules":[]}},{"id":11,"pivots":[[4,7],[6,5],[0,3],[2,8],[1,6]],"certificate":{"traces":[{"source":[-1],"trace":[],"w":[17,-18,-17]},{"source":[2],"trace":[],"w":[17,-18,-17]}],"rules":[]}},{"id":13,"pivots":[[4,7],[7,5],[0,3],[2,8],[3,4],[1,12]],"certificate":{"traces":[{"source":[-1],"trace":[],"w":[17,-18,-17]},{"source":[2],"trace":[],"w":[17,-18,-17]}],"rules":[]}},{"id":15,"pivots":[[4,8],[6,5],[0,3],[2,7],[1,6]],"certificate":{"traces":[{"source":[-1],"trace":[],"w":[17,-18,-17]},{"source":[2],"trace":[],"w":[17,-18,-17]}],"rules":[]}},{"id":17,"pivots":[[4,7],[7,5],[1,12],[0,4],[2,8]],"certificate":{"traces":[{"source":[-1],"w":[17,-18,-17],"trace":[]},{"source":[4],"w":[17,-18,-17],"trace":[[44,1]]}],"rules":[{"id":44,"l":[3,-18,-3],"r":[-18],"pr":{"rel":1,"v":[-18,3,18,-3],"k":1,"traceA":[],"traceB":[],"swap":true}}]}},{"id":19,"pivots":[[4,8],[6,5],[5,7],[1,12],[2,6]],"certificate":{"traces":[{"source":[-1],"w":[17,-18,-17],"trace":[]},{"source":[4],"w":[17,-18,-17],"trace":[[40,1]]}],"rules":[{"id":40,"l":[3,-18,-3],"r":[-18],"pr":{"rel":1,"v":[-18,3,18,-3],"k":1,"traceA":[],"traceB":[],"swap":true}}]}},{"id":21,"pivots":[[4,8],[7,5],[1,12],[0,4],[2,7]],"certificate":{"traces":[{"source":[-1],"w":[17,-18,-17],"trace":[]},{"source":[4],"w":[17,-18,-17],"trace":[[44,1]]}],"rules":[{"id":44,"l":[3,-18,-3],"r":[-18],"pr":{"rel":1,"v":[-18,3,18,-3],"k":1,"traceA":[],"traceB":[],"swap":true}}]}},{"id":23,"pivots":[[4,7],[6,5],[5,8],[1,12],[2,6]],"certificate":{"traces":[{"source":[-1],"w":[17,-18,-17],"trace":[]},{"source":[4],"w":[17,-18,-17],"trace":[[40,1]]}],"rules":[{"id":40,"l":[3,-18,-3],"r":[-18],"pr":{"rel":1,"v":[-18,3,18,-3],"k":1,"traceA":[],"traceB":[],"swap":true}}]}},{"id":25,"pivots":[[4,8],[7,5],[1,12],[0,4],[2,7]],"certificate":{"traces":[{"source":[-1],"w":[17,-18,-17],"trace":[]},{"source":[4],"w":[17,-18,-17],"trace":[[44,1]]}],"rules":[{"id":44,"l":[3,-18,-3],"r":[-18],"pr":{"rel":1,"v":[-18,3,18,-3],"k":1,"traceA":[],"traceB":[],"swap":true}}]}},{"id":27,"pivots":[[4,7],[6,5],[5,8],[1,12],[2,6]],"certificate":{"traces":[{"source":[-1],"w":[17,-18,-17],"trace":[]},{"source":[4],"w":[17,-18,-17],"trace":[[40,1]]}],"rules":[{"id":40,"l":[3,-18,-3],"r":[-18],"pr":{"rel":1,"v":[-18,3,18,-3],"k":1,"traceA":[],"traceB":[],"swap":true}}]}},{"id":29,"pivots":[[4,7],[7,5],[1,12],[0,4],[2,8]],"certificate":{"traces":[{"source":[-1],"w":[17,-18,-17],"trace":[]},{"source":[4],"w":[17,-18,-17],"trace":[[44,1]]}],"rules":[{"id":44,"l":[3,-18,-3],"r":[-18],"pr":{"rel":1,"v":[-18,3,18,-3],"k":1,"traceA":[],"traceB":[],"swap":true}}]}},{"id":31,"pivots":[[4,8],[6,5],[5,7],[1,12],[2,6]],"certificate":{"traces":[{"source":[-1],"w":[17,-18,-17],"trace":[]},{"source":[4],"w":[17,-18,-17],"trace":[[40,1]]}],"rules":[{"id":40,"l":[3,-18,-3],"r":[-18],"pr":{"rel":1,"v":[-18,3,18,-3],"k":1,"traceA":[],"traceB":[],"swap":true}}]}}];
function componentLabels(z){
 let uf=Array.from({length:14},(_,i)=>i);function find(a){while(uf[a]!==a)a=uf[a];return a}
 for(let d=0;d<z.dartsV.length;d+=2)uf[find(z.dartsV[d])]=find(z.dartsV[d+1]);
 let uv=[find(6)];for(let i=0;i<14;i++){let a=find(i);if(!uv.includes(a))uv.push(a)}
 return Array.from({length:14},(_,i)=>uv.indexOf(find(i)))
}
function expandRoster(){
 let arr=[];
 for(let x of sourceCensus){
  let r=x.record,p=+x.key[0];assert(x.key===p+"/2/2/2"&&(p===1||p===3),"stratum");
  let z=makeCfg(r.seq,2,2,[2],p,r.mask,r.ds);
  assert(z&&z.ncomp===2&&equal(z.traces.map(t=>t.vs),r.tracks),"genuine graph");
  let vc=componentLabels(z),cf=[[],[]];
  for(let i=0;i<z.faces.length;i++){let f=z.faces[i],g=vc[z.dartsV[f[0]]];assert(f.every(d=>vc[z.dartsV[d]]===g),"face component");cf[g].push(i)}
  let fOut=z.faces.findIndex(f=>f.includes(z.boundaryOut[0]));
  assert(equal(vc,r.vc)&&equal(cf,r.cf)&&fOut===r.fOut,"actual census faces");
  let count=0;for(let v of r.passing){
    if(!v.monoNullShort)continue;assert(equal(v.parent,[-1,0])&&v.monoNullShort===2,"parent pass");
    let pa=cf[0].filter(i=>i!==fOut),ch=cf[1],L=[pa,ch];assert(v.local.length===2,"local components");
    let gs=v.local.map((q,i)=>q.groups.map(g=>{
      let [sig,b,s,bm,sm,mb,ms,mbm,msm]=g;assert(sig>=0&&sig<=3&&ms<=s&&mb<=b,"local group count");
      let B=BigInt("0x"+msm),S=BigInt("0x"+sm);assert((B&S)===B,"new mask subset");
      let list=L[i].filter((_,k)=>((B>>BigInt(k))&1n)===1n);
      assert(list.length===ms&&(B>>BigInt(L[i].length))===0n,"local short mono mask");
      return {sig,list}
    }));
    for(let g0 of gs[0])for(let g1 of gs[1]){
      assert((g0.sig&g1.sig)===0,"local signature overlap");
      let k=g0.sig|g1.sig;if((k&1)!==((k>>1)&1))continue; // one true closed pair has two tracks
      for(let pface of g0.list)for(let cface of g1.list){arr.push({p,P:2,E:2,cl:[2],seq:r.seq,mask:r.mask,ds:r.ds,tracks:r.tracks,pface,cface});count++}
    }
  }
  assert(count===2,"two actual compatible placements");
 }
 assert(arr.length===32&&new Set(arr.map(c=>JSON.stringify(c))).size===32,"32 unique necessary placements");
 return arr
}
let roster=expandRoster(),hit=new Map(certificates.map(c=>[c.id,c])),by={};
for(let i=0;i<roster.length;i++){
 let c=roster[i],z=makeCfg(c.seq,c.P,c.E,c.cl,c.p,c.mask,c.ds),b=build(z,c.pface,c.cface),q=hit.get(i);
 let stat=by[c.p]??(by[c.p]={placements:0,explicitKernel:0});stat.placements++;
 if(!q){console.log(JSON.stringify({id:i,c,certificate:"not supplied"}));continue}
 let s=applyPivots(b,q.pivots),proof=checkCertificate(s,q.certificate);stat.explicitKernel++;
 console.log(JSON.stringify({id:i,c,sourceDarts:z.dartsV,sourceRotations:z.rots,sourceFaces:z.faces,group:b,simplified:s,certificate:q.certificate,proof}))
}
console.log(JSON.stringify({labeledSkeletons:sourceCensus.length,previousParityCompatiblePlacements:roster.length,explicitKernel:certificates.length,remaining:roster.length-certificates.length,by,scope:"actual P2/E2 positive-visit closed2 disconnected parity-compatible placement subset only"}))
