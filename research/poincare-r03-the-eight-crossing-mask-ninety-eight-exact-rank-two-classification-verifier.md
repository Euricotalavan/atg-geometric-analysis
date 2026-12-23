# Exact local verifier for the (0120324516746357:98) marked rank-two classification

This standalone integer replay checks the marked algebra identities in §§1–2 of [the classification theorem](poincare-r03-the-eight-crossing-mask-ninety-eight-chart-has-exactly-two-torus-families-and-one-exceptional-handlebody.md). Monomial exponents in the bounded multivariable route are single digits; the separate univariate BigInt arrays handle the higher-degree rational elimination. The final adjoint prefix replay stores twice each coefficient. All comparisons are exact. The true surface/topological marking and physical recognition are proved in the theorem and its two actual compressionbody sources.

~~~js

const VS="xyzwmnrstu",zero="0000000000",K=c=>c?new Map([[zero,BigInt(c)]]):new Map(),vr=j=>new Map([[zero.slice(0,j)+"1"+zero.slice(j+1),1n]]),add=(p,q)=>{const r=new Map(p);for(const [v,a]of q){const b=(r.get(v)||0n)+a;if(b)r.set(v,b);else r.delete(v);}return r;},scale=(a,p)=>a?new Map([...p].map(([k,b])=>[k,BigInt(a)*b])):K(0),neg=p=>scale(-1,p),sub=(a,b)=>add(a,neg(b));const mul=(a,b)=>{let R=new Map;for(const [x,u]of a)for(const [y,v]of b){const m=[...x].map((z,j)=>+z+(+y[j])).join(""),s=(R.get(m)||0n)+u*v;if(s)R.set(m,s);else R.delete(m);}return R;};const sum=(...x)=>x.reduce(add,K(0)),prod=(...x)=>x.reduce(mul,K(1)),power=(x,n)=>Array.from({length:n},()=>x).reduce(mul,K(1));
const collect=(p,vs)=>sum(...[...p].map(([k,c])=>prod(K(c),...[...k].map((d,i)=>power(vs[i]||vr(i),+d))))),pr=p=>[...p].sort().map(([w,c])=>[String(c),[...w].map((n,i)=>+n?VS[i]+(+n>1?"^"+n:""):"").filter(Boolean).join("")].join("*")).join(" + ")||"0";
function MAdd(a,b){const r=new Map(a);for(const [w,p]of b){const q=add(r.get(w)||K(0),p);if(q.size)r.set(w,q);else r.delete(w);}return r;}
function MMul(a,b){const r=new Map;for(const [w,p]of a)for(const [z,q]of b)if(w.length+z.length<=4){const s=add(r.get(w+z)||K(0),mul(p,q));if(s.size)r.set(w+z,s);else r.delete(w+z);}return r;}
const MScale=(c,a)=>c?new Map([...a].map(([m,z])=>[m,scale(c,z)])):new Map();
function exp(L){let P=new Map([["",K(1)]]),r=new Map();const scales=[384,192,48,8,1];for(let i=0;i<=4;i++){r=MAdd(r,MScale(scales[i],P));P=MMul(P,L);}return r;}
function ell(x,y,u=K(0)){return new Map([["X",scale(2,x)],["Y",scale(2,y)],["XY",u],["YX",neg(u)]]);}
const rel=(L,s)=>[...s].map(c=>exp(MScale(c===c.toLowerCase()?1:-1,L[c.toLowerCase()]))).reduce(MMul),normalize=(R,w,s,a=1)=>new Map([...(R.get(w)||K(0))].map(([k,c])=>{const d=384n**BigInt(s.length);if((BigInt(a)*c)%d)throw Error("not integral "+w);return[k,BigInt(a)*c/d]}).filter(([,c])=>c));
const mass=(L,S)=>S.map(s=>{const r=rel(L,s);return ["XY","XXY","XYY","XXXY","XYXY","YYYX"].map((w,i)=>normalize(r,w,s,[1,6,-6,24,12,-24][i]));});


