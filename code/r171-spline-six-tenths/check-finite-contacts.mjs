// Run locally: node check-receipt.mjs
import {readFile} from "node:fs/promises";
const r={text:await readFile(new URL("./finite-contacts-q36.json",import.meta.url),"utf8")};
const X=JSON.parse(r.text), scale=10n**36n;
const min=a=>a.reduce((u,v)=>u<v?u:v),max=a=>a.reduce((u,v)=>u>v?u:v);
const rounded=(n,d,ceil)=>{if(d<0n){n=-n;d=-d}if(d===0n)throw Error("division by zero");const m=n%d,k=n/d;return k+(ceil?(m>0n?1n:0n):(m<0n?-1n:0n));};
const rat=(ns,ds)=>{const p=ns.flatMap(n=>ds.map(d=>[n,d]));return [min(p.map(([n,d])=>rounded(n,d,false))),max(p.map(([n,d])=>rounded(n,d,true)))];};
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]],inv=([a,b])=>[-b,-a],sub=(a,b)=>sum(a,inv(b));
const prod=(a,b)=>rat(a.flatMap(x=>b.map(y=>x*y)),[scale]);
const quotient=(a,b)=>{if(b[0]<=0n)throw Error("nonpositive denominator");return rat(a.map(x=>x*scale),b);};
const half=(a)=>rat(a,[2n]),dot=(a,b)=>sum(prod(a[0],b[0]),prod(a[1],b[1])),pair=(a,b,op)=>a.map((x,i)=>op(x,b[i]));
const rows=X.ledger.map(x=>({...x,P:x.P.map(q=>q.map(BigInt)),N:x.N.map(q=>q.map(BigInt)),phases:x.phases.map(q=>q.map(BigInt))}));
const F=X.F.map(q=>q.map(BigInt)), H=[127n,91n,72n].map(q=>q*scale/100n);
if(rows.map(x=>x.t).join(",")!=="0,.1,.2,.3,.375,.45,.525,.60"||X.owners.join(",")!=="32,32,275")throw Error("noncanonical menu");
if(rows.some(v=>BigInt(v.xp)<=0n||BigInt(v.gamma)<=0n||v.P[1][0]<=0n||v.N.some(row=>row[0]<=0n||row[0]>row[1])||v.phases.length!==3||v.phases.some((p,j)=>p[0]<0n||p[0]>p[1]||p[1]>=H[j])))throw Error("wrong signs or phase scope");
let total=0,incumbent,alternative,rawAmbiguous=0;
for(const a of rows)for(const b of rows)if(a.t!==b.t){
 const dy=pair(b.P,F,sub),deltaN=pair(a.N,b.N,sub),A=dot(a.N,a.N),B=dot(b.N,b.N);
 const raw=dot(a.N,pair(b.P,a.P,sub)),ref=sum(half(sub(B,A)),dot(deltaN,dy));
 const slopea=inv(quotient(a.N[0],a.N[1])),slopeb=inv(quotient(b.N[0],b.N[1]));
 const ia=quotient(A,a.N[1].map(n=>2n*n)),ib=quotient(B,b.N[1].map(n=>2n*n));
 const fix=prod(a.N[1],sum(sub(ib,ia),prod(sub(slopeb,slopea),dy[0])));
 const fact=dot(deltaN,pair(dy,pair(a.N,b.N,(x,y)=>half(sum(x,y))),sub));
 const lo=max([raw[0],ref[0],fix[0]]),hi=min([raw[1],ref[1],fix[1]]);
 if(lo<=0n||hi<lo)throw Error("nonpositive canonical directed support "+a.t+" "+b.t+" "+lo);
 const altlo=max([lo,fact[0]]),althi=min([hi,fact[1]]);
 if(althi<altlo)throw Error("factor form inconsistent");
 if(!incumbent||lo<incumbent[0])incumbent=[lo,a.t,b.t];
 if(!alternative||altlo<alternative[0])alternative=[altlo,a.t,b.t];
 if(raw[0]<=0n)rawAmbiguous++;total++;
}
if(total!==56||incumbent[0]!==BigInt(X.samTheta)||incumbent.slice(1).join(",")!==X.limiting.join(","))throw Error("mismatched canonical support");
console.log(JSON.stringify({checked:total,incumbent,alternative,rawAmbiguous,minNy:min(rows.map(x=>x.N[1][0])),minNx:min(rows.map(x=>x.N[0][0])),minY:min(rows.map(x=>x.P[1][0]))},(_,v)=>typeof v==="bigint"?v.toString():v));
