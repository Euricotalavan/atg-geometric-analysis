const v=x=>x/3|0,k=x=>x%3,sl=(v,k)=>3*v+k,vs=d=>d/6|0,ks=d=>d%6>>1,sg=d=>d&1;
const lower=man.lower.concat(Array(24).fill(-1)); const parity=x=>((x&1)+((x>>1)&1)+((x>>2)&1))&1;
function cbslot(v0,a){return sl(v0+16,parity(v0)?(3-a)%3:a)}
for(let x=0;x<8;x++)for(let a=0;a<3;a++)lower[cbslot(x,a)]=cbslot(x^(1<<a),a);
const N=24,L=6*N,R0=new Int16Array(L),RM=new Int16Array(L),R2=new Int16Array(L);
for(let w=0;w<N;w++)for(let [cyc,R] of [[[0,2,4],R0],[[1,4,3,0,5,2],RM],[[1,3,5],R2]])for(let i=0;i<cyc.length;i++)R[6*w+cyc[i]]=6*w+cyc[(i+cyc.length-1)%cyc.length];
let base=new Int16Array(L).fill(-1);for(let x=0;x<lower.length;x++)base[2*x]=2*lower[x];
function cycles(m,R,starts){let seen=new Set,F=[];for(let a of starts)if(!seen.has(a)){let q=[],x=a;do{if(seen.has(x)||m[x]<0)throw Error("open/orbit overlap");seen.add(x);q.push(x);x=R[m[x]]}while(x!==a);F.push(q)}return F}
function sectors(m,f){return f.map((d,i)=>{let e=m[f[(i+f.length-1)%f.length]],i0=sg(d)?ks(d):ks(e),i1=3-ks(d)-ks(e);return 3*sl(vs(d),i0)+i1})}
let F=cycles(base,R0,Array.from({length:72},(_,i)=>2*i));
let caps=F.map(f=>f.map((d,i)=>sl(vs(d),3-ks(d)-ks(base[f[(i+f.length-1)%f.length]]))));
let C=new Map(caps.flatMap((f,i)=>f.map(x=>[x,i])));let I=caps.filter(a=>a.length===8).flat().sort((a,b)=>a-b);
let same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);if(!same(caps.slice(0,10),man.F.map(f=>f.map(e=>sl(v(e),(k(e)+2)%3)))))throw Error("cap input");if(F.length!==16||F.slice(10).some(f=>f.length!==4))throw Error("cube");
function canon(a){let p=[];for(let i=0;i<a.length;i++){p.push(a.slice(i).concat(a.slice(0,i)));let q=[];for(let j=0;j<a.length;j++){let t=(i-j+a.length)%a.length;q.push([a[t][0],a[(t+a.length-1)%a.length][1]])}p.push(q)}return p.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))[0]}
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(b=>[x,...b]));}
const sk=a=>a.slice().sort((a,b)=>a-b).join(",");
const rev=(x,j,w)=>sl(v(w),(k(w)+3-(j-k(x)+3)%3)%3);
let R=[];for(let r of rows){let m=base.slice();r.key.split(",").map(Number).forEach((x,i)=>m[2*I[i]+1]=2*x+1);let sec=cycles(m,RM,I.map(x=>2*x+1)).map(f=>sectors(m,f)).sort((a,b)=>sk(a).localeCompare(sk(b))),owner=new Map(sec.flatMap((a,i)=>a.map(x=>[x,i]))),edges=[];for(let x of I)if(x<m[2*x+1]>>1){let j=(k(x)+1)%3,l=(k(x)+2)%3;edges.push([Math.min(owner.get(3*x+j),owner.get(3*x+l)),Math.max(owner.get(3*x+j),owner.get(3*x+l))])}
edges.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let col=Array(sec.length).fill(-1),q=[sec.findIndex(x=>sk(x)===r.id)];col[q[0]]=0;let bi=true;for(let x of q)for(let[a,b]of edges){if(a!==x&&b!==x)continue;let y=a===x?b:a;if(col[y]<0){col[y]=col[x]^1;q.push(y)}else if(col[y]===col[x])bi=false}
if(q.length!==sec.length)throw Error("native connectivity");R.push({key:r.key,native:sec.map(sk),edges,bi,col:bi?col:null})}return R;