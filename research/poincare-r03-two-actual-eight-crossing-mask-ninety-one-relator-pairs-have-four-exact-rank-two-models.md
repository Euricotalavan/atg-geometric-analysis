# The two actual eight-crossing mask-91 relator pairs have exactly four rank-two models

Use either of the two actual genus-two ribbon charts \(0120341562475376:91\) and \(0120341562735746:91\) in the [exact twenty-five-chart compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md), with its own rooted old edge marking in each case. Its surface face and actual trace give the same literal extra presentation
\[
                 W_1=\mathsf{dcACBDab},\qquad W_2=\mathsf{AdBabDACBDabcd}
\]
to be killed in the actual rank-two free target. In any such generating target the two words vanish exactly in the following four normalized models, with \(p,q\) an actual target free basis and capital letters indicating inverse:
\[
\begin{array}{c|cccc}
 &a&b&c&d\\\hline
 {\rm I}&p&q&QP&pq\\
 {\rm II}&p&q&QQ&q\\
 {\rm III}&p&PqPq&QP&q\\
 {\rm IV}&1&p&q&1
\end{array}
\]
In each supplied chart these give exactly four actual boundary-marked handlebodies killing its trace, as separate markings. There is no topological assertion here about their gluings or another eight-crossing row.

## 1. Actual abelianization and cubic phases