const [x,y,z,w,m,n,r,s,t,u]=[0,1,2,3,4,5,6,7,8,9].map(vr),o=K(0),e=K(1);
const W=["abACBDcd","cdADaCBADCabcd"],old="cdbACBDcaCACBDabcd";
const iv=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase(),iw=s=>[...s].reverse().map(iv).join("");
const red=s=>[...s].reduce((a,c)=>a.at(-1)===iv(c)?a.slice(0,-1):a+c,"");
const put=(s,B)=>red([...s].map(c=>c===c.toLowerCase()?B[c]:iw(B[c.toLowerCase()])).join(""));
const eq=(a,b)=>{if(sub(a,b).size)throw Error(pr(a)+" != "+pr(b));};
if(red(old.replaceAll("ACBD","BADC"))!==W[1]||red(W[0].replace("ACBD","BADC"))!=="")throw Error("real word replacement");
const z0=sum(y,scale(2,w),neg(x)),n0=mul(w,sum(K(2),scale(-2,w),y,neg(x)));
const m0=sum(scale(-2,w),y,power(y,2),scale(-2,mul(y,w)),neg(mul(x,y)));
const D=sum(e,y,w),E=sum(power(y,2),scale(2,mul(y,w)),K(-1));
const L={a:ell(e,o),b:ell(o,e),c:ell(x,y,m),d:ell(z,w,n)},P=mass(L,W);
eq(P[0][0],sum(e,neg(mul(y,z)),x,mul(x,w)));
eq(P[1][0],sum(scale(2,w),neg(z),y,neg(x)));
const F=P.map(v=>v.slice(0,3).map(p=>collect(p,[x,y,z0])));
eq(F[0][0],sub(mul(D,x),E));eq(F[1][0],o);
eq(F[1][1],scale(3,sum(m,scale(2,n),scale(-2,w),scale(4,power(w,2)),neg(y),neg(power(y,2)),scale(2,mul(x,w)),mul(x,y))));
eq(F[1][2],scale(3,sum(m,n,scale(2,power(w,2)),neg(y),mul(y,w),neg(power(y,2)),mul(x,w),mul(x,y))));
const G=F[0][2],A=collect(G,[x,y,z,w,m0,n0]);
const adD=(p)=>sum(...[...p].map(([k,c])=>prod(power(D,1-+k[0]),power(E,+k[0]),new Map([["0"+k.slice(1),c]]))));
eq(adD(A),scale(3,prod(w,D,sum(K(3),scale(5,y),scale(2,w)))));
const H={a:ell(e,o),b:ell(x,o,m),c:ell(mul(x,y),y,n),d:ell(o,e)},Gd=mass(H,W);
eq(Gd[0][0],o);eq(Gd[1][0],sum(K(2),y,x,mul(x,y)));
eq(Gd[0][1],scale(3,sum(m,neg(mul(x,n)),prod(x,y,m),neg(prod(x,x,y)))));
eq(Gd[0][2],scale(3,sum(neg(n),mul(y,m),neg(mul(x,y)))));
const Qd=add(e,x),Yd=neg(add(K(2),x));
const repl=f=>sum(...[...f].map(([k,c])=>prod(power(Qd,2-+k[1]),power(Yd,+k[1]),new Map([[k[0]+"0"+k.slice(2),c]]))));
const hh=Gd[1].slice(1,3).map(p=>repl(collect(p,[x,y,z,w,o,neg(mul(x,y))])));
eq(hh[0],sum(scale(-15,x),scale(-21,power(x,2)),scale(-6,power(x,3))));
eq(hh[1],sum(K(-12),scale(-15,x),scale(-3,power(x,2))));

function EL(x,y,m,r,s){return MAdd(ell(x,y,m),new Map([["XXY",r],["XYX",scale(-2,r)],["YXX",r],["XYY",neg(s)],["YXY",scale(2,s)],["YYX",neg(s)]]));}
const big=mass({a:ell(e,o),b:ell(o,e),c:EL(x,y,m,r,s),d:EL(z,w,n,t,u)},W);
const rows=big.flatMap(v=>v.slice(3).map(f=>collect(f,[x,y,z0,w,m0,n0])));
const constants=rows.map(p=>new Map([...p].filter(([k])=>k.slice(6)==="0000")));
const D4=[
 [neg(z0),o,x,o],[neg(add(e,w)),neg(z0),y,x],[o,neg(add(e,w)),o,y],
 [e,o,K(2),o],[e,e,e,K(2)],[o,e,o,e]
];
for(let i=0;i<6;i++)eq(sub(rows[i],constants[i]),scale(12,sum(...D4[i].map((p,j)=>mul(p,[r,s,t,u][j])))));
const [K0,K1,K2,K3,K4,K5]=constants, J=sum(K3,K5,neg(K4));
const C0=sum(mul(z0,K3),K0),C1=sum(mul(add(e,w),K3),mul(z0,add(K5,J)),mul(x,J),K1),C2=sum(mul(D,J),mul(add(e,w),K5),K2);
const target=[sub(mul(D,C0),mul(add(x,scale(2,z0)),C2)),sub(mul(D,C1),mul(sum(K(2),scale(4,w),scale(2,y)),C2))];

