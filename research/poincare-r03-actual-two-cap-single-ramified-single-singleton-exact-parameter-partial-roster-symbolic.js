// Exact truncated noncommutative Magnus matrix groupoid for the actual two-cap partial bank.
// Monomials are words in X,Y,Z (encoded strings 0,1,2). Coefficients are exact Q[n].
// Matrix row s has precisely one nonzero ring entry, target perm[s]. Products compose left to right.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r}return a};
const rat=(a,b=1n)=>{if(!a)return[0n,1n];if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const ra=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const rm=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const pAdd=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>ra(a[i]||[0n,1n],b[i]||[0n,1n]));
const pMul=(a,b)=>{let c=Array.from({length:a.length+b.length-1},()=>[0n,1n]);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=ra(c[i+j],rm(a[i],b[j]));return c};
const pol=a=>a.map(x=>Array.isArray(x)?rat(BigInt(x[0]),BigInt(x[1])):rat(BigInt(x)));
const unit=new Map([["",pol([1])]]),zero=new Map();
function collect(a,key,v){let b=pAdd(a.get(key)||[],v);while(b.length&&b.at(-1)[0]===0n)b.pop();if(b.length)a.set(key,b);else a.delete(key)}
const add=(a,b)=>{let c=new Map(a);for(const[k,v]of b)collect(c,k,v);return c};
const scale=(a,p)=>{let c=new Map();for(const[k,v]of a)collect(c,k,pMul(v,p));return c};
const neg=a=>scale(a,pol([-1]));
const mult=(a,b)=>{let c=new Map();for(const[j,v]of a)for(const[k,w]of b)if(j.length+k.length<=3)collect(c,j+k,pMul(v,w));return c};
const rinv=a=>{let z=add(a,neg(unit));if(z.has(""))throw Error("non-unit inverse");let zz=mult(z,z);return add(add(unit,neg(z)),add(zz,neg(mult(zz,z))))};
const binom=[pol([1]),pol([0,1]),pol([0,[-1,2],[1,2]]),pol([0,[1,3],[-1,2],[1,6]])];
const vp=(a,sg)=>{let z=add(a,neg(unit));if(z.has(""))throw Error("non-unit parameter power");let ans=unit,b=unit;for(let k=1;k<=3;k++){b=mult(b,z);let c=binom[k].map((x,j)=>j%2&&sg<0?rat(-x[0],x[1]):x);ans=add(ans,scale(b,c))}return ans};
const I={q:[0,1,2],v:[unit,unit,unit]};
const gm=(a,b)=>({q:a.q.map(x=>b.q[x]),v:a.v.map((x,s)=>mult(x,b.v[a.q[s]]))});
const gi=a=>{let q=Array(3),v=Array(3);for(let s=0;s<3;s++){q[a.q[s]]=s;v[a.q[s]]=rinv(a.v[s])}return{q,v}};
const gp=(a,k)=>{if(k<0)return gp(gi(a),-k);let b=I;while(k--)b=gm(b,a);return b};
const gv=(a,sg)=>{let b=gp(a,3);if(b.q.some((x,i)=>x!==i))throw Error("parameter cube perm not identity");return{q:I.q,v:b.v.map(x=>vp(x,sg))}};
const product=(...g)=>g.reduce(gm,I),conj=(a,b)=>product(a,b,gi(a));
const fmt=a=>[...a].sort((x,y)=>x[0].localeCompare(y[0])).map(([w,c])=>[w,c.map(([a,b])=>b===1n?""+a:a+"/"+b)]);
const fmtG=a=>JSON.stringify({q:a.q,v:a.v.map(fmt)});
const equal=(a,b)=>fmtG(a)===fmtG(b);
function generator(q,gen){return{q,v:gen.map(x=>x<0?unit:add(unit,new Map([[""+x,pol([1])]])))}}
for(const r of[1,2])for(const j of[1,2]){
let A=generator([1,0,2],[-1,r===1?0:-1,j===1?2:-1]);
let B=generator([0,2,1],[j===2?2:-1,-1,r===2?1:-1]);
let M0=[gi(A),A,B,gi(B)],M=M0,R=[I,I,I,I];
const seq=[["E",0,1],["D",1,0],["E",1,0],["D",-1,0],["E",0,-1],["D",1,0],["E",-1,0],["D",-1,0]];
for(let[k,m,sg]of seq){
let t0=gm(M[1],M[k==="D"?2:3]),t=sg?gv(t0,sg):gp(t0,m),a,N;
if(k==="D"){a=[I,t,t,I];N=[M[0],conj(t,M[1]),conj(t,M[2]),M[3]]}
else{let c=conj(t,M[3]);a=[I,t,gm(c,gi(M[3])),t];N=[M[0],conj(t,M[1]),conj(c,product(gi(M[3]),M[2],M[3])),c]}
R=R.map((v,i)=>gm(a[i],v));M=N;
if(!M.every((v,i)=>equal(v,conj(R[i],M0[i]))))throw Error("exact access cocycle discrepancy");
}
let P=r===1?gm(gi(R[1]),R[0]):gm(gi(R[3]),R[2]),s=r===1?0:1;
if(P.q[s]!==s)throw Error("bridge not closed");
console.log(JSON.stringify({retainedR:r,retainedJ:j,start:s,end:P.q[s],magnus:fmt(P.v[s])}));
}