Modulo \(W_1\), its terminal subword \(\mathsf{ACBDab}\) equals \(\mathsf{CD}\). Substituting that subword in \(W_2\) replaces the latter by the literally equivalent shorter relator \(W'_2=\mathsf{AdBabDCDcd}\). Use the [faithful filtered exponential expansion of the free group](poincare-r03-the-seven-crossing-mask-twenty-nine-relator-pair-has-five-exact-rank-two-models.md), §§1–2. For independent abelian vectors we may take the corresponding full logarithms \(X,Y\) as formal coordinates: they are primitive and their invertible linear part gives a continuous filtered automorphism. In degree two the two exact wedge equations are
\[
  a_1\wedge b_1+a_1\wedge c_1+a_1\wedge d_1+b_1\wedge d_1=0,\qquad
  a_1\wedge b_1-a_1\wedge d_1+c_1\wedge d_1=0 .
\]
They are half the sum of ordered brackets of the signed letter abelianizations in the actual words.

If \(a_1,b_1\) are independent, set \(X=\log a,\ Y=\log b\), \(c_1=(x,y),d_1=(z,w)\). The wedge equations become
\[
                  z=1+y+w,\qquad xw=w-1+yz.
\]
In particular \(w=0\) would make \(y^2+y-1=0\), impossible for rational \(y\), so \(w\ne0\). Call the doubled second-order logarithm coefficients of \(c,d\) in \([X,Y]\) respectively \(m,n\). Once the wedge equations hold, twice the degree-three coefficients in the primitive basis \(J=[X,[X,Y]],K=[Y,[X,Y]]\) for the first relator are
\[
                  n+m+yz+xy,\quad n+yz.
\]
Thus \(m=-xy,\ n=-yz\). With those values the second doubled pair is
\[
                       3z+x-2zw,\quad -(w-1)(2w-1).
\]
These are exact polynomial consequences of the true signed exponential product, replayed in §3. For \(w=1\), the first equation gives \(x=-z\); then \(x=yz\) and \(z=2+y\) give the two phases \((x,y,z,w)=(-1,-1,1,1),(0,-2,0,1)\), respectively models I and II. For \(w=1/2\), one has \(x=-2z\) and \((1+y)z=1/2\). With \(z=y+3/2\) this yields \(y=-1/2\) or \(-2\), hence the two phases \((-2,-1/2,1,1/2)\) and \((1,-2,-1/2,1/2)\). The first is the phase of model III: its true basis slots are \(p=a,q=d\), and there \(b_1=-2p_1+2q_1,c_1=-p_1-q_1\). Section 2 excludes the second.

If instead \(a_1\ne0\) but \(b_1=k a_1\), the first wedge equation forces \(a_1,d_1\) independent (otherwise \(c_1\) also lies on that line), and in those coordinates \(c_1=(1,-1-k)\). With \(X=\log a,\ Y=\log d\), let \(m,n\) denote twice the degree-two coefficients of \(b,c\). The two doubled cubic rows are
\[
                (-1+n+m-2k-k^2,\ -m+k+k^2),\qquad
                (m,\ -1-n+k).
\]
The first forces \(n=1+k\); the last would force \(n=k-1\), contradiction. Finally, if \(a_1=0\), the wedge equations give \(b_1\wedge d_1=c_1\wedge d_1=0\). Rank two forces \(d_1=0\) and \(b_1,c_1\) independent. This is phase IV with actual basis slots \(p=b,q=c\).

## 2. The fourth-degree exclusion and all exact words

For the last half phase \((x,y,z,w)=(1,-2,-1/2,1/2)\), the actual first two orders agree with the group-like baselines \(C_0=\exp(xX+yY+m[X,Y]/2)\), \(D_0=\exp(zX+wY+n[X,Y]/2)\), where \(m=2,n=-1\). Write \(c=C_0U,d=D_0V\), so \(U,V=1+O(3)\). In each degree-four baseline relator use the three coordinates \([XXXY]\), \([XYXY]/2\), \(-[YYYX]\). These read the corresponding coefficients of \([X,J],[Y,J]=[X,K],[Y,K]\). Scaling all three coordinates by \(24\cdot 2^4=384\), the exact baseline triples are \((72,48,-88)\) and \((-16,112,64)\). In the replay the doubled formal logs are weighted by \(2^j\) in degree \(j\), so these are integer coefficients; lower differences are zero.

Write the primitive corrections \(U_3,V_3\) as \((u,v),(s,t)\) in \(J,K\), keeping the same scale. The signed linear prefix pairs for the two relators at this phase are \((X,X+Y)\) and \(((X-Y)/2,-2Y)\). Indeed in general they are \((X,X+Y)\) and \((-zX-wY,(x-1)X+yY)\). Inserting the correction after its positive baseline and before its inverse negative baseline gives precisely the bracket contributions of these two prefix pairs. The first relator therefore requires \((u+s,v+s+t,t)=(-72,-48,88)\). The third coordinate of the second requires \(64-v/2-2t=0\); hence \(v=-224,\ s=88,\ u=-160\). Its first coordinate then equals \(-16+u/2=-96\ne0\). This excludes that phase, without an integrality assumption on the normalized generators.

For the four surviving phases take the actual pair in the listed basis slots, not an a priori new basis. The other two words agree in abelianization with the indicated word baselines, and the baselines satisfy both literal relators by free reduction. Suppose an auxiliary difference from one of those baselines has first nonzero homogeneous degree \(j\ge2\), and call the two degree-\(j\) primitive differences \(U_j,V_j\) (one can vanish). The equations at the next degree are \([L_i,U_j]+[M_i,V_j]=0\) for \(i=1,2\). The actual signed prefix forms in \(p_1,q_1\) are
\[
\begin{array}{c|c|cc|cc}
 &\text{correction slots}&L_1&M_1&L_2&M_2\\\hline
 {\rm I}&c,d&(1,0)&(1,1)&(-1,-1)&(-2,-1)\\
 {\rm II}&c,d&(1,0)&(1,1)&(0,-1)&(-1,-2)\\
 {\rm III}&b,c&(1,-1)&(1,0)&(1,0)&(0,-1)\\
 {\rm IV}&a,d&(-1,-1)&(1,0)&(-1,0)&(0,1)
\end{array}
\]
Exponent balance cancels individual next-degree auxiliary terms; a product of two degree-\(j\) correction terms cannot contribute to degree \(j+1\). The exact determinant of \((L_1+tL_2,M_1+tM_2)\) is \(1-t-t^2\) in every row. At its two distinct roots the first form is nonzero and the second is its multiple by, in row order, \((1-2t)/(1-t),1-t,1/(1+t),-1/(1+t)\), respectively. The proportionality values are different at the two roots in every row. The homogeneous centralizer of a nonzero linear form in a free associative algebra consists of its powers (change variables to one basis letter and compare its commutator coefficients); its primitive homogeneous terms of degree \(\ge2\) vanish in characteristic zero. The two root substitutions therefore give \(U_j+\rho V_j=0\) for different \(\rho\), a contradiction. Faithfulness implies the exact baselines. Since the actual four words generate, these two actual basis letters freely generate by Hopficity.

The four displayed models yield four distinct marked abelian kernels and hence distinct whole boundary kernels, already by the matrices of their four exponent-sum vectors. The compiler provides the actual surface presentation and the actual traced class, so the four epimorphisms are realized as genuine marked handlebodies by [Jaco, Lemma 4.1, pp. 373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0); their boundary-marked uniqueness is [Biringer–Johnson–Minsky, Lemma 4.2, PDF pp. 15–16](https://arxiv.org/pdf/1011.0021#page=15). The reasoning asserts only the two stated physical markings.

## 3. Exact sparse replay

This checks the cubic equations with the actual scalar substitutions, the excluded degree-four phase, all four free reductions, and all four signed prefix pencils. Scalar arithmetic is BigInt; a doubled log's exponential uses the weights \(384,192,48,8,1\), truncated through degree four.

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

const [x,y,z,w,m,n]=[0,1,2,3,4,5].map(vr),o=K(0),e=K(1),W=["dcACBDab","AdBabDCDcd"];
const z0=sum(e,y,w),xw=sum(w,neg(e),mul(y,z0));
function rw(f){let R=new Map;for(const[k,c]of collect(f,[x,y,z0]).entries()){
const a=[...k].map(Number);if(a[0]&&a[3]){a[0]--;a[3]--;R=add(R,rw(mul(new Map([[a.join(""),c]]),xw)));}
else R=add(R,new Map([[k,c]]));}return R;}
const L={a:ell(e,o),b:ell(o,e),c:ell(x,y,m),d:ell(z,w,n)},H=mass(L,W);
function test(p,q){if(sub(p,q).size)throw Error(pr(p)+" != "+pr(q));}
const Three=K(3),D=mul(y,z0);for(const k of [0,1])test(rw(H[k][0]),K(0));
test(rw(H[0][1]),scale(3,sum(n,m,D,mul(x,y))));test(rw(H[0][2]),scale(3,sum(n,D)));
const m0=neg(mul(x,y)),n0=neg(D),mr=f=>rw(collect(f,[x,y,z0,w,m0,n0]));
test(mr(H[1][1]),rw(scale(3,sum(scale(3,z0),x,scale(-2,mul(z0,w))))));
test(mr(H[1][2]),rw(scale(3,prod(neg(sub(w,e)),sub(scale(2,w),e)))));
const k=x,yy=neg(add(e,k)),B={a:ell(e,o),b:ell(k,o,m),c:ell(e,yy,n),d:ell(o,e)},L2=mass(B,W);
[[sum(neg(e),n,m,scale(-2,k),neg(power(k,2))),sum(neg(m),k,power(k,2))],[m,sum(neg(e),neg(n),k)]].forEach((a,j)=>a.forEach((b,i)=>test(L2[j][i+1],scale(3,b))));
console.log("exact cubic conditions in independent and dependent charts");

const S={a:ell(K(2),o),b:ell(o,K(2)),c:ell(K(2),K(-4),K(8)),d:ell(K(-1),K(1),K(-4))};
const F=mass(S,W).map(a=>a.map(p=>Number(p.get(zero)||0n)));
if(JSON.stringify(F)!=="[[0,0,0,72,48,-88],[0,0,0,-16,112,64]]")throw Error("scaled quartic");
const [[,,,a0,b0,c0],[,,,a1,b1,c1]]=F,t0=-c0,v0=2*(c1-2*t0),s0=-b0-v0-t0,u0=-a0-s0;
if(2*a1+u0!==-192)throw Error("quartic inconsistency");
const models=[
 [{a:"p",b:"q",c:"QP",d:"pq"},"cd",[[1,0],[1,1],[-1,-1],[-2,-1]]],
 [{a:"p",b:"q",c:"QQ",d:"q"},"cd",[[1,0],[1,1],[0,-1],[-1,-2]]],
 [{a:"p",b:"PqPq",c:"QP",d:"q"},"bc",[[1,-1],[1,0],[1,0],[0,-1]]],
 [{a:"",b:"p",c:"q",d:""},"ad",[[-1,-1],[1,0],[-1,0],[0,1]]]
];
const iv=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase(),iw=w=>[...w].reverse().map(iv).join("");
const red=w=>{let s=[];for(const c of w)if(s.at(-1)===iv(c))s.pop();else s.push(c);return s.join("");};
const put=(w,A)=>red([...w].map(c=>c===c.toLowerCase()?A[c]:iw(A[c.toLowerCase()])).join(""));
const v={p:[1,0],P:[-1,0],q:[0,1],Q:[0,-1]};
function pre(s,A,B){let p=[0,0],M=Object.fromEntries([...B].map(c=>[c,[0,0]]));for(const b of s){const c=b.toLowerCase(),g=b===c?1:-1,d=[...A[c]].map(t=>v[t]).reduce(([x,y],[z,w])=>[x+z,y+w],[0,0]);if(g>0)p=p.map((x,i)=>x+d[i]);if(B.includes(c))M[c]=M[c].map((x,i)=>x+g*p[i]);if(g<0)p=p.map((x,i)=>x-d[i]);}return Object.values(M);}
const det=([a,b],[c,d])=>a*d-b*c;
for(const [A,B,P]of models){if([...W,"AdBabDACBDabcd"].some(w=>put(w,A)))throw Error("actual tuple");
if(JSON.stringify(W.flatMap(w=>pre(w,A,B)))!==JSON.stringify(P))throw Error("signed prefix");
const [a,b,c,d]=P;if([det(a,b),det(a,d)+det(c,b),det(c,d)].join()!=="1,-1,-1")throw Error("pencil");}
console.log("exact excluded quartic phase and all four literal models and prefix pencils");

~~~
