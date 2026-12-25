function mod(a,p){const r=a%p;return r<0?r+p:r}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a}
function inv(a,p){let r0=p,r1=mod(a,p),s0=0,s1=1;while(r1){const q=Math.floor(r0/r1);[r0,r1]=[r1,r0-q*r1];[s0,s1]=[s1,s0-q*s1]}if(r0!==1)throw Error("nonunit");return mod(s0,p)}
function conv(F,d,r,p){const out=new Int32Array(p);let sum=0;for(let j=0;j<r;j++)sum+=F[mod(-d*j,p)];out[0]=sum;let l=0;for(let i=1;i<p;i++){l=mod(l+d,p);sum+=F[l]-F[mod(l-d*r,p)];out[l]=sum}return out}
function direct(p,q,h){const A=mod(h*inv(q,p),p),C=inv(q,p),ds=[mod(A*inv(2,p),p),mod(A*inv(3,p),p),mod(A*inv(5,p),p)];if(gcd(A,p)!==1)throw Error("A");
const ratio=mod(30*C*inv(mod(A*A,p),p),p),e=ratio===1?1:ratio===p-1?-1:0;if(!e)throw Error("ratio");
const rs=[mod(A*inv(ds[0],p),p),mod(C*inv(ds[1],p),p),mod(e*inv(ds[2],p),p)];if(rs[0]!==2)throw Error("r1");
const R=rs.reduce((x,y)=>x*y,1);if(mod(R,p)!==1)throw Error("R");
const D=ds.reduce((a,d,i)=>a+d*(rs[i]-1),0),s=mod(D*inv(2,p),p),H=(R-1)/p;
let F=new Int32Array(p);F[0]=1;for(let i=0;i<3;i++)F=conv(F,ds[i],rs[i],p);
const G=Array.from({length:p},(_,l)=>F[(l+s)%p]-H);
if(G.reduce((x,y)=>x+y,0)!==1)throw Error("aug");for(let i=0;i<p;i++)if(G[i]!==G[mod(-i,p)])throw Error("reciprocal");
return {G,ds,rs,s,H};
}
function signature(G,p,q){const rad=Math.floor(Math.ceil(p/q)/2),terms=[];for(let i=0;i<p;i++)if(G[i]!==0){const ex=i<=Math.floor(p/2)?i:i-p;if(Math.abs(ex)>rad)return {reason:"outside"};if(Math.abs(G[i])!==1)return {reason:"nonunit"};terms.push([ex,G[i]])}
terms.sort((x,y)=>x[0]-y[0]);for(let i=0;i<terms.length;i++)if(terms[i][1]!==((i%2===0)?1:-1))return {reason:"alternation"};
return {key:terms.map(x=>x[1]>0?String(x[0]):"("+x[0]+")").join(","),terms};
}
function run(maxP=500){
if(!Number.isInteger(maxP)||maxP<7||maxP>1000)throw Error("bound 7..1000");
let examined=0, rejected={outside:0,nonunit:0,alternation:0},accepted=0,bySignature={},rows=[],firstByP={};
for(let p=7;p<=maxP;p++){if(gcd(p,30)!==1)continue;const inv30=inv(30,p);
for(let h=1;h<=(p-1)/2;h++){if(gcd(h,p)!==1)continue;for(const delta of [-1,1]){const q=mod(delta*mod(h*h,p)*inv30,p);if(q<=1)continue;
if(q>=p||gcd(q,p)!==1)throw Error("q");examined++;
const {G,ds,rs,s,H}=direct(p,q,h),sig=signature(G,p,q);
if(sig.reason){rejected[sig.reason]++;continue}
accepted++;if(!(sig.key in bySignature))bySignature[sig.key]={terms:sig.terms,count:0,first:[p,q,h,delta]};bySignature[sig.key].count++;
rows.push([p,q,h,delta,sig.key]);if(!(p in firstByP))firstByP[p]=[p,q,h,delta,sig.key];
}}}
if(accepted+Object.values(rejected).reduce((a,b)=>a+b,0)!==examined)throw Error("partition");
let hash=2166136261>>>0;const serialized=JSON.stringify(rows);for(let i=0;i<serialized.length;i++)hash=Math.imul(hash^serialized.charCodeAt(i),16777619)>>>0;
return {maxP,examined,accepted,rejected,signatures:Object.keys(bySignature).length,bySignature,rows,fnv1a32:hash.toString(16).padStart(8,"0")};
}
module.exports={run,direct,signature};