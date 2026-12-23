# A fourth-degree obstruction closes the actual seven-crossing four-center chart

Keep only the [actual four-center seven-crossing chart](poincare-r03-the-actual-seven-crossing-four-center-chart-has-five-small-marked-handlebody-targets-and-an-exact-conic.md), with visit word \(01203415635246\) and mask \(50\) (or the same chart read in its mirror). The following exact fourth-degree comparison excludes **every** previously unresolved nonzero conic sector with \(|\det(P_1,S_1)|>1\). Consequently exactly the five previously realized marked handlebodies kill its actual trace. The [ten physical one-hit pairs](poincare-r03-the-five-small-actual-seven-crossing-four-center-targets-have-an-exact-original-genus-one-roster.md) now describe all twenty-five ordered original gluings, and in the integral-homology-sphere case this chart always gives an actual original genus-one destabilization. No statement is made about another seven-crossing chart or about supplying this chart.

## 1. Fourth-order comparison in the exact nonzero chart

Only the actual \(F_2\)-target with \(\det(P_1,S_1)\ne0\) needs consideration, since the same marked theorem, §3, handled its zero case at full word level. The true physical marking gives exactly
\[
                 PQRS=SQPR,\qquad PRSQ=RQPS.
\]
Use the faithful completed rational exponential expansion of the actual free group. Normalize \(P_1,S_1\) to the two independent degree-one variables and make their degree-two logarithm coefficients zero by a simultaneous formal conjugation, as in the marked conic proof. Write \(X=\log P,\ Y=\log S\) for the **full** logarithms in the following formulas. The marked degree-two and degree-three equations give \(Q_1=(u,y)\), \(R_1=(-1-u-y,u-y)\), and the doubled logarithm degree-two coefficients
\[
    p=-y(1+u+y),\qquad q=2y(1+y),\qquad y(y+1)+u(u+1)=0 .
\]
The coefficients follow directly from the first and third coordinates of the cubic table there, with \(w=u-y\). Thus the actual \(Q,R\) agree through degree two with the group-like baselines
\[
 Q_0=\exp\!\left(uX+yY-\tfrac12y(1+u+y)[X,Y]\right),\qquad
 R_0=\exp\!\left((-1-u-y)X+(u-y)Y+y(1+y)[X,Y]\right).
\]
Here rational operations take place in formal series, not in the free group. Put \(Q=Q_0 U,\ R=R_0 V\); the auxiliary group-like corrections \(U,V\) are \(1+O(3)\). Denote their degree-three terms by \(U_3,V_3\). They are primitive by comparing degree three in their group-like coproducts. In two variables a homogeneous primitive of degree three is a linear combination of \(J=[X,[X,Y]]\) and \(K=[Y,[X,Y]]\), using only the degree-one terms of \(X,Y\) in these brackets. For example in multidegree \((2,1)\) the coefficients \(a,b,c\) of \(XXY,XYX,YXX\) obey \(2a+b=b+2c=0\) from the two nontrivial coproduct factors; the swapped multidegree is identical, and a pure cube is not primitive.

Let \(W_j\) be degree four of the corresponding literal balanced relator evaluated at \(P,Q_0,R_0,S\) (subtract 1). Its lower-degree differences vanish after the conic identities, both by the old equations through degree three and in the independent replay in §2. Therefore the degree-four result depends only on the degree-one parts of the full \(X,Y\): formal substitution of higher terms into a homogeneous difference of degree at least four cannot change degree four. Inserting the actual corrections \(U,V\) contributes, in the two relators respectively,
\[
        [X-Y,U_3]-[Y,V_3],\qquad [X+Y,U_3]+[X,V_3].
\]
For a direct check put \(U\) after a positive \(Q_0\), and \(U^{-1}\) before a negative \(Q_0^{-1}\), and similarly \(V\) at \(R_0\). Add the signed linear prefixes preceding these inserts. These are exactly \((X-Y,-Y)\) and \((X+Y,X)\) for the two relators; individual degree-four terms cancel by the opposite exponents, and two degree-three insertions have degree at least six.

For each \(W_i\) put \(a_i=[XXXY]W_i,\ b_i=[XYXY]W_i/2,\ c_i=-[YYYX]W_i\). For the correction terms these are coordinates on
\[
 [X,J],\qquad [Y,J]=[X,K],\qquad [Y,K]
\]
respectively: the indicated monomial coefficients there are \(1,2,-1\). We only compare these three monomials, so no assumption about the other coordinates of the baseline difference is needed. Write \(U_3=\lambda J+\rho K\), \(V_3=\nu J+\xi K\). The two actual identities require
\[
\begin{array}{lll}
 a_1+\lambda=0,&b_1+\rho-\lambda-\nu=0,&c_1-\rho-\xi=0,\\
 a_2+\lambda+\nu=0,&b_2+\rho+\lambda+\xi=0,&c_2+\rho=0 .
\end{array}
\]
Eliminating \(\lambda,\rho,\nu,\xi\) leaves \(b_1-c_2+a_2=0\) and \(b_2-a_1+c_1=0\). The exact expansions in §2 give, on the conic,
\[
         b_1-c_2+a_2=-\frac{u(u+1)(2u+1)}6,\qquad
         b_2-a_1+c_1=-\frac{u(u+1)(1+2y)}6 .
\]
If \(u\notin\{0,-1\}\), both vanish only at \(u=y=-1/2\), where \(y(y+1)+u(u+1)=-1/2\), contrary to the actual cubic identity. Thus \(u=0,-1\), and the actual conic then gives \(y=0,-1\). These are exactly the four marked degree-one phases of the genuine word models already proved in §3 of the older conic theorem. Indeed \(y=A/C,\ u=E/C\) are now integers with greatest common divisor of \(A,E,C\) equal to one, so \(|C|=1\), and that theorem forces the full words. The fifth genuine target remains its exact zero phase. This closes the algebra and hence the actual small-target topological classification in this chart only.

