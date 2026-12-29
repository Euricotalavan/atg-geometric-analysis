// Standalone signed-dart replay of the two supplied O/HH keys.
const v=x=>x/3|0,k=x=>x%3,slot=(v,k)=>3*v+k,vs=d=>d/6|0,ks=d=>d%6>>1,sg=d=>d&1;
const lower=man.lower;
const L=96,R0=new Int16Array(L),RM=new Int16Array(L),R2=new Int16Array(L);
for(let w=0;w<16;w++)for(let [cyc,R] of [[[0,2,4],R0],[[1,4,3,0,5,2],RM],[[1,3,5],R2]])for(let i=0;i<cyc.length;i++)R[6*w+cyc[i]]=6*w+cyc[(i+cyc.length-1)%cyc.length];
let base=new Int16Array(L).fill(-1);for(let x=0;x<48;x++)base[2*x]=2*lower[x];
function cycles(m,R,starts){let seen=new Set,F=[];for(let a of starts)if(!seen.has(a)){let q=[],x=a;do{if(seen.has(x)||m[x]<0)throw Error("open/orbit overlap");seen.add(x);q.push(x);x=R[m[x]]}while(x!==a);F.push(q)}return F}
function sectors(m,f){return f.map((d,i)=>{let e=m[f[(i+f.length-1)%f.length]],i0=sg(d)?ks(d):ks(e),i1=3-ks(d)-ks(e);return 3*slot(vs(d),i0)+i1})}
let F=cycles(base,R0,Array.from({length:48},(_,i)=>2*i));
let caps=F.map(f=>f.map((d,i)=>slot(vs(d),3-ks(d)-ks(base[f[(i+f.length-1)%f.length]]))));
let C=Object.fromEntries(caps.flatMap((f,i)=>f.map(x=>[x,i])));let I=caps.filter(a=>a.length===8).flat().sort((a,b)=>a-b);
let same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);if(!same(caps,man.F.map(f=>f.map(e=>slot(v(e),(k(e)+2)%3)))))throw Error("cap input");
function canon(a){let p=[];for(let i=0;i<a.length;i++){p.push(a.slice(i).concat(a.slice(0,i)));let q=[];for(let j=0;j<a.length;j++){let t=(i-j+a.length)%a.length;q.push([a[t][0],a[(t+a.length-1)%a.length][1]])}p.push(q)}return p.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))[0]}
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(b=>[x,...b]));}
const sk=a=>a.slice().sort((a,b)=>a-b).join(",");
const rev=(x,j,w)=>3*v(w)+(k(w)+3-(j-k(x)+3)%3)%3;
function opp(m,f){let R=[];for(let [i,d] of f.entries())if(!sg(d)){let e=m[f[(i+f.length-1)%f.length]],inside=ks(e),selected=3-inside-ks(d),a=slot(vs(d),selected),w=base[d]>>1,aa=rev(d>>1,selected,w),bb=rev(d>>1,inside,w);R.push({cap:C[a],id:Math.min(d>>1,w),op:[3*a+inside,3*aa+k(bb)].sort((a,b)=>a-b)})}return R.sort((a,b)=>a.cap-b.cap)}
function capCycles(tiles,m){let occ=new Map;for(let s of tiles.flat()){let x=s/3|0,j=s%3,z=slot(v(x),3-k(x)-j);let a=occ.get(z)||[];a.push(s);occ.set(z,a)}
for(let [z,a] of occ){if(a.length!==2||a[0]===a[1])throw Error("M2 corner multiplicity");let x=a[0]/3|0,j=a[0]%3;if(!a.includes(3*slot(v(x),j)+k(x)))throw Error("not true adjacent inside axes")}
let start=[...occ.keys()].map(z=>2*slot(v(z),(k(z)+1)%3)+1);
let ff=cycles(m,R2,start);let out=ff.map(f=>canon(f.map(d=>[slot(vs(d),(ks(d)+2)%3),Math.min(d,m[d])>>1]))).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
if(!same([...occ.keys()].sort((a,b)=>a-b),out.flat().map(a=>a[0]).sort((a,b)=>a-b)))throw Error("cap occurrence exhaust");return out}
function classify(f,M){if(f.length!==4)return "-";let a=f.map(z=>v(z[0])),E=f.map(z=>z[1]),V=[...new Set(a)],Q=[...new Set(E)];if(V.length===4&&Q.length===4)return "C";
if(V.length===2&&Q.length===3&&V.every(z=>a.filter(x=>x===z).length===2)){let b=Q.find(x=>E.filter(y=>y===x).length===2),X=Q.filter(x=>x!==b);if(v(b)===v(M[2*b+1]>>1)||!X.every(x=>v(x)===v(M[2*x+1]>>1))||v(X[0])===v(X[1]))return "-";return "D"}return "-"}
function finish(U,S,M){let val=[...U,...S].map(f=>classify(f,M));if(val.includes("-")||U.length!==1||S.length!==3)return {val,stage:0,reason:"capLengthsOrType"};
let cube=[...U,...S].filter((f,i)=>val[i]==="C"),sets=cube.map(f=>[...new Set(f.map(x=>v(x[0])))].sort((a,b)=>a-b));
for(let i=0;i<sets.length;i++)for(let j=0;j<i;j++)if(same(sets[i],sets[j]))return {val,stage:1,reason:"distinctCapSameCubeVertexSet"};
// actual shared EDGE IDs and no COMMON vertex among three ordinary cube faces.
for(let i=0;i<cube.length;i++)for(let j=0;j<i;j++)for(let l=0;l<j;l++){
 let A=cube[i],B=cube[j],C=cube[l],share=(A,B)=>A.some(x=>B.some(y=>x[1]===y[1]));
 if(!share(A,B)||!share(A,C)||!share(B,C))continue;
 if(!sets[i].some(x=>sets[j].includes(x)&&sets[l].includes(x)))return {val,stage:2,reason:"threePairwiseEdgeAdjacentCubeCapsNoCommonVertex"}}
return {val,stage:3,reason:"necessarySurvivor"}}

