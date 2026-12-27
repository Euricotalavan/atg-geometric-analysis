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
 for(let ci=0;ci<2;ci++){
   let a=z.traces[2*ci],b=z.traces[2*ci+1];
   for(let i=0;i<a.ds.length;i++)assign([a.ds[i],b.ds[i]],(ci?'e':'p')+i)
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

// Two exact P5/E1 surviving opposite endpoint-pairing necessary skeletons.
function centralForm(w,a,b){
 let uv=[];
 for(let x of w){
   if(Math.abs(x)===a)uv.push([2,-Math.sign(x)]); // a=v^-1
   else if(Math.abs(x)===b){if(x>0)uv.push([1,1],[2,-1]);else uv.push([2,1],[1,-1]);} // b=u v^-1
   else throw Error('unexpected generator');
 }
 let z=0,stack=[];
 function add(g,k){
   let mod=g===1?2:3,q=Math.floor(k/mod);z+=q;k-=q*mod;if(!k)return;
   if(stack.length&&stack.at(-1)[0]===g){let old=stack.pop();add(g,old[1]+k)}
   else stack.push([g,k]);
 }
 for(let [g,k] of uv)add(g,k);
 return {uv,z,stack};
}
let cases=[[5,1,[0,3,2,4,1,5],22,2],[5,1,[0,3,2,4,1,5],54,1]];
for(let c of cases){
 let zz=makeCfg(c[2],c[0],c[1],[],2,c[3],c[4]);
 if(!zz||zz.ncomp!==1)throw Error('not connected planar skeleton');
 let b=build(zz),s=simplify(b),a=s.rels[0][0],mu=b.mu;
 if(JSON.stringify(s.rels[0])!==JSON.stringify([a,mu,-a,mu,a]))throw Error('first relation');
 for(let w of [...s.rels,...s.cuffs])if(w.some(x=>Math.abs(x)!==a&&Math.abs(x)!==mu))throw Error('other surviving letter');
 let positive=s.cuffs.map((w,i)=>i===0?w:inv(w));
 let forms=positive.map(w=>centralForm(w,a,mu)),relForms=s.rels.map(w=>centralForm(w,a,mu));
 if(relForms.some(f=>f.z||f.stack.length))throw Error('remaining relation not trivial');
 function same(f,g){return f.z===g.z&&JSON.stringify(f.stack)===JSON.stringify(g.stack)}
 if(!same(forms[0],forms[1])||!same(forms[0],forms[3]))throw Error('cuff equality failed');
 console.log(JSON.stringify({case:c,sourceVertexTracks:zz.traces.map(t=>t.vs),sourceDarts:zz.dartsV,sourceRotations:zz.rots,group:b,simplified:s,a,mu,positive,forms,relForms,kernel:{sourceCuffs:[0,1],word:'m0_based * m1_based',abelianization:[1,1,0,0]}}));
}
console.log(JSON.stringify({rows:2,explicitKernel:2,scope:'actual opposite-endpoint width-four two-triple P5/E1 skeletons, no realization assertion'}));