const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a;};
const ad=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)));
const mu=(a,b)=>{let c=Array(a.length+b.length).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c);};
const po=(a,n)=>Array.from({length:n},()=>a).reduce(mu,[1n]);
const Q=[2n,6n],XP=[4n,12n,16n],WP=[-3n,-14n,-15n],Y=[0n,1n];
function elim(f){
 const k=Math.max(...[...f].map(([m])=>+m[0]+(+m[3])),0);
 return [...f].map(([m,c])=>[[c],po(Q,k-+m[0]-+m[3]),po(XP,+m[0]),po(WP,+m[3]),po(Y,+m[1])].reduce(mu)).reduce(ad,[]);
}
const abs=x=>x<0n?-x:x;const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function primitive(a){trim(a);const d=a.reduce(gcd,0n);return d?a.map(c=>c/d*(a.at(-1)<0n?-1n:1n)):a;}
const common=[[1n,1n],[3n,5n],po([1n,3n],4)].reduce(mu);
const factors=[[-1n,-13n,2n],[-1n,1n,12n]];
for(let i=0;i<2;i++)if(primitive(elim(target[i])).join()!==mu(common,factors[i]).join())throw Error("quartic numerator factorization");

function pref(s,M,A){
 let p=[0,0],R=Object.fromEntries([...A].map(c=>[c,[0,0]]));
 for(const c0 of s){const c=c0.toLowerCase(),a=c===c0?1:-1,v=M[c];
  if(a>0)p=p.map((x,i)=>x+v[i]);
  if(A.includes(c))R[c]=R[c].map((v,i)=>v+a*p[i]);if(a<0)p=p.map((x,i)=>x-v[i]);}
 return Object.values(R);
}
for(const k of [0,1]){
 const tests=[
  ["ac",{a:[1,0],b:[-1,1],c:[-1,-k],d:[1,0]},[[[1,-1],[0,-1]],[[-1,k],[0,1]]]],
  ["ab",{a:[1,0],b:[-1,k],c:[-1,-1],d:[1,0]},[[[1,-k],[0,-1]],[[-1,1],[0,1]]]],
  ["ad",{a:[0,1+k],b:[-1,-1],c:[1,0],d:[0,-k]},[[[1,1],[1,0]],[[-1,2*k],[-1,2*k+1]]]],
  ["ab",{a:[0,1+k],b:[-1,-k],c:[1,0],d:[0,-1]},[[[1,k],[1,k+1]],[[-1,2],[-1,1]]]],
  ["bd",{a:[1,0],b:[-2,-1],c:[0,1],d:[1,-1]},[[[1,1],[0,1]],[[-1,0],[0,-1]]]]
 ];
 for(const [s,B,E] of tests)if(JSON.stringify(W.map(v=>pref(v,B,s)))!==JSON.stringify(E))throw Error("affine signed prefix forms");
}
const overlap={a:"p",b:"Pq",c:"QP",d:"p"},exception={a:"p",b:"PPQ",c:"q",d:"Qp"};
for(const B of [overlap,exception])if([...W,old].some(v=>put(v,B)))throw Error("literal true word baseline");
function terms(S,g,B){
 let total={X:0,Y:0,XX:0,XY:0,YX:0,YY:0};
 for(const W of S){
   let p="";
   for(const c of W){const G=c.toLowerCase(),A=B[G],s=c===G?1:-1;if(s===1)p+=A;
     if(g===G){
       let f={X:0,Y:0,XX:0,XY:0,YX:0,YY:0};
       for(const b of p){const x=b.toLowerCase()==="p"?"X":"Y",v=b===b.toLowerCase()?1:-1;
         const old={...f};f[x]+=2*v;
         for(const y of "XY")f[y+x]+=old[y]*v;
         f[x+x]+=1;
       }
       for(const w of Object.keys(total))total[w]+=s*f[w];
     }
     if(s===-1)p+=iw(A);
   }
 } return Object.values(total);
}
if(terms(W,"a",overlap).join()!=="0,0,2,0,4,-2"||terms(W,"c",overlap).join()!=="0,0,0,0,0,-2")throw Error("overlap quadratic adjoint prefixes");
console.log("m98 exact: true replacement, two cubic lines, quartic exception, and full doubled-prefix rigidity");

~~~