function canonD(ds){let opts=[];for(let q of [ds,ds.slice().reverse().map(x=>({...x,dir:x.dir.slice().reverse()}))])for(let i=0;i<q.length;i++)opts.push(q.slice(i).concat(q.slice(0,i)));return opts.sort((a,b)=>JSON.stringify(a.map(x=>x.edge)).localeCompare(JSON.stringify(b.map(x=>x.edge))))[0]}
function readResult(key,D,U,rows){let groups=new Map;for(let f of D){let a=groups.get(f.node)||[];a.push(f);groups.set(f.node,a)}let bridge=[...groups].filter(x=>x[1].length===2).map(x=>x[0]).sort((a,b)=>a-b);if(bridge.length!==2||bridge.some(x=>new Set(groups.get(x).map(z=>z.U)).size!==2))throw Error("not two bridges");let filtered=D.filter(x=>bridge.includes(x.node));if(filtered.length!==4||filtered[0].node!==filtered[2].node||filtered[1].node!==filtered[3].node||filtered[0].U===filtered[2].U)throw Error("not alternating bridge closures");
 const self=rows.bands.filter(b=>!rows.otherBands.includes(b.id)).map(b=>b.id).sort((a,b)=>a-b),s=rows.otherBands.slice().sort((a,b)=>a-b);
 const rights=[];
 for(let i=0;i<2;i++){let q=U[i],start=D.find(f=>f.U===i&&f.node===bridge[i%2]),end=D.find(f=>f.U===i&&f.node===bridge[1-i%2]);let a=q.findIndex(f=>f.edge===start.edge),b=q.findIndex(f=>f.edge===end.edge),R=[];for(let j=(a+1)%q.length;;j=(j+1)%q.length){R.push(q[j].band);if(j===b)break}R.sort((a,b)=>a-b);rights.push(R)}
 if(!((JSON.stringify(rights[0])===JSON.stringify(s)&&JSON.stringify(rights[1])===JSON.stringify(self))||(JSON.stringify(rights[1])===JSON.stringify(s)&&JSON.stringify(rights[0])===JSON.stringify(self))))throw Error("signed side groups");
 return {key,D,U,bridge,self,s,rights}}

let out=[];
for(let r of rows.filter(x=>x.bi)){
 let rr=r.rows[0],m=base.slice();rr.mate.forEach((x,i)=>{if(x>=0)m[2*i+1]=2*x+1});
 let T=cycles(m,RM,I.map(x=>2*x+1)),D=T.find(f=>f.length===12),sec=T.map(f=>sectors(m,f)).sort((a,b)=>sk(a).localeCompare(sk(b))),owner=new Map(sec.flatMap((a,i)=>a.map(s=>[s,i]))),uowner=new Map(rr.U.flatMap((f,i)=>f.map(x=>[x[0],i])));
 let ds=canonD(D.flatMap((d,i)=>{if(!sg(d))return [];let x=d>>1,w=m[d]>>1,e=m[D[(i+D.length-1)%D.length]],j=3-ks(e)-ks(d),o=3-k(x)-j;return [{edge:Math.min(x,w),dir:[v(x),v(w)],node:owner.get(3*x+o),U:uowner.get(slot(v(x),o))}]}));
 let U=cycles(m,R2,rr.U.flat().map(z=>2*slot(v(z[0]),(k(z[0])+1)%3)+1)).map(f=>{
  let i=uowner.get(slot(vs(f[0]),(ks(f[0])+2)%3)),q=f.map(d=>{let x=d>>1,w=m[d]>>1,z=slot(v(x),(k(x)+2)%3);return {edge:Math.min(x,w),dir:[v(x),v(w)],band:Math.min(z,lower[z])}});
  let e=ds.find(a=>a.U===i),f0=q.find(a=>a.edge===e.edge);if(eqDir(f0.dir,e.dir))q=q.map((a,i)=>({edge:q[(i+q.length-1)%q.length].edge,dir:q[(i+q.length-1)%q.length].dir.slice().reverse(),band:a.band})).reverse();
  return [i,rotate(q)]});
 U.sort((a,b)=>a[0]-b[0]);U=U.map(x=>x[1]);for(let f of ds){let u=U[f.U].find(x=>x.edge===f.edge);if(!eqDir(u.dir,f.dir.slice().reverse()))throw Error("not coherent U orientation")}
 out.push(readResult(r.key,ds,U,{bands:rr.bands,otherBands:r.opps.map(x=>x.id)}));
}
function eqDir(a,b){return a[0]===b[0]&&a[1]===b[1]}
function rotate(q){let i=q.findIndex(x=>x.edge===Math.min(...q.map(x=>x.edge)));return q.slice(i).concat(q.slice(0,i))}
return out;
