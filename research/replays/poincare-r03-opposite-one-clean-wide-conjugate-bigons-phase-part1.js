const {N,W,stats}=(()=>{
const ns=(function(){
function assert(x,m){if(!x)throw Error(m);}
function ribbon(A,B,s){
 const E=[],R=[];
 for(let i=0;i<B.length;i++){
  const [a,A,b,B]=[4*i,4*i+1,4*i+2,4*i+3],o=s[i]===1?[a,b,A,B]:[a,B,A,b];
  for(let j=0;j<4;j++)R[o[j]]=o[(j+1)%4];
 }
 function join(C,u,v){for(let j=0;j<C.length;j++){
  const p=4*C[j]+u,q=4*C[(j+1)%C.length]+v;E[p]=q;E[q]=p;
 }}
 for(const C of A)join(C,0,1);join(B,2,3);
 return {E,R,...faces(E,R)};
}
function faces(E,R){
 const at=Array(E.length).fill(-1),F=[];
 for(let d=0;d<E.length;d++)if(at[d]<0){
    const C=[]; let k=d;
    do{assert(Number.isInteger(k)&&at[k]===-1,"not a permutation");at[k]=F.length;C.push(k);k=R[E[k]];}while(k!==d);
    F.push(C);
 }
 return {F,at};
}
function conn(n,pairs){
 const x=Array.from({length:n},(_,i)=>i);
 function root(i){while(x[i]!==i)i=x[i];return i;}
 for(const [i,j] of pairs)x[root(i)]=root(j);
 return x.every((_,i)=>root(i)===root(0));
}
function smallCycles(A){return [A,[A[0],A[2],A[1]]];}
function fold(n,arcs,base){
 const parent=Array.from({length:n},(_,i)=>i);
 const f=i=>parent[i]===i?i:parent[i]=f(parent[i]);
 for(const [u,k,v] of arcs)if(!k)parent[f(u)]=f(v);
 let D;
 for(;;){
   D=new Map;let changed=false;
   for(const [u,k,v] of arcs)if(k)for(const [i,j,s] of [[u,v,k],[v,u,-k]]){
     const h=f(i)+","+s,l=f(j);
     if(D.has(h)){const r=f(D.get(h)); if(r!==l){parent[r]=l;changed=true;}}
     else D.set(h,l);
   }
   if(!changed)break;
 }
 const start=f(base),go=(i,g)=>D.get(i+","+g);
 return {start,go,vertices:[...new Set(parent.map((_,i)=>f(i)))],
         rank:D.size/2-new Set(parent.map((_,i)=>f(i))).size+1,
         onto: [1,2].every(k=>go(start,k)===start)};
}
function productRank(A,B){
 const L=[ [A.start,B.start] ],got=new Set([L[0].join()]);let count=0;
 for(let i=0;i<L.length;i++)for(const g of [1,-1,2,-2]){
   const j=A.go(L[i][0],g),k=B.go(L[i][1],g);
   if(j==null||k==null)continue;
   count++;
   const key=j+","+k;if(!got.has(key)){got.add(key);L.push([j,k]);}
 }
 return count/2-L.length+1;
}
function accepted(F,w){
 let p=F.start;
 for(const g of w){p=F.go(p,g);if(p==null)return false;}
 return p===F.start;
}
const cuffRoots={};
function maximalRoot(w){
 let v=[];
 for(const g of w){if(v.at(-1)===-g)v.pop();else v.push(g);}
 while(v.length>=2&&v[0]===-v.at(-1))v=v.slice(1,-1);
 assert(v.length,"actual cuff is nontrivial");
 for(let k=1;k<=v.length;k++)
   if(v.length%k===0&&v.every((g,i)=>g===v[i%k]))
     return [v.length/k,v.slice(0,k),v];
 throw Error("missing maximal literal root");
}
const doubles={};
const geomRows={};
function exportGeom(B,base,bSlot,parts,s,names,match,tag){
 const byDart=base.E.map((_,d)=>{
  if((d&3)<2)return [];
  const ps=parts[bSlot(d)];
  return (d%4===2?ps:ps.slice().reverse()).map(i=>2*i+(d%4===3?1:0));
 });
 const cusp=base.F.map(F=>F.flatMap(d=>byDart[d]));
 assert(cusp.every(x=>x.length)&&new Set(cusp.flat()).size===match.length,"all actual S boundary endpoint marks");
 const C=Array(match.length),S=Array(match.length);
 for(const [i,cycle] of cusp.entries())for(let k=0;k<cycle.length;k++){
  C[cycle[k]]=i;S[cycle[k]]=cycle[(k+1)%cycle.length];
 }
 const arcs=match.flatMap((y,x)=>x<y?[[x,y,names[x>>1]]]:[]);
 assert(arcs.length===match.length/2&&arcs.every(([x,y,g])=>match[y]===x&&names[y>>1]===g),"true labelled arcs pair every endpoint");
 const tree=arcs.flatMap(([a,b],i)=>arcs.slice(i+1).filter(([c,d])=>
  C[a]!==C[b]&&C[c]!==C[d]&&new Set([C[a],C[b],C[c],C[d]]).size===3)
 .map(([c,d])=>[a,b,c,d]))[0];
 assert(tree&&tree.length===4&&new Set(tree).size===4,"actual chosen spanning seam tree");
 const tr=match.map((_,i)=>tree.includes(i)?match[i]:i);
 const circle=[];let i=0;
 do{assert(!circle.includes(i),"two-seam cut contour");circle.push(i);i=S[tr[i]];}while(i!==0);
 assert(circle.length===match.length,"true two-seam cut a single disk");
 const at=[];circle.forEach((q,j)=>at[q]=j);
 const between=(a,b,c)=>{const n=match.length;return (c-a+n)%n<(b-a+n)%n;};
 const rest=arcs.filter(([a,b])=>!tree.includes(a)&&!tree.includes(b));
 assert(rest.every(([a,b],i)=>rest.slice(i+1).every(([c,d])=>
   between(at[a],at[b],at[c])===between(at[a],at[b],at[d]))),"true remaining chord arcs noncrossing in the cut disk");
 (geomRows[B.join("")]??=[]).push({E:base.E,R:base.R,F:base.F,byDart,cusp,S,arcs,tree,circle,tag,names,signs:s.slice(3),match});
}
const flip=w=>w.slice().reverse().map(k=>-k);
function reducedNonempty(w){
 const v=[];for(const k of w){if(v.at(-1)===-k)v.pop();else v.push(k);}return v.length>0;
}
function cyclicKey(w){
 const [d,h]=maximalRoot(w),rev=flip(h),rot=[];
 for(let j=0;j<h.length;j++){
   rot.push(h.slice(j).concat(h.slice(0,j)).join());
   rot.push(rev.slice(j).concat(rev.slice(0,j)).join());
 }
 return {d,n:h.length,key:rot.sort()[0]};
}
function allProducts(A,B){
 const seen=new Map,comps=[];
 for(const u of A.vertices)for(const v of B.vertices){
   const start=u+","+v;if(seen.has(start))continue;
   const L=[[u,v,[]]],pi=new Map([[start,[]]]),ind=comps.length;
   let edges=0,loop=null;seen.set(start,ind);
   for(let i=0;i<L.length;i++)for(const g of [1,-1,2,-2]){
     const [x,y,path]=L[i],j=A.go(x,g),k=B.go(y,g);
     if(j==null||k==null)continue;
     edges++;const id=j+","+k,q=path.concat(g);
     if(!seen.has(id)){seen.set(id,ind);pi.set(id,q);L.push([j,k,q]);}
     else{
       assert(seen.get(id)===ind,"components disjoint");
       const w=q.concat(flip(pi.get(id)));if(reducedNonempty(w))loop=w;
     }
   }
   comps.push({r:edges/2-L.length+1,loop});
 }
 return {comps,seen};
}
function cuffCase(B,base,bSlot,parts,s,names,match,outside){
 const oldWord=i=>s[i+3]*names[i];
 const pathSign=d=>d%4===2?1:-1;
 const scar=(d)=>s[d>>2]*pathSign(d)>0?1:0;
 const lip=d=>d%4<2?[]:(d%4===2?parts[bSlot(d)]:parts[bSlot(d)].slice().reverse()).map(i=>2*i+(d%4===3?1:0));
 let n=2;const P=[]
 for(let i=0;i<3;i++){
   let u=s[B[i]]>0?1:0; const to=s[B[(i+1)%3]]<0?1:0;
   const marks=parts[i];
   if(!marks.length)P.push([u,0,to]);
   for(const [j,k] of marks.entries()){
      const v=j===marks.length-1?to:n++;
      P.push([u,oldWord(k),v]);u=v;
   }
 }
 const S=Array.from({length:6},(_,i)=>{
   const out=2*i+(s[i+3]===1?0:1);
   return [outside.at[out],names[i],outside.at[match[out]]];
 });
 const ans=Array(3),pair=[],wordKey=[];let A0=null,B0=null;
 for(const cuff of base.F){
   const j=cuff.findIndex(d=>d%4>=2),C=cuff.slice(j).concat(cuff.slice(0,j)),D=C.flatMap(lip);
   const word=D.map(d=>names[d>>1]*s[(d>>1)+3]*(d%2===0?1:-1));
   const P0=scar(C[0]),S0=outside.at[D[0]];
   const PP=fold(n,P,P0),SS=fold(5,S,S0);
   assert(PP.rank===2&&SS.rank===2&&!PP.onto&&!SS.onto,"both true proper pants");
   assert(word.length&&accepted(PP,word)&&accepted(SS,word),"same full oriented cuff word with genuine corner accesses");
   const where=cuff.length===8?2:cuff.some(d=>(d>>2)===0)?0:1;
   ans[where]=productRank(PP,SS);
   const [d,h,red]=maximalRoot(word),id=B.join()+"c"+where;
   const r=cuffRoots[id]??={hist:[0,0,0],lengths:{"2":[0,0],"3":[0,0]},control:{}};
   assert(d>=1&&d<=3,"actual local root degree");
   r.hist[d-1]++;
   if(d>1){
     assert(where===2&&(h.length===1||
            (h.length===2&&Math.abs(h[0])!==Math.abs(h[1]))),"true primitive root");
     r.lengths[d][h.length-1]++;
     if(!r.control[d])r.control[d]={word,red};
   }
   assert(ans[where]===1||ans[where]===2,"same-cuff intersection rank");
   pair[where]=PP.start+","+SS.start;wordKey[where]=cyclicKey(word);A0=PP;B0=SS;
 }
 const cross=allProducts(A0,B0),aa=allProducts(A0,A0),bb=allProducts(B0,B0);
 const marked=pair.map(x=>cross.seen.get(x));
 assert(marked.every((j,i)=>cross.comps[j].r===ans[i]),"same actual based component ranks");
 const code=marked.map(i=>marked.indexOf(i)).join("");
 const pun=aa.seen.get(A0.start+","+A0.start),sun=bb.seen.get(B0.start+","+B0.start);
 assert(aa.comps[pun].r===2&&bb.comps[sun].r===2,"actual diagonals");
 const X=cross.comps.filter(({r},i)=>r>0&&!marked.includes(i));
 const Y=aa.comps.filter(({r},i)=>r>0&&i!==pun), Z=bb.comps.filter(({r},i)=>r>0&&i!==sun);
 const matchLabel=g=>{
   assert(g.r===1&&g.loop,"only cyclic extra components");
   const q=cyclicKey(g.loop);
   const labels=wordKey.flatMap((x,i)=>q.key===x.key&&q.d===x.d?[i]:[]).join("");
   assert(labels.length,"literal ambient generator conjugate to a physical cuff");
   return {labels,q};
 };
 const all=[...X,...Y,...Z].map(matchLabel);
 const [d0,d1,de]=wordKey.map(w=>w.d);assert(d0===1&&d1===1,"actual root-free bigons");
 const eq=(p,q)=>p.key===q.key&&p.d===q.d;
 const conj=[[0,1],[0,2],[1,2]].filter(([i,j])=>eq(wordKey[i],wordKey[j])).map(v=>v.join("")).join(",");
 if(de===1&&!conj&&ans.join('')==='111'&&code==='012'&&!all.length)exportGeom(B,base,bSlot,parts,s,names,match,'C');
 let lens=0;
 if(de===1&&conj){
   const ref=wordKey[Number(conj[0])];
   assert(all.length&&all.every(z=>z.labels===conj&&z.q.d===1&&z.q.n===ref.n),"actual conjugate pair");
   lens=ref.n;assert(lens===1||lens===2,"primitive return length");
   const [d,h]=maximalRoot(all[0].q.key.split(",").map(Number));
   assert(d===1&&(h.length===1||(h.length===2&&Math.abs(h[0])!==Math.abs(h[1]))),"primitive signed root");
 }else if(de>1){
   assert(!conj&&all.every(z=>z.labels==="2"&&z.q.d===de),"extras read the true e power");
 }else assert(!all.length,"clean root-free row");
 const row=[de,ans.join(""),conj||"-",code,X.length,Y.length,Z.length].join(":");
 const box=doubles[B.join()]??={table:{},lens:{}};
 box.table[row]=(box.table[row]??0)+1;
 if(lens){const a=box.lens[conj]??=[0,0];a[lens-1]++;}
 return ans;
}

const histAll=[];
const whAll=[];
function fillOne(B){
 const base=ribbon([[0,1,2]],B,[1,1,-1]),bSlot=d=>(B.indexOf(d>>2)+(d%4===3?2:0))%3;
 const bigons=base.F.filter(F=>F.length===2).map(F=>bSlot(F.find(d=>d%4>=2)));
 assert(new Set(bigons).size===2&&base.F.map(F=>F.length).sort((x,y)=>x-y).join()==="2,2,8","mixed collar");
 const total=[0,0,0,0,0,0],first={},wcounts=[0,0,0],wf=[],table={},example={};
 function keep(key,value){if(!first[key])first[key]=value;}
 for(let c0=0;c0<=6;c0++)for(let c1=0;c1<=6-c0;c1++){
  const counts=[c0,c1,6-c0-c1]; if(bigons.some(i=>counts[i]===0))continue;
  total[0]++;
  const parts=[[],[],[]],full=[];
  let L=0;
  for(let i=0;i<3;i++){
   full.push(B[i]);
   for(let j=0;j<counts[i];j++){parts[i].push(L);full.push(L+3);L++;}
  }
  const collars=base.F.map(F=>F.flatMap(d=>{
    if(d%4<2)return [];
    const pts=parts[bSlot(d)];
    return d%4===2?pts.map(i=>2*i):pts.slice().reverse().map(i=>2*i+1);
  }));
  assert(collars.every(C=>C.length)&&collars.flat().length===12,"all true collars marked");
  const S=[],cv=[];
  for(const [i,C] of collars.entries())for(let k=0;k<C.length;k++){S[C[k]]=C[(k+1)%C.length];cv[C[k]]=i;}
  for(let mask=0;mask<64;mask++){
   const names=Array.from({length:6},(_,i)=>1+((mask>>i)&1));
   if(names.filter(n=>n===1).length!==3)continue;
   const Ns=[[0,1,2],[0,1,2,3,4,5].filter(i=>names[i]===1).map(i=>i+3),
    [0,1,2,3,4,5].filter(i=>names[i]===2).map(i=>i+3)];
   for(let sm=0;sm<64;sm++){
    const s=[1,1,-1,...names.map((_,i)=>1-2*((sm>>i)&1))],letter=[0,0,0,...names];
    if(full.some((v,i)=>{const w=full[(i+1)%9];return letter[v]===letter[w]&&s[v]!==s[w];}))continue;
    total[1]++;
    for(const A of smallCycles(Ns[1]))for(const C of smallCycles(Ns[2])){
     total[2]++;
     const E=[],co=[];
     for(const cyc of [A,C])for(let k=0;k<3;k++){
      const h=cyc[k],t=cyc[(k+1)%3];
      const p=2*(h-3)+(s[h]===1?0:1),q=2*(t-3)+(s[t]===1?1:0);
      E[p]=q;E[q]=p;co.push([cv[p],cv[q]]);
     }
     if(!conn(3,co))continue;
     total[3]++;
     const outside=faces(E,S);
     if(outside.F.length!==5)continue;
     total[4]++;
     const whole=ribbon([Ns[0],A,C],full,s);
     assert(whole.F.length===5,"independent whole-level five faces");
     const bd=full.map(i=>{const d=4*i+2;return [whole.at[d],whole.at[whole.E[d]]];});
     const result={counts,names,signs:s.slice(3),A,C,faceSizes:whole.F.map(F=>F.length)};
     if(!conn(5,bd)){keep("notComplete",result);continue;}
     total[5]++;keep("complete",result);
     const W=full.map(v=>2*letter[v]+(s[v]<0?1:0));
     const edges=W.map((u,i)=>[u,W[(i+1)%9]^1]);
     const degree=Array(6).fill(0);
     for(const [u,v] of edges){
       assert(u!==v,"same signed scar already prohibited");
       degree[u]++;degree[v]++;
     }
     assert(degree.every(d=>d===3),"actual three contacts per name give each scar degree three");
     const connected=conn(6,edges);
     const bridges=connected?edges.flatMap((_,i)=>conn(6,edges.filter((_,j)=>i!==j))?[]:[i]):[];
     const noCutVertex=Array.from({length:6},(_,u)=>{
       const vs=edges.filter(([i,j])=>i!==u&&j!==u)
                     .map(([i,j])=>[i-(i>u?1:0),j-(j>u?1:0)]);
       return conn(5,vs);
     }).every(Boolean);
     if(connected)assert(noCutVertex===(bridges.length===0),"actual cubic cut-vs-bridge equivalence");
     const kind=!connected?0:bridges.length?1:2;
     wcounts[kind]++;if(!wf[kind])wf[kind]={...result,edges,bridges};
     if(kind===2){
       const t=cuffCase(B,base,bSlot,parts,s,names,E,outside).join("");
       table[t]=(table[t]??0)+1;
       if(!example[t])example[t]=result;
     }
    }
   }
  }
 }
 whAll.push({B,wcounts,wf});histAll.push({B,table,example});
 return {B,bigons,total,first};
}
const out=[[0,1,2],[0,2,1]].map(fillOne);
const expected=[{"B":[0,1,2],"bigons":[2,1],"total":[15,9192,36768,36064,3248,2848],"first":{"complete":{"counts":[0,1,5],"names":[2,2,1,2,1,1],"signs":[1,1,1,1,1,1],"A":[5,8,7],"C":[3,6,4],"faceSizes":[10,6,6,10,4]},"notComplete":{"counts":[0,2,4],"names":[2,1,2,1,2,1],"signs":[1,1,1,1,1,1],"A":[4,6,8],"C":[3,5,7],"faceSizes":[6,18,4,4,4]}}},{"B":[0,2,1],"bigons":[0,1],"total":[15,9192,36768,36064,3248,2848],"first":{"complete":{"counts":[1,1,4],"names":[2,1,2,2,1,1],"signs":[1,1,1,1,1,1],"A":[4,7,8],"C":[3,5,6],"faceSizes":[4,16,4,6,6]},"notComplete":{"counts":[1,3,2],"names":[2,1,2,1,2,1],"signs":[1,-1,1,1,1,1],"A":[4,8,6],"C":[3,5,7],"faceSizes":[4,12,12,4,4]}}}];
assert(JSON.stringify(out)===JSON.stringify(expected),"all stage counts and both genuine cut controls");
const whExpected=[{"B":[0,1,2],"wcounts":[0,848,2000],"wf":[null,{"counts":[0,1,5],"names":[1,1,2,2,2,1],"signs":[1,-1,1,1,1,1],"A":[3,4,8],"C":[5,6,7],"faceSizes":[6,16,4,6,4],"edges":[[0,1],[0,3],[2,0],[1,2],[3,5],[4,5],[4,5],[4,3],[2,1]],"bridges":[1]},{"counts":[0,1,5],"names":[2,2,1,2,1,1],"signs":[1,1,1,1,1,1],"A":[5,8,7],"C":[3,6,4],"faceSizes":[10,6,6,10,4],"edges":[[0,1],[0,5],[4,0],[1,5],[4,3],[2,5],[4,3],[2,3],[2,1]],"bridges":[]}]},{"B":[0,2,1],"wcounts":[0,848,2000],"wf":[null,{"counts":[1,1,4],"names":[2,1,2,2,1,1],"signs":[1,1,1,1,1,1],"A":[4,7,8],"C":[3,5,6],"faceSizes":[4,16,4,6,6],"edges":[[0,5],[4,0],[1,3],[2,1],[0,5],[4,5],[4,3],[2,3],[2,1]],"bridges":[6]},{"counts":[1,1,4],"names":[2,1,2,1,2,1],"signs":[1,1,1,1,1,1],"A":[4,6,8],"C":[3,5,7],"faceSizes":[4,12,4,12,4],"edges":[[0,5],[4,0],[1,3],[2,1],[0,5],[4,3],[2,5],[4,3],[2,1]],"bridges":[]}]}];
assert(JSON.stringify(whAll)===JSON.stringify(whExpected),"exact Whitehead row counts and true bridge controls");
assert(histAll.length===2,"both actual traversals");
const examples=[{"counts":[0,1,5],"names":[2,1,2,1,2,1],"signs":[-1,1,1,1,1,1],"A":[4,6,8],"C":[3,5,7],"faceSizes":[8,8,12,4,4]},{"counts":[1,3,2],"names":[2,2,1,1,2,1],"signs":[-1,1,1,1,1,1],"A":[5,8,6],"C":[3,4,7],"faceSizes":[4,12,12,4,4]}];
for(const [i,r] of histAll.entries()){
 assert(JSON.stringify(r.table)==='{"111":1456,"121":40,"211":40,"221":464}',"exact genuine marked rank histogram");
 assert(JSON.stringify(r.example["221"])===JSON.stringify(examples[i]),"actual both-bigon failure control");
}
const expectedControls=[
  {"2":{"word":[-1,-2,2,2,1,2,1,1],"red":[2,1,2,1]},
   "3":{"word":[2,1,2,1,2,1],"red":[2,1,2,1,2,1]}},
  {"2":{"word":[-1,-1,-2,-1,-2,-2,2,1],"red":[-1,-2,-1,-2]},
   "3":{"word":[-1,-2,-2,-2,-1,1,1],"red":[-2,-2,-2]}}
];
for(const [j,b] of ["0,1,2","0,2,1"].entries()){
  for(const i of [0,1])assert(JSON.stringify(cuffRoots[b+"c"+i].hist)==="[2000,0,0]","genuine bigon root-free");
  const e=cuffRoots[b+"c2"];
  assert(JSON.stringify(e.hist)==="[1536,224,240]","genuine octagon root table");
  assert(JSON.stringify(e.lengths)==='{"2":[128,96],"3":[192,48]}',"genuine primitive-root lengths");
  assert(JSON.stringify(e.control)===JSON.stringify(expectedControls[j]),"genuine actual full-word root controls");
}
const douExpected={"1:111:-:012:0:0:0":1408,"1:111:01:012:2:2:2":48,
                "1:121:02:012:0:2:2":40,"1:211:12:012:0:2:2":40,
                "2:221:-:002:0:1:1":224,"3:221:-:002:1:2:2":240};
const douLengths={"01":[32,16],"02":[16,24],"12":[16,24]};
for(const b of ["0,1,2","0,2,1"]){
 const canon=x=>JSON.stringify(Object.entries(x).sort());
 assert(canon(doubles[b].table)===canon(douExpected),"full active canonical double-coset table");
 assert(canon(doubles[b].lens)===canon(douLengths),"actual conjugate cuff generator lengths");
}
return geomRows;
})();
const ws=(function(){
function assert(x,m){if(!x)throw Error(m);}
function ribbon(A,B,s){
 const E=[],R=[];
 for(let i=0;i<B.length;i++){
  const [a,A,b,B]=[4*i,4*i+1,4*i+2,4*i+3],o=s[i]===1?[a,b,A,B]:[a,B,A,b];
  for(let j=0;j<4;j++)R[o[j]]=o[(j+1)%4];
 }
 function join(C,u,v){for(let j=0;j<C.length;j++){
  const p=4*C[j]+u,q=4*C[(j+1)%C.length]+v;E[p]=q;E[q]=p;
 }}
 for(const C of A)join(C,0,1);join(B,2,3);
 return {E,R,...faces(E,R)};
}
function faces(E,R){
 const at=Array(E.length).fill(-1),F=[];
 for(let d=0;d<E.length;d++)if(at[d]<0){
    const C=[]; let k=d;
    do{assert(Number.isInteger(k)&&at[k]===-1,"not a permutation");at[k]=F.length;C.push(k);k=R[E[k]];}while(k!==d);
    F.push(C);
 }
 return {F,at};
}
function conn(n,pairs){
 const x=Array.from({length:n},(_,i)=>i);
 function root(i){while(x[i]!==i)i=x[i];return i;}
 for(const [i,j] of pairs)x[root(i)]=root(j);
 return x.every((_,i)=>root(i)===root(0));
}
function fold(n,arcs,base){
 const parent=Array.from({length:n},(_,i)=>i);
 const f=i=>parent[i]===i?i:parent[i]=f(parent[i]);
 for(const [u,k,v] of arcs)if(!k)parent[f(u)]=f(v);
 let D;
 for(;;){
   D=new Map;let changed=false;
   for(const [u,k,v] of arcs)if(k)for(const [i,j,s] of [[u,v,k],[v,u,-k]]){
     const h=f(i)+","+s,l=f(j);
     if(D.has(h)){const r=f(D.get(h)); if(r!==l){parent[r]=l;changed=true;}}
     else D.set(h,l);
   }
   if(!changed)break;
 }
 const start=f(base),go=(i,g)=>D.get(i+","+g);
 return {start,go,vertices:[...new Set(parent.map((_,i)=>f(i)))],
         rank:D.size/2-new Set(parent.map((_,i)=>f(i))).size+1,
         onto: [1,2].every(k=>go(start,k)===start)};
}
function productRank(A,B){
 const L=[ [A.start,B.start] ],got=new Set([L[0].join()]);let count=0;
 for(let i=0;i<L.length;i++)for(const g of [1,-1,2,-2]){
   const j=A.go(L[i][0],g),k=B.go(L[i][1],g);
   if(j==null||k==null)continue;
   count++;
   const key=j+","+k;if(!got.has(key)){got.add(key);L.push([j,k]);}
 }
 return count/2-L.length+1;
}
function accepted(F,w){
 let p=F.start;
 for(const g of w){p=F.go(p,g);if(p==null)return false;}
 return p===F.start;
}
function cuffCase(B,base,bSlot,parts,s,names,match,outside){
 const oldWord=i=>s[i+3]*names[i];
 const pathSign=d=>d%4===2?1:-1;
 const scar=(d)=>s[d>>2]*pathSign(d)>0?1:0;
 const lip=d=>d%4<2?[]:(d%4===2?parts[bSlot(d)]:parts[bSlot(d)].slice().reverse()).map(i=>2*i+(d%4===3?1:0));
 let n=2;const P=[]
 for(let i=0;i<3;i++){
   let u=s[B[i]]>0?1:0; const to=s[B[(i+1)%3]]<0?1:0;
   const marks=parts[i];
   if(!marks.length)P.push([u,0,to]);
   for(const [j,k] of marks.entries()){
      const v=j===marks.length-1?to:n++;
      P.push([u,oldWord(k),v]);u=v;
   }
 }
 const S=Array.from({length:7},(_,i)=>{
   const out=2*i+(s[i+3]===1?0:1);
   return [outside.at[out],names[i],outside.at[match[out]]];
 });
 const ans=Array(3), roots=Array(3), pairs=Array(3);let Fp,Fs;
 for(const cuff of base.F){
   const j=cuff.findIndex(d=>d%4>=2),C=cuff.slice(j).concat(cuff.slice(0,j)),D=C.flatMap(lip);
   const word=D.map(d=>names[d>>1]*s[(d>>1)+3]*(d%2===0?1:-1));
   const P0=scar(C[0]),S0=outside.at[D[0]];
   const PP=fold(n,P,P0),SS=fold(6,S,S0);
   if(PP.rank!==2||SS.rank!==2||PP.onto||SS.onto)return null;
   assert(word.length&&accepted(PP,word)&&accepted(SS,word),"same full oriented cuff word with genuine corner accesses");
   const where=cuff.length===8?2:cuff.some(d=>(d>>2)===0)?0:1;
   ans[where]=productRank(PP,SS);
   roots[where]=rootOf(word);
   pairs[where]=[PP.start,SS.start];Fp=PP;Fs=SS;
   assert(ans[where]===1||ans[where]===2,"same-cuff intersection rank");
 }
 ans.roots=roots;ans.pairs=pairs;ans.Fp=Fp;ans.Fs=Fs;return ans;
}
function cycles(x){
 const out=[];
 function rec(a,b){if(!b.length){out.push(a);return;}for(const [k,v] of b.entries())rec(a.concat(v),b.filter((_,j)=>j!==k));}
 rec([x[0]],x.slice(1));return out;
}
const niel=[];
function free(w){
 const v=[];for(const u of w){if(v.at(-1)===-u)v.pop();else v.push(u);}return v;
}
function cyclic(w){let v=free(w);while(v.length>1&&v[0]===-v.at(-1))v=v.slice(1,-1);return v;}
const inverseWord=w=>w.slice().reverse().map(x=>-x);
function subst(w,A){return free(w.flatMap(x=>x>0?A[x]:inverseWord(A[-x])));}
for(const m of [1,-1,2,-2,3,-3])for(let bits=0;bits<16;bits++){
 const A=[null,[1],[2],[3]],I=[null,[1],[2],[3]];let j=0;
 for(const x of [1,2,3])if(x!==Math.abs(m)){
  const l=(bits>>j++)&1,r=(bits>>j++)&1;
  A[x]=[...(l?[-m]:[]),x,...(r?[m]:[])];
  I[x]=[...(l?[m]:[]),x,...(r?[-m]:[])];
 }
 for(const x of [1,2,3])assert(subst(A[x],I).join()===String(x)&&subst(I[x],A).join()===String(x),"inverse Nielsen maps");
 niel.push({m,bits,A,I});
}
const safety=new Map;
const support=w=>new Set(w.map(Math.abs)).size;
function missingWord(w){
 const key=w.join();if(safety.has(key))return safety.get(key);
 const seen=new Set([key]),trail=[{w,plan:[]}];
 for(let i=0;i<trail.length;i++){
  const {w:z,plan}=trail[i];
  if(support(z)<3){
   let q=w;for(const k of plan)q=cyclic(subst(q,niel[k].A));
   assert(q.join()===z.join()&&support(q)<3,"literal proper free-factor witness");
   const out={out:q,plan};safety.set(key,out);return out;
  }
  for(let k=0;k<niel.length;k++){
   const t=cyclic(subst(z,niel[k].A));
   if(t.length>=z.length||seen.has(t.join()))continue;
   seen.add(t.join());trail.push({w:t,plan:plan.concat(k)});
  }
 }
 safety.set(key,null);return null;
}

const certs=[], rootAudit=[], localStatus=new Map, productAudit=[];
const geomRows={};
function exportGeom(B,base,bSlot,parts,s,names,match,tag){
 const byDart=base.E.map((_,d)=>{
  if((d&3)<2)return [];
  const ps=parts[bSlot(d)];
  return (d%4===2?ps:ps.slice().reverse()).map(i=>2*i+(d%4===3?1:0));
 });
 const cusp=base.F.map(F=>F.flatMap(d=>byDart[d]));
 assert(cusp.every(x=>x.length)&&new Set(cusp.flat()).size===match.length,"all actual S boundary endpoint marks");
 const C=Array(match.length),S=Array(match.length);
 for(const [i,cycle] of cusp.entries())for(let k=0;k<cycle.length;k++){
  C[cycle[k]]=i;S[cycle[k]]=cycle[(k+1)%cycle.length];
 }
 const arcs=match.flatMap((y,x)=>x<y?[[x,y,names[x>>1]]]:[]);
 assert(arcs.length===match.length/2&&arcs.every(([x,y,g])=>match[y]===x&&names[y>>1]===g),"true labelled arcs pair every endpoint");
 const tree=arcs.flatMap(([a,b],i)=>arcs.slice(i+1).filter(([c,d])=>
  C[a]!==C[b]&&C[c]!==C[d]&&new Set([C[a],C[b],C[c],C[d]]).size===3)
 .map(([c,d])=>[a,b,c,d]))[0];
 assert(tree&&tree.length===4&&new Set(tree).size===4,"actual chosen spanning seam tree");
 const tr=match.map((_,i)=>tree.includes(i)?match[i]:i);
 const circle=[];let i=0;
 do{assert(!circle.includes(i),"two-seam cut contour");circle.push(i);i=S[tr[i]];}while(i!==0);
 assert(circle.length===match.length,"true two-seam cut a single disk");
 const at=[];circle.forEach((q,j)=>at[q]=j);
 const between=(a,b,c)=>{const n=match.length;return (c-a+n)%n<(b-a+n)%n;};
 const rest=arcs.filter(([a,b])=>!tree.includes(a)&&!tree.includes(b));
 assert(rest.every(([a,b],i)=>rest.slice(i+1).every(([c,d])=>
   between(at[a],at[b],at[c])===between(at[a],at[b],at[d]))),"true remaining chord arcs noncrossing in the cut disk");
 (geomRows[B.join("")]??=[]).push({E:base.E,R:base.R,F:base.F,byDart,cusp,S,arcs,tree,circle,tag,names,signs:s.slice(3),match});
}
function allProducts(A,B){
 const seen=new Map, comps=[];
 for(const u of A.vertices)for(const v of B.vertices){
  const p=u+","+v;
  if(seen.has(p))continue;
  const idx=comps.length, L=[[u,v,[]]], path=new Map([[p,[]]]);
  let nEdges=0;const loops=new Map;
  seen.set(p,idx);
  for(let i=0;i<L.length;i++)for(const g of [1,-1,2,-2]){
   const [x,y,sofar]=L[i],v1=A.go(x,g),v2=B.go(y,g);
   if(v1==null||v2==null)continue;
   nEdges++;const a=v1+","+v2,q=sofar.concat(g);
   if(!seen.has(a)){seen.set(a,idx);L.push([v1,v2,q]);path.set(a,q);}
   else{
    assert(seen.get(a)===idx,"product components are disjoint");
    const w=cyclic(q.concat(inverseWord(path.get(a))));
    if(w.length)loops.set(w.join(),w);
   }
  }
  const rank=nEdges/2-L.length+1;
  assert(rank>=0&&rank%1===0,"exact finite product rank");
  comps.push({rank,loops:[...loops.values()]});
 }
 return {seen,comps};
}
function keyOf(r){
 const h=r.h,z=inverseWord(h),orb=[];
 for(let j=0;j<h.length;j++)orb.push(h.slice(j).concat(h.slice(0,j)).join(),z.slice(j).concat(z.slice(0,j)).join());
 return orb.sort()[0];
}
function productRecord(rp){
 const P=rp.Fp,S=rp.Fs;
 const ps=allProducts(P,S),pp=allProducts(P,P),ss=allProducts(S,S);
 const M=rp.pairs.map(x=>ps.seen.get(x.join()));
 assert(M.every((j,i)=>ps.comps[j].rank===rp[i]),"true marked product ranks unchanged");
 const p0=pp.seen.get([P.start,P.start].join()),s0=ss.seen.get([S.start,S.start].join());
 assert(pp.comps[p0].rank===2&&ss.comps[s0].rank===2,"two true diagonals");
 const ep=pp.comps.filter((z,i)=>i!==p0&&z.rank),es=ss.comps.filter((z,i)=>i!==s0&&z.rank),
       ec=ps.comps.filter((z,i)=>!M.includes(i)&&z.rank);
 const R=rp.roots.map(r=>({...r,key:keyOf(r)}));
 const equal=(x,y)=>x.key===y.key&&x.d===y.d;
 const eqs=[[0,1],[0,2],[1,2]].filter(([i,j])=>equal(R[i],R[j])).map(x=>x.join("")).join(",")||"-";
 const sameRoots=[[0,1],[0,2],[1,2]].filter(([i,j])=>R[i].key===R[j].key).map(x=>x.join("")).join(",")||"-";
 const records=cfg=>cfg.map(c=>{
  assert(c.rank===1&&c.loops.length>0,"all nonmarked components cyclic");
  const z={...rootOf(c.loops[0]),key:keyOf(rootOf(c.loops[0]))};
  assert(c.loops.every(w=>{const y=rootOf(w);return y.d===z.d&&keyOf(y)===z.key;}),"actual non-tree loops are same cyclic generator");
  const exact=R.flatMap((x,i)=>equal(x,z)?[i]:[]).join("");
  const common=R.flatMap((x,i)=>x.key===z.key?[i]:[]).join("");
  return {s:exact||(!common?"?":"("+common+"^"+z.d+")"),z};
 });
 const groups=[records(ec),records(ep),records(es)];
 const star=rp.every(r=>r===1)&&new Set(M).size===3;
 const clean=star&&!ec.length&&!ep.length&&!es.length;
 const code=M.map(j=>M.indexOf(j)).join("");
 return {root:R.map(r=>r.d).join(""),ranks:rp.join(""),code,eqs,sameRoots,groups,star,clean};
}
function noCutOn(z){
 const v=z.map(g=>2*(Math.abs(g)-1)+(g<0?1:0));
 const es=v.map((g,i)=>[g,v[(i+1)%v.length]^1]);
 assert(es.every(([i,j])=>i!==j),"actual cyclically reduced Whitehead word");
 return conn(6,es)&&Array.from({length:6},(_,u)=>
  conn(5,es.filter(([i,j])=>i!==u&&j!==u)
   .map(([i,j])=>[i-(i>u?1:0),j-(j>u?1:0)]))).every(Boolean);
}
function oneMove(w){
 const key=w.join();
 if(localStatus.has(key))return localStatus.get(key);
 for(const [id,g] of niel.entries()){
  const z=cyclic(subst(w,g.A));
  if(z.length<w.length&&noCutOn(z)){
   const out={w,z,id};localStatus.set(key,out);return out;
  }
 }
 throw Error("genuine local cut-vertex word has no checked one-move witness");
}
function rootOf(w){
 const z=cyclic(w);
 assert(z.length,"embedded cuff in actual injected pants is nontrivial");
 for(let k=1;k<=z.length;k++)
  if(z.length%k===0&&z.every((g,i)=>g===z[i%k]))
   return {d:z.length/k,h:z.slice(0,k),z,w};
 throw Error("nonempty word lacks its literal block");
}
function shortPrimitive(h){
 const a=h.filter(x=>Math.abs(x)===1),b=h.filter(x=>Math.abs(x)===2);
 return h.length===1||
  (h.length===2&&a.length===1&&b.length===1)||
  (h.length===3&&a.length===1&&b.length===2&&b[0]===b[1]);
}
function widthTen(B){
 const base=ribbon([[0,1,2]],B,[1,1,-1]),bSlot=d=>(B.indexOf(d>>2)+(d%4===3?2:0))%3;
 const bigons=base.F.filter(F=>F.length===2).map(F=>bSlot(F.find(d=>d%4>=2)));
 assert(new Set(bigons).size===2&&base.F.map(F=>F.length).sort((x,y)=>x-y).join()==="2,2,8","mixed collar");
 const total=Array(10).fill(0),histAll={},histCertain={},histCut={},examples={},ver={tested:0,passed:0,depth:{},failed:[],words:{}};
 const roots=Array.from({length:3},()=>[0,0,0,0]),tuples={},lengths={},localSeen=new Set,controls={};
 let wideFull=0,wideCut=0;
 const prod={B,tab:{},types:{},stats:{clean:0,star:0,rootfree:0,rootfreeNoConj:0,Pmal:0,Smal:0,PandSmal:0,offUnmarked:0},unknown:{}};
 for(let c0=0;c0<=7;c0++)for(let c1=0;c1<=7-c0;c1++){
  const counts=[c0,c1,7-c0-c1];if(bigons.some(i=>counts[i]===0))continue;total[0]++;
  const parts=[[],[],[]],full=[];let L=0;
  for(let i=0;i<3;i++){
   full.push(B[i]);
   for(let j=0;j<counts[i];j++){parts[i].push(L);full.push(L+3);L++;}
  }
  const collars=base.F.map(F=>F.flatMap(d=>{
   if(d%4<2)return [];
   const pts=parts[bSlot(d)];return d%4===2?pts.map(i=>2*i):pts.slice().reverse().map(i=>2*i+1);
  }));
  assert(collars.every(C=>C.length)&&collars.flat().length===14,"all true cuffs");
  const S=[],cv=[];
  for(const [i,C] of collars.entries())for(let k=0;k<C.length;k++){S[C[k]]=C[(k+1)%C.length];cv[C[k]]=i;}
  for(let mask=0;mask<128;mask++){
   const names=Array.from({length:7},(_,i)=>1+((mask>>i)&1));
   if(names.filter(n=>n===1).length!==3)continue;
   const A=cycles(names.flatMap((n,i)=>n===1?[i+3]:[])),C=cycles(names.flatMap((n,i)=>n===2?[i+3]:[]));
   for(let sm=0;sm<128;sm++){
    const s=[1,1,-1,...names.map((_,i)=>1-2*((sm>>i)&1))],letter=[0,0,0,...names];
    if(full.some((v,i)=>{const w=full[(i+1)%10];return letter[v]===letter[w]&&s[v]!==s[w];}))continue;
    total[1]++;
    const W=full.map(v=>2*letter[v]+(s[v]<0?1:0)),edges=W.map((u,i)=>[u,W[(i+1)%10]^1]);
    const deg=Array(6).fill(0);
    for(const [u,v] of edges){assert(u!==v,"no same-scar turn");deg[u]++;deg[v]++;}
    assert(deg.join()==="3,3,3,3,4,4","signed scars of the actual names");
    const connected=conn(6,edges),bridge=connected&&edges.some((_,i)=>!conn(6,edges.filter((_,j)=>i!==j)));
    const noCutVertex=connected&&Array.from({length:6},(_,u)=>{
      const vs=edges.filter(([i,j])=>i!==u&&j!==u).map(([i,j])=>[i-(i>u?1:0),j-(j>u?1:0)]);
      return conn(5,vs);
    }).every(Boolean);
    for(const a of A)for(const c of C){
     total[2]++;
     const E=[],co=[];
     for(const cyc of [a,c])for(let k=0;k<cyc.length;k++){
      const h=cyc[k],t=cyc[(k+1)%cyc.length],p=2*(h-3)+(s[h]===1?0:1),q=2*(t-3)+(s[t]===1?1:0);
      E[p]=q;E[q]=p;co.push([cv[p],cv[q]]);
     }
     if(!conn(3,co))continue;total[3]++;
     const outside=faces(E,S);
     if(outside.F.length!==6)continue;total[4]++;
     const whole=ribbon([[0,1,2],a,c],full,s);
     assert(whole.F.length===6,"independent full six faces");
     const bd=full.map(i=>{const d=4*i+2;return [whole.at[d],whole.at[whole.E[d]]];});
     if(!conn(6,bd))continue;total[5]++;
     if(!connected){total[6]++;continue;}if(bridge){total[7]++;continue;}
     const rp=cuffCase(B,base,bSlot,parts,s,names,E,outside);
     if(rp===null){total[8]++;continue;}total[9]++;
     const t=rp.join(), tt=rp.join("");
     histAll[tt]=(histAll[tt]??0)+1;
     const box=noCutVertex?histCertain:histCut;
     box[tt]=(box[tt]??0)+1;
     if(!examples[t])examples[t]={counts,names,signs:s.slice(3),a,c,cuffs:rp,noCutVertex};
     if(rp[2]===1){
       wideFull++;
       if(!noCutVertex){
        const bw=W.map(d=>(d%2?-1:1)*(1+(d>>1)));
        assert(bw.length===10&&cyclic(bw).join()===bw.join()&&!noCutOn(bw),"unchanged marked ten-letter b");
        const f=oneMove(bw);
        assert(f.z.join()===cyclic(subst(bw,niel[f.id].A)).join()
               &&f.z.length<bw.length&&noCutOn(f.z),"verified one-move no-cut terminal");
        wideCut++;localSeen.add(bw.join());controls.local??=f;
       }
       for(const [i,r] of rp.roots.entries()){
        assert(1<=r.d&&r.d<=4&&r.d%1===0,"actual old cuff degree within register");
        roots[i][r.d-1]++;
        if(r.d>1){
         assert(shortPrimitive(r.h),"all literal nonunit roots have a certified primitive shape");
         const key=i+":"+r.d;
         (lengths[key]??=[0,0,0])[r.h.length-1]++;
         controls[key]??=r;
        }
       }
       const q=rp.roots.map(r=>r.d).join("");
       tuples[q]=(tuples[q]??0)+1;
       const z=productRecord(rp);
       if(z.star&&z.root==='111'&&z.eqs==='01'){
         assert(z.ranks==="111"&&z.code==="012","three distinct actual cyclic wide marked intersections");
         exportGeom(B,base,bSlot,parts,s,names,E,'J01');
       }
       const ext=z.groups.map(G=>G.map(x=>x.s).sort().join(",")||"-");
       const v=[z.root,z.ranks,z.code,z.eqs,z.sameRoots,...ext].join(":");
       prod.tab[v]=(prod.tab[v]??0)+1;
       const rr=[z.ranks,z.code,...z.groups.map(G=>G.length)].join(":");
       prod.types[rr]=(prod.types[rr]??0)+1;
       if(z.groups.some(G=>G.some(x=>x.s==="?")))prod.unknown[v]??=z.groups.flat().filter(x=>x.s==="?").map(x=>x.z.w);
       if(z.clean)prod.stats.clean++;if(z.star)prod.stats.star++;
       if(z.root==="111")prod.stats.rootfree++;
       if(z.root==="111"&&z.eqs==="-")prod.stats.rootfreeNoConj++;
       if(!z.groups[1].length)prod.stats.Pmal++;
       if(!z.groups[2].length)prod.stats.Smal++;
       if(!z.groups[1].length&&!z.groups[2].length)prod.stats.PandSmal++;
       if(z.groups[0].length)prod.stats.offUnmarked++;
     }
     if(rp[2]===2){
        assert(!noCutVertex,"same original 224 local exceptions");
        const bw=W.map(d=>(d%2?-1:1)*(1+(d>>1)));
        assert(bw.length===10&&cyclic(bw).join()===bw.join(),"unchanged root-based actual b word");
        ver.tested++;
        const v=missingWord(bw),key=bw.join();
        ver.words[key]=(ver.words[key]??0)+1;
        if(v){ver.passed++;ver.depth[v.plan.length]=(ver.depth[v.plan.length]??0)+1;}
        else if(!ver.failed.includes(key))ver.failed.push(key);
     }
    }
   }
  }
 }
 certs.push({B,...ver});
 rootAudit.push({B,wideFull,wideCut,wordCount:localSeen.size,roots,tuples,lengths,controls});
 productAudit.push(prod);
 return {B,bigons,total,histAll,histCertain,histCut,examples};
}
const out=[[0,1,2],[0,2,1]].map(widthTen);
const h=[["111",3976],["112",96],["121",112],["122",64],["211",112],["212",64],["221",808]];
const j=[["111",3784],["121",112],["211",112],["221",648]];
const k=[["111",192],["112",96],["122",64],["212",64],["221",160]];
const proof=[{"counts":[0,2,5],"names":[2,2,2,1,1,1,2],"signs":[1,1,-1,1,1,1,1],"a":[6,7,8],"c":[3,5,9,4],"cuffs":[1,1,2],"noCutVertex":false},{"counts":[2,4,1],"names":[2,2,2,1,2,1,1],"signs":[1,1,1,1,1,1,1],"a":[6,9,8],"c":[3,4,7,5],"cuffs":[1,1,2],"noCutVertex":false}];
for(const [i,r] of out.entries()){
 assert(r.total.join()==="21,33440,401280,396224,8344,7536,0,2160,144,5232","all conservative stages");
 assert(JSON.stringify(Object.entries(r.histAll))===JSON.stringify(h),"all old-pants rank rows");
 assert(JSON.stringify(Object.entries(r.histCertain))===JSON.stringify(j),"no-cut certain diskbusting subset");
 assert(JSON.stringify(Object.entries(r.histCut))===JSON.stringify(k),"unresolved cut subset");
 assert(JSON.stringify(r.examples["1,1,2"])===JSON.stringify(proof[i]),"physical possible octagon failures with cut vertex");
}
for(const r of certs){
 assert(r.tested===224&&r.passed===224&&r.failed.length===0&&Object.keys(r.words).length===192,
        "every genuine width-ten local e exception has a proper-factor witness");
 assert(JSON.stringify(r.depth)==='{"3":16,"4":144,"5":64}',"exact verified witness depth distribution");
}
assert(safety.size===384&&[...safety.values()].every(v=>v!==null),"all distinct literal words certified");
const expected=[["1,1,3,3,-1,-3,2,2,2,3",{"out":[3,2,2,2],"plan":[65,12,76,4]}],["1,1,-3,-3,-1,-3,2,2,2,3",{"out":[-3,2,2,2],"plan":[67,12,66,8]}]];
assert(JSON.stringify([...safety.entries()].slice(0,2))===JSON.stringify(expected),"two explicit marked witness controls");
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const tuple=[[111,3928],[112,344],[113,352],[114,112],[121,88],[122,24],[123,24],[211,88],[212,24],[213,24]];
const local=[
 {w:[1,1,-3,-1,-3,-3,2,2,2,3],z:[1,-3,1,-3,-1,-3,2,2,2],id:65},
 {w:[1,-3,-1,-3,2,1,3,-2,3,2],z:[1,-3,-1,2,1,-2,3,2],id:73}];
for(const [j,r] of rootAudit.entries()){
 assert(r.wideFull===5008&&r.wideCut===352&&r.wordCount===320,"all genuine one-step remaining rows");
 assert(eq(r.roots,[[4872,136,0,0],[4872,136,0,0],[4104,392,400,112]]),"exact labeled cuff root counts");
 assert(eq(Object.entries(r.tuples).map(([k,v])=>[Number(k),v]),tuple),"exact three-cuff root correlations");
 assert(eq(r.lengths["2:2"],[216,128,48])&&eq(r.lengths["2:3"],[304,96,0])&&eq(r.lengths["2:4"],[112,0,0]),"true e maximal root lengths");
 assert(eq(r.lengths["0:2"],[136,0,0])&&eq(r.lengths["1:2"],[136,0,0]),"true bigon basis roots");
 assert(eq(r.controls.local,local[j]),"literal first-bank diskbusting witnesses");
 const e4=r.controls["2:4"];
 const word=[[-1,-1,1,2,2,2,2,1],[-1,-2,-2,-2,-2,-1,1,1]][j];
 assert(eq(e4.w,word)&&eq(e4.z,Array(4).fill(j===0?2:-2)),"actual signed e fourth-power controls");
}
assert(localStatus.size===640,"all distinct whole old signed inputs certified");
const sameEntries=(a,b)=>JSON.stringify(Object.entries(a).sort())===JSON.stringify(Object.entries(b).sort());
const expectedProduct={
 "111:111:012:-:-:-:-:-":3688,
 "111:111:012:01:01:01,01:01,01:01,01":112,
 "111:121:012:02:02:-:02,02:02,02":64,
 "111:211:012:12:12:-:12,12:12,12":64,
 "112:221:002:-:-:-:2:2":344,
 "113:221:002:-:-:2:2,2:2,2":352,
 "114:221:002:-:-:2,2:2,2,2:2,2,2":112,
 "121:111:012:-:-:1:1:1":88,
 "122:211:012:-:-:-:1,2:1,2":24,
 "123:211:012:-:-:2:1,2,2:1,2,2":24,
 "211:111:012:-:-:0:0:0":88,
 "212:121:012:-:-:-:0,2:0,2":24,
 "213:121:012:-:-:2:0,2,2:0,2,2":24
};
const expectedStats={"clean":3688,"star":3976,"rootfree":3928,"rootfreeNoConj":3688,"Pmal":3688,"Smal":3688,"PandSmal":3688,"offUnmarked":800};
for(const r of productAudit){
 assert(sameEntries(r.tab,expectedProduct)&&sameEntries(r.stats,expectedStats),"complete actual marked width-ten product and star tables");
 assert(Object.keys(r.unknown).length===0,"every unmarked generator is a full old cuff, not its strict root");
}
return geomRows;
})();

