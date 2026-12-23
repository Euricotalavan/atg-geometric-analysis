# The actual eight-crossing \(0120341563725746:106\) relators force one of three exact compression words

In the genuine genus-two filling row \(0120341563725746\), mask \(106\), the [actual compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md) gives the old four edges \(10,11,12,15\) as \(a,b,c,d\) with true surface face and trace words \(\texttt{cabADBCd},\texttt{bADBCBdabc}\). The actual face gives \(\texttt{bADBC}=\texttt{ACD}\), so the marked pair of relators to be killed is
\[
                    W_1=\texttt{cabADBCd},\qquad
                    W_2=\texttt{ACDBdabc}.
\]
Uppercase denotes inverse. If the four named words generate an actual free group of rank two and kill these relators, they kill at least one of the three literal words
\[
                              c,\qquad da,\qquad c a b^2 d .
\]
The list is of branches, not a disjointness claim. Conversely the quotient after adding any of these three conditions is exactly \(\mathbb Z*\mathbb Z^2\). This is an exact argument for the one stated actual pair of relators, not the different word with mask \(106\).

## 1. Exact phase calculations

Use the [faithful completed exponential expansion](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. Uppercase here still denotes inverse, and subscripts 1 denote degree-one forms. The two degree-two equations are
\[
                 a_1\wedge b_1-b_1\wedge d_1-c_1\wedge d_1=0,\qquad
                 a_1\wedge b_1+a_1\wedge c_1-b_1\wedge d_1=0.
\]
In particular \((a_1-d_1)\wedge c_1=0\). If \(a_1,d_1\) are independent, use the corresponding axes \(X,Y\), and write \(b_1=(x,y),c_1=(z,w)\). Then \(z=y-x,w=x-y\). Normalize the degree-two logs of \(a,d\) to zero by a common formal conjugation and put \(m,n\) for twice the degree-two log coefficients of \(b,c\). The actual scaled prefix rows \(T/6\) after substituting \(z,w\) are
\[
 \begin{array}{c|cc}
 W_1&m-xy+y+y^2&m+n-x^2+xy+y\\
 W_2&m+n+x+xy-y^2&m+x+x^2-xy .
 \end{array}
\]
The first row sets \(m=y(x-y-1),\ n=(x-y)^2\). The second then becomes the same equation twice, \(x^2+x-y-y^2=0\). Thus the two branches are \(x=y\) and \(x+y+1=0\), with overlap allowed.

If \(a_1,d_1\) are dependent and one is nonzero, \(a_1\ne0\): otherwise the wedge equations force both other vectors onto the nonzero line of \(d_1\). Put \(d_1=k a_1\). If \(k\ne1\), the sum constraint makes \(c_1\) dependent with \(a_1\), hence \(b_1\) is independent. Then the first wedge equation gives \(k=-1\). If \(k=1\), the equation says \(c_1+2b_1\) is on the \(a_1\) line, so again \(a_1,b_1\) are independent. In those independent axes \(c_1=(x,y),d_1=(k,0)\), where \((y,k)=(0,-1)\) or \((-2,1)\). With doubled degree-two coefficients \(m,n\) now belonging to \(c,d\), the exact two cubic rows are
\[
\begin{array}{c|cc|cc}
 &(T_1)_X/6&(T_1)_Y/6&(T_2)_X/6&(T_2)_Y/6\\\hline
(0,-1)&-m-nx&-n&m&-n\\
(-2,1)&2+m-nx+2x&-2+n&-2+m-2x&2-n .
\end{array}
\]
The latter gives \(n=2,m=-2,x=-2\); the former leaves \(x\) arbitrary with \(m=n=0\). Finally, if \(a_1=d_1=0\), the actual \(b_1,c_1\) are independent by generation. This includes all dependent cases.

## 2. Full formal baselines and rigidity

First note the genuine free-group substitutions for each proposed extra equation. When \(c=1\), set \(P=a,U=da,V=b\); the relators reduce to the commutation of \(U,V\). When \(da=1\), set \(P=b,U=a,V=c\); the relators again reduce to the commutation of \(U,V\). When \(cab^2d=1\), set \(P=a,U=ab,V=bd\); then \(b=P^{-1}U,d=U^{-1}PV,c=(UV)^{-1}\), and again the two relators reduce to the commutation of \(U,V\). These are invertible word eliminations, and each substituted relator is conjugate to the commutator or its inverse, as checked in §3. In particular they actually give the claimed \(\mathbb Z*\mathbb Z^2\) quotients. They are used below also as identities in the complete group-like algebra.

In the independent case of §1 take the **actual** full logarithms of \(a,d\) as the primitive formal axes (invertible linear part gives a complete change of free variables). If \(x=y\), use full baselines \(b=(da)^x,c=1\), where powers with rational exponents mean the exponential of the scaled formal logarithm. These words have the exact linear phases and satisfy the first branch substitution. For \(x+y+1=0\), keep \(a,d\) actual and choose a formal group-like \(P_0=\exp L\) solving
\[
                             d=P_0^{-(x+1)} a P_0^x .
\]
This is possible without treating \(P_0\) as an actual free word: comparing formal logarithms determines \(L_1=a_1-d_1\), and in each higher homogeneous degree an added primitive coefficient \(L_j\) changes the right-hand logarithm by \(-L_j\) in that degree only. Solve successively in the complete free Lie algebra using the Baker–Campbell–Hausdorff product. The baselines
\[
                 b=a^{-1}P_0^{\,x+1},\qquad c=P_0^{-(2x+1)}
\]
then have the required linear forms and satisfy the third branch, since \(U=ab=P_0^{x+1}\), \(V=bd=P_0^x\), and \(c=(UV)^{-1}\).

In the dependent case \(d_1=-a_1\) with \(a,b\) as axes, use baselines \(c=a^x,d=a^{-1}\), satisfying the second branch. In the dependent case \(d_1=a_1\), use \(c=(ab)^{-2},d=b^{-1}ab\), satisfying the third branch with \(U=V=ab\). For \(a_1=d_1=0\) take \(a=d=1\), with actual \(b,c\) as axes. This last baseline satisfies the second branch. Each full baseline has exactly the degree-one part of its original words; no claim about the actual words has yet been made.

Write each of the two corrected variables as its specified baseline followed by a group-like correction of linear part zero. If either differs, take their first common potentially nonzero primitive terms \(R,S\) in degree \(j\ge2\). The original next-degree equations are \([L_i,R]+[M_i,S]=0\), with signed actual prefix forms:
\[
\begin{array}{c|c|cc|cc}
\text{axes}&\text{corrections}&L_1&M_1&L_2&M_2\\\hline
 a,d&b,c&X+Y&Y&X+Y&X\\
 a,b,\ d_1=-a_1&c,d&-X&-xX-Y&X&-Y\\
 a,b,\ d_1=a_1&c,d&X&2X+Y&X&-Y\\
 b,c,\ a_1=d_1=0&a,d&-X&-X-Y&-X-Y&-X
\end{array}
\]
The exact universal prefix rule is checked in §3: for a positive occurrence the auxiliary comes after the actual baseline, for an inverse it comes before the inverse baseline with a minus sign. Exact balance cancels degree-\((j+1)\) individual terms, and products of two auxiliaries have degree at least \(j+2\). With the sums and differences of the two equations, the first three rows each have one combination with zero first form and nonzero second form. Primitive centralizers force \(S=0\) and then \(R=0\). In the last row the sum forces \(R+S=0\), while the difference forces \(R-S=0\), by the same primitive centralizer. This contradiction proves equality with the baselines, by faithfulness. In particular the indicated compression word is actually the identity in the original free group, not just in its low-degree quotients or its abelianization.

## 3. Exact signed replay

The formal degree-three and universal prefix calculations, and full substitutions for the three word branches, are rechecked with integer arithmetic and actual free reduction.

~~~js
const P=x=>typeof x==="string"?new Map([[x,1]]):new Map(x?[["",x]]:[]);
function add(...rows){const R=new Map();for(const row of rows)for(const [k,v] of row){ const a=(R.get(k)||0)+v;if(a)R.set(k,a);else R.delete(k);}return R;}
const scale=(n,p)=>new Map([...p].flatMap(([k,v])=>n*v?[[k,n*v]]:[]));
const neg=p=>scale(-1,p);
const mul=(p,q)=>add(...[...p].flatMap(([a,b])=>[...q].map(([c,d])=>new Map([[[...a+c].sort().join(""),b*d]]))));
const sub=(a,b)=>add(a,neg(b));
function rewrite(p,monomial,replacement){return add(...[...p].map(([k,v])=>{
 let rest=k;for(const a of monomial)rest=rest.replace(a,"");
 return k.length-rest.length===monomial.length?
 rewrite(mul(new Map([[rest,v]]),replacement),monomial,replacement):new Map([[k,v]]);
}));}
function update(w,B){
 let A=[P(0),P(0)],s=P(0),T=[P(0),P(0)];
 for(const c of w){
   let a=B[c.toLowerCase()];if(c!==c.toLowerCase())a=a.map(neg);
   const D=sub(mul(A[0],a[1]),mul(A[1],a[0]));
   T=T.map((u,i)=>add(u,scale(3,sub(mul(A[i],a[2]),mul(a[i],s))),
                        mul(D,sub(A[i],a[i]))));
   s=add(s,a[2],D);A=A.map((u,i)=>add(u,a[i]));
 }
 return [s,...T];
}
const out=p=>[...p].sort().map(([a,b])=>(b<0?"":"+")+b+(a||"")).join("");

const W=["cabADBCd","ACDBdabc"], old="bADBCBdabc",inv=w=>[...w].reverse().map(c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase()).join("");
function red(w){let s=[];for(const c of w){if(s.at(-1)===inv(c))s.pop();else s.push(c);}return s.join("");}
if(W[0].slice(2,7)!=="bADBC"||old.replace("bADBC","ACD")!==W[1])throw Error("true rewrite");
const Z=[P(0),P(0),P(0)],K=[P(1),P(0),P(0)],L=[P(0),P(1),P(0)];
const x=P("x"),y=P("y"),z=P("z"),w=P("w"),m=P("m"),n=P("n");
const ad={a:K,b:[x,y,m],c:[z,w,n],d:L},ab={a:K,b:L,c:[x,y,m],d:[z,w,n]};
const f=p=>rewrite(rewrite(p,"w",sub(x,y)),"z",sub(y,x));
const evalAll=(M,f)=>W.map(R=>update(R,M).map(f).map(out)),check=(a,b)=>{
 if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify(a));};
