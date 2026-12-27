// R652: necessary physical spherical ribbon for actual
// t_Delta=4, width4 at lex minimum, nonroot with v=4. No realization assertion.
// Physical labels 3*j+0 nonroot, 3*j+1,2 root, j=[A1,B1,B2,A2].
// Residual pairs join the two root labels. No cap, face-sign, winding,
// lower hyperbolicity, or paired-null condition is used by this replay.
const pairs=[[0,1],[0,2],[1,2]];
const lP=2, cSeq=[1,3,6,10,7,4], pSeq=[0,9], rem=[2,5,8,11];
function permutations(xs){return xs.length?xs.flatMap((v,i)=>permutations(xs.filter((x,j)=>j!==i)).map(p=>[v,...p])):[[]];}
const orders=permutations(rem), shapes=[[0,4],[0,2,2],[2,2],[4]];
function signCross(a,b){if(a===b)throw Error();const k=3-a-b;return [k, ((a+1)%3===b)?1:-1]}
function det(a,b,c){if(a===b||b===c||a===c)return 0;return (a+1)%3===b?1:-1}
function makeCfg(seq,lP,lE,cl,p,mask,dMask){
  let arcs=[],vinfo=Array.from({length:12},()=>[]),ends=Array(8).fill(-1),rots=Array(20),traces=[];
  let dartsV=[];
  function edge(v,w){let d=dartsV.length;dartsV.push(v,w);return [d,d+1]}
  let rem=[1,2,3].filter(x=>x!==p),start=0;
  let lens=[lP,lE,...cl];
  for(let ci=0;ci<lens.length;ci++){
    let l=lens[ci],list=seq.slice(start,start+l);start+=l;
    for(let role=0;role<2;role++){
      let vs=[],ids=[];
      if(ci<2)vs.push(ci===0?(role===0?12:16):(role===0?12+rem[0]:16+rem[0]));
      for(let q of list){let a=pairs[q%3][0],b=pairs[q%3][1];if(mask>>q&1)[a,b]=[b,a];vs.push((q/3|0)*3+(role===0?a:b));ids.push([q,a,b]);}
      if(ci<2)vs.push(ci===0?(role===0?12+p:16+p):(role===0?16+rem[1]:12+rem[1]));
      let closed=ci>=2,ins=[],outs=[];
      for(let i=0;i<vs.length-(closed?0:1);i++){let j=(i+1)%vs.length,[d,e]=edge(vs[i],vs[j]);outs[i]=d;ins[j]=e;}
      let s=ci===0?-1:1;
      for(let i=0;i<l;i++){let off=i+(closed?0:1),[q,a,b]=ids[i];let [dir,sgn]=signCross(a,b);vinfo[vs[off]].push([outs[off],ins[off],dir,sgn*s,q,ci,role]);}
      if(!closed){ends[vs[0]-12]=outs[0];ends[vs[vs.length-1]-12]=ins[vs.length-1];}
      traces.push({ci,role,closed,vs,ds:outs});
    }
  }
  let boundaryOut=[],boundaryIn=[];
  for(let i=0;i<4;i++){let [d,e]=edge(12+i,12+(i+1)%4);boundaryOut[i]=d;boundaryIn[(i+1)%4]=e}
  for(let i=0;i<4;i++){rots[12+i]=[boundaryOut[i],ends[i],boundaryIn[i]];rots[16+i]=[ends[4+i]]}
  for(let v=0;v<12;v++){let z=vinfo[v];if(z.length!==2)throw Error('incidence');let [x,y]=z,[ox,ix,dx,sx]=x,[oy,iy,dy,sy]=y;let dr=det(dx,dy,v%3)*sx*sy*((dMask>>(v/3|0)&1)?-1:1);if(!dr)throw Error('rotation');rots[v]=dr>0?[ox,oy,ix,iy]:[ox,iy,ix,oy]}
  let next=Array(dartsV.length),parent=Array.from({length:20},(_,i)=>i);
  function find(i){while(parent[i]!==i){i=parent[i]}return i}
  for(let i=0;i<20;i++){let r=rots[i];for(let j=0;j<r.length;j++)next[r[j]]=r[(j+1)%r.length]}
  for(let i=0;i<dartsV.length;i+=2){let x=find(dartsV[i]),y=find(dartsV[i+1]);parent[x]=y}
  let chi=Array(20).fill(0);
  for(let v=0;v<20;v++)chi[find(v)]++;
  for(let i=0;i<dartsV.length;i+=2)chi[find(dartsV[i])]--;
  let seen=Array(dartsV.length).fill(false),faces=[];
  for(let d=0;d<dartsV.length;d++)if(!seen[d]){let j=d,cy=[];do{seen[j]=true;cy.push(j);j=next[j^1]}while(j!==d);chi[find(dartsV[d])]++;faces.push(cy)}
  let ncomp=0;
  for(let v=0;v<20;v++)if(find(v)===v){ncomp++;if(chi[v]!==2)return null;}
  // With positive vertex rotation the face walk next(reverse(d)) traverses the exterior face of + oriented R cycle.
  let of=faces.find(f=>f.includes(boundaryOut[0]));if(of.length!==4||boundaryOut.some(d=>!of.includes(d)))throw Error('R exterior rotation');
  let pSimple=(new Set(traces[0].vs)).size===traces[0].vs.length;
  let simpleClosed=traces.filter(t=>t.closed).every(t=>new Set(t.vs).size===t.vs.length);
  let recurs=traces.filter(t=>new Set(t.vs).size<t.vs.length).length;
  return {ncomp,pSimple,simpleClosed,recurs,rots,dartsV,traces,faces,of,vinfo,boundaryOut,ends};
}

