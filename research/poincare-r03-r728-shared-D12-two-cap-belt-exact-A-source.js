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
let out=[];
for(let [key,mode,oldD] of man.passes.filter(x=>x[1]==="12")){
 let m=base.slice();key.split(",").map(Number).forEach((x,i)=>m[2*I[i]+1]=2*x+1);
 let T=cycles(m,RM,I.map(x=>2*x+1)),D=T.find(f=>f.length===12),Ds=sectors(m,D);if(sk(Ds)!==oldD)throw Error("D old key mismatch");
 let side=opp(m,D),n={};for(let a of side)n[a.id]=(n[a.id]||0)+1;
 let [a,b]=side.filter(a=>n[a.id]===1).sort((a,b)=>a.cap-b.cap);if(a.cap===b.cap||caps[a.cap].length!==4||caps[b.cap].length!==4)throw Error("not two distinct square caps");
 let sec=T.map(f=>sectors(m,f)).sort((a,b)=>sk(a).localeCompare(sk(b))),owner=new Map(sec.flatMap((a,i)=>a.map(x=>[x,i]))),edges=[];
 for(let x of I)if(x<m[2*x+1]>>1){let j=(k(x)+1)%3,l=(k(x)+2)%3;edges.push([Math.min(owner.get(3*x+j),owner.get(3*x+l)),Math.max(owner.get(3*x+j),owner.get(3*x+l))])}
 edges.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let col=Array(sec.length).fill(-1),q=[0],bi=true;col[0]=0;for(let x of q)for(let [u,v] of edges){if(u!==x&&v!==x)continue;let y=u===x?v:u;if(col[y]===-1){col[y]=col[x]^1;q.push(y)}else if(col[y]===col[x])bi=false}if(q.length!==sec.length)throw Error("T native connected");
 let A=caps[a.cap],B=caps[b.cap],rows=[];
 for(let p of perm(B)){let n=m.slice();for(let [i,x] of A.entries()){let y=p[i];n[2*x+1]=2*y+1;n[2*y+1]=2*x+1}
 let Q=cycles(n,RM,[...A,...B].map(x=>2*x+1));if(Q.length!==4||!Q.every(f=>f.length===4))continue;let f=Q.find(f=>[...a.op,...b.op].every(s=>sectors(n,f).includes(s)));if(!f)continue;
 let S=sectors(n,f),U=capCycles([Ds,S],n),val=U.map(f=>classify(f,n)),capIdx=new Map(U.flatMap((f,i)=>f.map(x=>[x[0],i])));
 let ids=[...new Set([...D,...f].filter(d=>!sg(d)).map(d=>Math.min(d,n[d])>>1))].sort((a,b)=>a-b);
 let bands=ids.map(id=>({id,ends:[id,lower[id]],upper:[capIdx.get(id),capIdx.get(lower[id])]}));
 rows.push({mate:Array.from({length:48},(_,i)=>n[2*i+1]<0?-1:n[2*i+1]>>1),square:sk(S),U,val,bands})
 }
 out.push({key,D:sk(Ds),opps:[a,b],native:sec.map(sk),edges,bi,rows})
}
return out;