## 2. Independent exact sparse-polynomial replay

This replay simply multiplies noncommuting series words through degree four while storing their scalar coefficients as integer polynomials in \(y,u\). Its only scalar reduction is \(y^2=-y-u^2-u\). An exponential of a logarithm given doubled is scaled by \(384\): the coefficients multiplying the first five doubled powers are \(384,192,48,8,1\). Thus each eight-letter product has common denominator \(384^8\), retained exactly as a BigInt. No approximate roots or finite sampling of slopes are used. The check replays the zero lower terms, the actual prefix forms and the two scalar residues.

~~~js

const K=c=>c?new Map([["0,0",BigInt(c)]]):new Map(),Y=new Map([["1,0",1n]]),U=new Map([["0,1",1n]]);
function add(p,q){const r=new Map(p);for(const [m,z] of q){const t=(r.get(m)||0n)+z;if(t)r.set(m,t);else r.delete(m);}return r;}
const sum=(...ps)=>ps.reduce(add,K(0)),scale=(c,p)=>c?new Map([...p].map(([m,z])=>[m,BigInt(c)*z])):K(0),neg=p=>scale(-1,p),sub=(a,b)=>add(a,neg(b));
function mul(p,q){let r=K(0);for(const [m,z] of p)for(const [n,w] of q){const [a,b]=m.split(",").map(Number),[c,d]=n.split(",").map(Number);r=add(r,new Map([[[(a+c),(b+d)].join(","),z*w]]));}return r;}
function reduce(p){let r=K(0);const j=sub(neg(Y),sum(mul(U,U),U));for(const [m,z] of p){const [a,b]=m.split(",").map(Number);if(a<2)r=add(r,new Map([[m,z]]));else r=add(r,reduce(mul(new Map([[[a-2,b].join(","),z]]),j)));}return r;}
function MAdd(a,b){const r=new Map(a);for(const [w,p] of b){const q=add(r.get(w)||K(0),p);if(q.size)r.set(w,q);else r.delete(w);}return r;}
function MMul(a,b){const r=new Map();for(const [w,p] of a)for(const [z,q] of b)if(w.length+z.length<=4){const s=add(r.get(w+z)||K(0),mul(p,q));if(s.size)r.set(w+z,s);else r.delete(w+z);}return r;}
const MScale=(c,a)=>c?new Map([...a].map(([m,z])=>[m,scale(c,z)])):new Map();
function exp(L){let P=new Map([["",K(1)]]),r=new Map();
const scales=[384,192,48,8,1];for(let i=0;i<=4;i++){r=MAdd(r,MScale(scales[i],P));P=MMul(P,L);}return r;}
const L={p:new Map([["X",K(2)]]),s:new Map([["Y",K(2)]]),
q:new Map([["X",scale(2,U)],["Y",scale(2,Y)],["XY",neg(mul(Y,sum(K(1),U,Y)))],["YX",mul(Y,sum(K(1),U,Y))]]),
r:new Map([["X",scale(-2,sum(K(1),U,Y))],["Y",scale(2,sub(U,Y))],["XY",scale(2,mul(Y,add(K(1),Y)))],["YX",scale(-2,mul(Y,add(K(1),Y)))]])};
const rel=["pqrsRPQS","prsqSPQR"];
const powers=["XXXY","XYXY","YYYX"];
const W=rel.map(s=>[...s].map(x=>exp(MScale(x===x.toLowerCase()?1:-1,L[x.toLowerCase()]))).reduce(MMul));
const den=384n**8n;
const V={p:[K(1),K(0)],s:[K(0),K(1)],q:[U,Y],r:[neg(sum(K(1),U,Y)),sub(U,Y)]};
function forms(s){let prefix=[K(0),K(0)], A=[K(0),K(0)],B=[K(0),K(0)];for(const x of s){const j=x.toLowerCase(),sgn=x===j?1:-1; if(sgn===1)prefix=prefix.map((p,i)=>add(p,V[j][i]));const C=j==="q"?A:j==="r"?B:null;
if(C)C.forEach((c,i)=>C[i]=add(c,scale(sgn,prefix[i])));if(sgn===-1)prefix=prefix.map((p,i)=>sub(p,V[j][i]));}return [A,B];}
const ws=W.map(a=>powers.map(w=>reduce(a.get(w)||K(0))));
const fs=rel.map(forms);

const [[a,b,c],[d,e,f]]=ws; // raw coefficients in order XXXY,XYXY,YYYX
const c1=reduce(sum(b,scale(2,f),scale(2,d)));
const c2=reduce(sum(e,scale(-2,a),scale(-2,c)));
const tests=[
  sum(scale(-1,U),scale(-3,mul(U,U)),scale(-2,mul(mul(U,U),U))),
  neg(mul(mul(U,add(U,K(1))),add(K(1),scale(2,Y))))
];
if(sub(scale(3,c1),scale(den,tests[0])).size ||
   sub(scale(3,c2),scale(den,tests[1])).size) throw Error("fourth-order residues");
for(const a of W){
 if((a.get("")||K(0)).get("0,0")!==den)throw Error("constant term");
 for(const [w,p] of a)if(w.length>0&&w.length<4&&reduce(p).size)
  throw Error("nonzero lower degree "+w);
}
const target=[[[1,-1],[0,-1]],[[1,1],[1,0]]];
for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let l=0;l<2;l++)
 if(sub(fs[i][j][l],K(target[i][j][l])).size)throw Error("prefix comparisons");
console.log("Both exact fourth-order conic residues and prefix forms verified.");
~~~