// R648 — exact necessary disconnected ribbon placement, after actual target-alternation restriction.

function ribbon(z){
 const {dartsV:dv,faces,traces,boundaryOut}=z, seen=Array(20).fill(-1), adj=Array.from({length:20},()=>[]);
 for(let d=0;d<dv.length;d+=2){const x=dv[d],y=dv[d^1];adj[x].push(y);adj[y].push(x);}
 const comps=[];
 for(const x of [12,...Array.from({length:20},(_,i)=>i)]) if(seen[x]<0){
   const Q=[x];seen[x]=comps.length;
   for(let j=0;j<Q.length;j++)for(const y of adj[Q[j]])if(seen[y]<0){seen[y]=seen[x];Q.push(y);}
   comps.push(Q.sort((a,b)=>a-b));
 }
 const cf=Array.from({length:comps.length},()=>[]), fOut=faces.findIndex(f=>f.includes(boundaryOut[0]));
 if(fOut<0||faces[fOut].length!==4||!boundaryOut.every(d=>faces[fOut].includes(d)))throw Error("bad actual outer face");
 for(let i=0;i<faces.length;i++){const c=seen[dv[faces[i][0]]];if(faces[i].some(d=>seen[dv[d]]!==c))throw Error("face crosses components");cf[c].push(i);}
 const id=[];
 for(let j=0;j<traces.length;j+=2){const A=traces[j],B=traces[j+1];if(A.ds.length!==B.ds.length)throw Error("paired track length");
   for(let k=0;k<A.ds.length;k++){const a=A.ds[k]>>1,b=B.ds[k]>>1;if(a===b||id[a]!==undefined||id[b]!==undefined)throw Error("pair segment edge identification");id[a]=id[b]=j+":"+k;}}
 function digon(i){
   const f=faces[i]; if(f.length!==2||(f[0]>>1)===(f[1]>>1))return false;
   const v=dv[f[0]],w=dv[f[1]];if(v>=12||w>=12||v===w||Math.floor(v/3)===Math.floor(w/3))return false;
   if(dv[f[0]^1]!==w||dv[f[1]^1]!==v)throw Error("not a cyclic physical two-edge walk");
   const a=id[f[0]>>1],b=id[f[1]>>1];
   if(a===undefined||b===undefined||a===b)throw Error("not two genuinely distinct normalized segments");
   return true;
 }
 return {seen,comps,cf,fOut,digon};
}
const global={total:0,planar:0,rooted:0,actualC:0,basePlaces:0,digonFree:0,hist:{}};
const counts=[];
for(const p of [1,3])for(const shape of shapes){
 const lE=shape[0],cl=[6,...shape.slice(1)], ct={total:0,planar:0,rooted:0,actualC:0,basePlaces:0,digonFree:0,hist:{}};
 for(const ord of orders)for(let cRole=0;cRole<2;cRole++)for(let residual=0;residual<16;residual++)for(let ds=0;ds<16;ds++){
   const seq=[...pSeq,...ord.slice(0,lE),...cSeq,...ord.slice(lE)];
   let mask=(1<<0)|(1<<9);
   if(cRole)for(const q of cSeq)mask|=1<<q;
   for(let j=0;j<rem.length;j++)if(residual>>j&1)mask|=1<<rem[j];
   ct.total++;
   const z=makeCfg(seq,lP,lE,cl,p,mask,ds);if(!z)continue;
   ct.planar++;
   const {seen,comps,cf,fOut,digon}=ribbon(z);
   const forced=[0,3,6,9,16,16+p].sort((a,b)=>a-b);
   if(comps.length!==2||comps[1].join()!==forced.join())continue;
   ct.rooted++;
   const cf1=cf[1].slice().sort((a,b)=>z.faces[a].length-z.faces[b].length);
   if(cf1.length!==5||cf1.some((f,i)=>z.faces[f].length!==(i===0?2:4)))continue;
   const exterior=cf1[0];
   if(!digon(exterior)||z.faces[exterior].map(d=>z.dartsV[d]).sort((a,b)=>a-b).join()!=="3,6")continue;
   ct.actualC++;
   const rootDigons=cf[0].filter(f=>f!==fOut&&digon(f));
   ct.hist[rootDigons.length]=(ct.hist[rootDigons.length]||0)+1;
   for(const child of cf[0])if(child!==fOut){
     ct.basePlaces++;
     if(rootDigons.every(f=>f===child)){
       ct.digonFree++;
       console.log(JSON.stringify({kind:"SURVIVOR",p,shape,ord,cRole,residual,ds,child,exterior,rootDigons}));
     }
   }
 }
 for(const k of Object.keys(global))if(k!=="hist")global[k]+=ct[k];
 for(const k of Object.keys(ct.hist))global.hist[k]=(global.hist[k]||0)+ct.hist[k];
 counts.push({p,shape,...ct});
}
console.log(JSON.stringify({global,counts}));