check(evalAll(ad,f),[
 ["","+6m-6xy+6y+6yy","+6m+6n-6xx+6xy+6y"],
 ["","+6m+6n+6x+6xy-6yy","+6m+6x+6xx-6xy"]
]);
const m0=mul(y,sub(sub(x,y),P(1))),n0=mul(sub(x,y),sub(x,y));
check(evalAll(ad,p=>rewrite(rewrite(f(p),"m",m0),"n",n0)),
 [["","",""],["","+6x+6xx-6y-6yy","+6x+6xx-6y-6yy"]]);
for(const [k,expected] of [[0,[["","-6m-6nx","-6n"],["","+6m","-6n"]]],
 [-2,[["","+12+6m-6nx+12x","-12+6n"],["","-12+6m-12x","+12-6n"]]]])
 check(evalAll(ab,p=>rewrite(rewrite(rewrite(p,"w",P(0)),"z",P(-1-k)),"y",P(k))),expected);
function subW(w,M){return red([...w].map(c=>c===c.toLowerCase()?M[c]:inv(M[c.toLowerCase()])).join(""));}
const Q=[
 [{a:"p",b:"v",c:"",d:"uP"},"uvUV"],
 [{a:"u",b:"p",c:"v",d:"U"},"uvUV"],
 [{a:"p",b:"Pu",c:"VU",d:"Upv"},"uvUV"]
];
const cs=w=>{w=red(w);while(w.length>1&&w.at(-1)===inv(w[0]))w=w.slice(1,-1);return w;};
const cyc=w=>[cs(w),cs(inv(w))].flatMap(s=>[...s].map((_,i)=>s.slice(i)+s.slice(0,i))).sort()[0]??"";
for(const [M,R] of Q)for(const w of W)if(cyc(subW(w,M))!==cyc(R))throw Error("actual branch quotient");
function pre(w){
 const A=[0,0,0,0],L=Array.from({length:4},()=>[0,0,0,0]);
 for(const s of w){const j="abcd".indexOf(s.toLowerCase()),e=s===s.toLowerCase()?1:-1;
  if(e>0)A[j]++;for(let i=0;i<4;i++)L[j][i]+=e*A[i];if(e<0)A[j]--;
 }return L;
}
check(W.map(pre),[
 [[0,-1,0,0],[1,0,0,1],[0,0,0,1],[0,-1,-1,0]],
 [[0,-1,-1,0],[1,0,0,1],[1,0,0,0],[0,-1,0,0]]
]);
console.log("exact mask-106 cubic phases, branch quotient words and all original signed prefixes verified");
~~~