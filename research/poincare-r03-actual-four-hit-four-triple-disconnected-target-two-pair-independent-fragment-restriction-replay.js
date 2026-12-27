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
  for(let v=0;v<14;v++)if(find(v)===v){ncomp++;/* Defer planarity until the computational zero-visit dummy edges have been deleted. */}
  // With positive vertex rotation the face walk next(reverse(d)) traverses the exterior face of + oriented R cycle.
  let of=faces.find(f=>f.includes(boundaryOut[0]));if(of.length!==4||boundaryOut.some(d=>!of.includes(d)))throw Error('R exterior rotation');
  let pSimple=(new Set(traces[0].vs)).size===traces[0].vs.length;
  let simpleClosed=traces.filter(t=>t.closed).every(t=>new Set(t.vs).size===t.vs.length);
  let recurs=traces.filter(t=>new Set(t.vs).size<t.vs.length).length;
  return {ncomp,pSimple,simpleClosed,recurs,rots,dartsV,traces,faces,of,vinfo,boundaryOut,ends};
}


// Independent local checker. The exact former t2 makeCfg code builds the
// rotations with the other interval represented temporarily by two zero-visit
// dummy edges. Delete both dummy edges BEFORE computing any planarity, physical
// connectivity or face tests. Thus no actual zero-visit other interval is assumed.
const shapes=[[2,4],[2,2,2],[4,2],[6]];
function alt(seq,shape){let at=0;for(let l of shape){for(let j=1;j<l;j++)if(Math.floor(seq[at+j]/3)===Math.floor(seq[at+j-1]/3))return false;at+=l}return true}
function restrict(z,p,g){
 let del=new Set(),dummy=g===0?[2,3]:[0,1];for(let i of dummy)for(let d of z.traces[i].ds){del.add(d);del.add(d^1)}
 if(del.size!==4)throw Error('exact two dummy pairs');
 let rot=z.rots.map(r=>r.filter(d=>!del.has(d))),du=rot.flat();
 let nx=[];for(let r of rot)for(let j=0;j<r.length;j++)nx[r[j]]=r[(j+1)%r.length];
 const a=Array.from({length:14},()=>[]);for(let d of du)if(!(d&1)){a[z.dartsV[d]].push(z.dartsV[d^1]);a[z.dartsV[d^1]].push(z.dartsV[d]);}
 let vc=Array(14).fill(-1),N=0;
 for(let v of [6,...Array.from({length:14},(_,i)=>i)])if(rot[v].length&&vc[v]===-1){let q=[v];vc[v]=N;while(q.length){let x=q.shift();for(let y of a[x])if(vc[y]===-1){vc[y]=N;q.push(y)}}N++}
 let chi=Array(N).fill(0);for(let c of vc)if(c>=0)chi[c]++;for(let d of du)if(!(d&1))chi[vc[z.dartsV[d]]]--;
 let seen=new Set(),faces=[],cf=Array.from({length:N},()=>[]),fc=[];
 for(let d of du.slice().sort((a,b)=>a-b))if(!seen.has(d)){let f=[],j=d,c=vc[z.dartsV[d]];do{if(seen.has(j))throw Error('restricted face permutation');seen.add(j);f.push(j);j=nx[j^1]}while(j!==d);cf[c].push(faces.length);fc.push(c);faces.push(f);chi[c]++}
 let fOut=faces.findIndex(f=>f.includes(z.boundaryOut[0]));if(fOut<0||!z.boundaryOut.every(d=>faces[fOut].includes(d))||faces[fOut].length!==4)throw Error('outer retained');
 if(chi.some(x=>x!==2))return {planar:false};
 let pressure=N<=2&&[0,1,2,3].every(j=>vc[10+j]<0||j===0||j===p||vc[10+j]===0)&&(N===1||vc[10]===1&&vc[10+p]===1);
 if(!pressure)return {planar:true,pressure:false};
 let traces=z.traces.filter((_,i)=>!dummy.includes(i)),tag=[];
 for(let i=0;i<traces.length;i+=2){let a=traces[i],b=traces[i+1];for(let j=0;j<a.ds.length;j++)tag[a.ds[j]>>1]=tag[b.ds[j]>>1]=(i>>1)+':'+j}
 let dg=Array.from({length:N},()=>[]);
 for(let i=0;i<faces.length;i++){
   let f=faces[i];if(f.length!==2)continue;
   let [x,y]=f.map(d=>z.dartsV[d]);
   if(x>=6||y>=6||x===y||Math.floor(x/3)===Math.floor(y/3))continue;
   if((f[0]>>1)===(f[1]>>1)||tag[f[0]>>1]===undefined||tag[f[0]>>1]===tag[f[1]>>1]||fOut===i)throw Error('not genuine restricted physical digon');
   dg[fc[i]].push({vertices:[x,y].sort((a,b)=>a-b),segments:f.map(d=>tag[d>>1]).sort()});
 }
 for(let ff of dg)ff.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
 return {planar:true,pressure:true,N,rootFaces:cf[0].length,childFaces:cf[1]?.length||0,rootDigons:dg[0],specialDigons:dg[1]||[],tracks:traces.map(t=>t.vs)}
}
let records=[],sum=[];
for(let p of [1,3]){
 let grouped=[[],[]],ss=[];
 for(let g of [0,1])for(let s=0;s<4;s++){
  let shape=shapes[s],count={p,g,s,total:0,alternating:0,planar:0,pressure:0,rootDigons:{}};
  for(let seq of perm){if(seq[0]!==0||seq.find(q=>q>=3)!==3)continue;let yes=alt(seq,shape);for(let mask=0;mask<64;mask++){if(mask&9)continue;for(let ds=0;ds<4;ds++){
    count.total++;if(!yes)continue;count.alternating++;
    let z=makeCfg(seq,g===0?shape[0]:0,g===1?shape[0]:0,shape.slice(1),p,mask,ds);
    let a=restrict(z,p,g);if(!a.planar)continue;count.planar++;if(!a.pressure)continue;count.pressure++;
    count.rootDigons[a.rootDigons.length]=(count.rootDigons[a.rootDigons.length]||0)+1;
    if(g===0&&a.rootDigons.length<2)throw Error('insufficient local P physical digons');
    let row={p,g,shape,seq,mask,ds,...a};records.push(row);grouped[g].push(row)
  }}}
  ss.push(count);
 }
 let products=0,placements=0;
 for(let a of grouped[0])for(let b of grouped[1]){
   products++;
   if(b.N!==1)throw Error('E root only');
   // For genuine planar joint graph, root V and E both add with the four
   // common outer vertices/edges counted once. Hence the joined root face
   // count is a.rootFaces+b.rootFaces-2 and the actual special faces persist.
   // Counting all products here remains an overinclusive check.
   let f=a.rootFaces+b.rootFaces-2;
   if(f<2)throw Error('joint bounded face count');
   placements+=a.N===1?1:(f-1)*a.childFaces;
 }
 sum.push({p,local:ss,products,placements})
}
for(let x of records)console.log(JSON.stringify(x));
console.log(JSON.stringify({sum,records:records.length}));
