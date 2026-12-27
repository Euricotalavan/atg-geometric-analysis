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


// SOURCE is the literal concatenation of the two exact prior P2/E2;C2 JSONL output parts.
// Only the 32 numbered placement rows are consumed. The prior independently
// checked replay verifies their parity-compatible census coverage.
const records=SOURCE.trim().split('\n').map(JSON.parse).filter(x=>Number.isInteger(x.id));
if(records.length!==32||records.some((x,i)=>x.id!==i))throw Error('exact placement roster');
const out=[];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
for(const rec of records){
 const c=rec.c,z=makeCfg(c.seq,c.P,c.E,c.cl,c.p,c.mask,c.ds);
 if(!z||z.ncomp!==2||c.P!==2||c.E!==2||!eq(c.cl,[2])||!eq(z.traces.map(t=>t.vs),c.tracks))throw Error('old actual roster mismatch');
 const p=z.traces[0].ds[1],pv=z.traces[0].vs.slice(1,3);
 let mates=z.traces.slice(2,4).filter(t=>eq(t.vs.slice(1,3).slice().sort((a,b)=>a-b),pv.slice().sort((a,b)=>a-b)));
 if(mates.length!==1||pv[0]===pv[1]||pv.some(v=>v>=6)||Math.floor(pv[0]/3)===Math.floor(pv[1]/3))throw Error('physical central tracks');
 let e=mates[0].ds[1],pair=[p>>1,e>>1].sort((a,b)=>a-b);
 let digons=z.faces.map((f,i)=>({f,i})).filter(({f})=>f.length===2&&eq(f.map(d=>d>>1).sort((a,b)=>a-b),pair));
 if(digons.length!==1||digons[0].f.some(d=>z.boundaryOut.includes(d)||z.boundaryOut.includes(d^1)))throw Error('true root digon');
 let {i:face,f}=digons[0];
 if(z.of===z.faces[face]||f.some(d=>z.dartsV[d]>=6))throw Error('not actual interior digon');
 // Recompute physical connected components (displayed only).
 const V=Array.from({length:14},(_,i)=>i);
 function find(v){while(V[v]!==v)v=V[v];return v}
 for(let d=0;d<z.dartsV.length;d+=2){let a=find(z.dartsV[d]),b=find(z.dartsV[d+1]);V[a]=b}
 const root=find(6),child=find(10);
 if(root===child||f.some(d=>find(z.dartsV[d])!==root)||z.faces[c.pface].some(d=>find(z.dartsV[d])!==root)||z.faces[c.cface].some(d=>find(z.dartsV[d])!==child))throw Error('wrong physical placement');
 // The child has the actual two preserved singleton contacts and no others.
 const childMarks=[0,1,2,3].filter(j=>find(10+j)===child);
 if(!eq(childMarks,[0,c.p]))throw Error('singleton child contact allocation');
 let empty=c.pface!==face;
 if(empty!==(rec.certificate==='not supplied')||empty!==(rec.id%2===0))throw Error('complementary exact parent face');
 // Optional auxiliary register: the two true closed member circles and
 // physical two-face disk decomposition of each, both containing a central
 // P or E segment. No global projection conclusion from these counts.
 const closed=z.traces.slice(4),fourFaces=[];
 for(let k=0;k<2;k++){
   let t=closed[k],es=t.ds.map(d=>d>>1),vv=t.vs.slice().sort((a,b)=>a-b);
   if(t.vs.length!==2||t.vs[0]===t.vs[1]||es[0]===es[1])throw Error('closed member circle');
   let tmate=z.traces.slice(0,4).filter(q=>eq(q.vs.slice(1,3).slice().sort((a,b)=>a-b),vv));
   if(tmate.length!==1)throw Error('closed disk transverse central arc');
   let central=tmate[0].ds[1]>>1,ds=[];
   for(let ce of es){
     let q=z.faces.map((f,i)=>({f,i})).filter(({f})=>f.length===2&&eq(f.map(d=>d>>1).sort((a,b)=>a-b),[ce,central].sort((a,b)=>a-b)));
     if(q.length!==1)throw Error('closed member paired 2digon faces');
     ds.push(q[0].i);
   }
   if(ds[0]===ds[1]||ds.includes(c.pface)||ds.includes(c.cface))throw Error('actual embedded closed disk faces');
   fourFaces.push({vertices:t.vs,closedDarts:t.ds,centralDart:tmate[0].ds[1],faces:ds});
 }
 if(fourFaces.flatMap(x=>x.faces).some(i=>i===face)||new Set(fourFaces.flatMap(x=>x.faces)).size!==4)throw Error('three actual disks distinct');
 out.push({id:rec.id,p:c.p,seq:c.seq,mask:c.mask,ds:c.ds,rootFace:face,rootDarts:f,vertices:f.map(d=>z.dartsV[d]),pCentral:p,eCentral:e,parent:c.pface,childExterior:c.cface,childMarks,displayedDigonEmpty:empty,closedDisks:fourFaces});
}
for(const x of out)console.log(JSON.stringify(x));
console.log(JSON.stringify({placements:out.length,empty:out.filter(x=>x.displayedDigonEmpty).length,filled:out.filter(x=>!x.displayedDigonEmpty).length,emptyIDs:out.filter(x=>x.displayedDigonEmpty).map(x=>x.id)}));
