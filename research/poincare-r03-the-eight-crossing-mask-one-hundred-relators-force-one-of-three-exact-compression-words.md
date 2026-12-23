# The eight-crossing mask-100 relators force one of three exact compression words

Let \(a,b,c,d\) be four actual words generating a free group of rank two, and suppose they satisfy both marked relators
\[
              W_1=\mathsf{daDbcABC}=1,\qquad W_2=\mathsf{ABCabDcd}=1 ,
\]
where capitals denote inverses. Then at least one of
\[
                       d,\qquad d^{-1}c b a b,\qquad c a^{-1}
\]
is the identity as an actual word. Conversely in a quotient satisfying the first relator, killing any one of those three words implies the second relator. This is the actual word system of the eight-crossing chart \(0120345265137647\), mask \(100\). The genuine simple circles and three whole compressionbody families are treated separately, rather than inferred from formal words.

## 1. Independent original \(a,c\) and two exact formal baselines

Use the [faithful noncommuting exponential expansion](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. A leading nonzero homogeneous term of a group-like correction is primitive. Also a primitive homogeneous term of degree at least two commuting with a nonzero linear form must vanish: the homogeneous centralizer is spanned by a power of that form, which is not primitive in characteristic zero. Both hold over rational or algebraic characteristic-zero coefficient fields. When the specified two degree-one forms are independent, one may use their **full** logarithms as formal coordinates: the substitution of primitive series with invertible linear part is a complete filtered automorphism.

Suppose \(a_1,c_1\) are independent, and set \(X=\log a,Y=\log c\). Use the linear basis \(X_1,Y_1\), put \(b_1=(x,y)\), and write \(m,n\) for twice the degree-two coefficients in the logarithms of \(b,d\). The two degree-two equations in wedge notation, valid without the independence assumption, are
\[
 -a_1\wedge d_1+a_1\wedge b_1+a_1\wedge c_1+b_1\wedge c_1=0,\quad
 a_1\wedge b_1+a_1\wedge c_1+b_1\wedge c_1+c_1\wedge d_1=0 .
\]
Thus \(d_1=(H,H)\), where \(H=1+x+y\). Two entries of the exact cubic table \(T/6\) are \(-m-xH\) in the \(Y\) coordinate of \(W_1\), and \(m+yH\) in the \(X\) coordinate of \(W_2\). Hence either \(H=0\) or \(x=y\). Section 3 checks the full cubic rows by the signed prefix rule.

If \(H=0\), use the exact formal baseline
\[
                  d_0=1,\qquad b_0=a^{-1}(c a^{-1})^y.
\]
The rational power means the exponential of the multiple of the full primitive logarithm. Here \((b_0)_1=(-1-y,y)\) and \((d_0)_1=0\), giving the actual prescribed degree-one terms. The two exact original relators can be written
\[
             d a d^{-1} b c=a b d^{-1} c d=c b a .
\]
For \(d_0=1\), both equations are just \([a b,c a^{-1}]=1\), and the given baseline satisfies them exactly in the complete series group.

If \(H\ne0\), set \(k=x/H\); because \(x=y\) and \(H=1+2x\), \(1-2k=1/H\ne0\). There is an exact primitive formal solution \(Z\) of
\[
                 Z=\log\!\left(c\,\exp(kZ)\,a\,\exp(kZ)\right).
\]
Indeed the degree-\(j\) component on the right is \(2kZ_j\) plus a known expression in lower degrees and the already given \(X,Y\), by Baker–Campbell–Hausdorff. Recursively solve over the rationals by dividing by \(1-2k\); the solutions are primitive because the right side is a group-like logarithm at each recursion. This converges in the degree filtration and gives a genuine group-like baseline \(d_0=\exp Z,\ b_0=\exp(kZ)\). Its degree-one terms are \(H(X_1+Y_1)\) and \(x(X_1+Y_1)\), and it obeys \(d_0=c b_0 a b_0\), \([b_0,d_0]=1\). For any words with \(d=c b a b\), put \(U=c b,V=a b\), so \(d=UV\), \(c=U b^{-1}\), \(a=V b^{-1}\). Then \(a b d^{-1} c d=b^{-1}d\) and \(c b a=d b^{-1}\), so the second original comparison is exactly \([b,d]=1\); the first is equivalent to the same commutation by substitution. Thus this second baseline also satisfies the two exact original relators.

In either phase write \(b=b_0u,d=d_0v\). If either correction is nontrivial, let \(P,Q\) be their common first possibly nonzero primitive terms in degree \(j\ge2\). The two actual relators in degree \(j+1\) give
\[
                  [X_1-Y_1,P]-[X_1,Q]=0,\qquad
                  [X_1-Y_1,P]+[Y_1,Q]=0.
\]
For each positive \(b\) or \(d\), insert its correction after the actual baseline; for the negative letter insert the inverse correction before the inverse baseline. The signed degree-one prefix sums are exactly \((X_1-Y_1,-X_1)\) and \((X_1-Y_1,Y_1)\) at the stated abelian marks; §3 checks them with symbolic \(x,y\). Individual terms of the next degree cancel by signed exponent balance, and the product of two leading corrections has degree at least \(j+2\). Subtracting the equations gives \([X_1+Y_1,Q]=0\), so \(Q=0\) and then \(P=0\) by primitivity. This contradicts the choice of \(j\). Thus the actual words equal their respective formal baselines, and faithfulness of the expansion gives the **actual** identity \(d=1\) or \(d=c b a b\), respectively. No rational power is being asserted to exist in the target free group.

## 2. Dependent original \(a,c\)

If \(a_1,c_1\) are dependent and \(a_1+c_1\ne0\), the difference of the wedge equations forces \(d_1\) on their line. Since the four original words span dimension two, \(b_1\) is independent of that line. The first wedge equation then gives \(a_1=c_1\ne0\). Use \(X=\log a,Y=\log b\), and write \(c_1=(1,0),d_1=(k,0)\). The exact formal baseline \(c_0=a,d_0=a^k\) works in both words and has those linear forms. For the two correction leading terms \(P,Q\) of \(c,d\) the actual next-degree equations are
\([X_1+Y_1,P]-[X_1,Q]=0\) and
\([(1-k)X_1+Y_1,P]+[X_1,Q]=0\).
Their sum yields \([(2-k)X_1+2Y_1,P]=0\), a nonzero linear centralizer, then \(Q=0\) as well. Thus \(c=a\) in the true group.

If \(c_1=-a_1\ne0\), the wedge equations give \(d_1-2b_1\) on the line of \(a_1\); \(a_1,b_1\) are then independent. Use \(X=\log a,Y=\log b,\ c_1=(-1,0),d_1=(k,2)\), with \(m,n\) twice the degree-two coefficients of \(c,d\). The two exact cubic rows are
\[
 (-n-2k-2+m,-2+m),\qquad (-2+m-n+2k-km,\ 2-m).
\]
They give \(m=2,\ n=-2k\), then \(n=0,k=0\). Use the actual word baseline \(c_0=b a^{-1}b^{-1},d_0=b^2\), which solves the literal relators and has these linear forms. The two leading correction comparisons are now
\([X_1+Y_1,P]-[X_1,Q]=0\) and
\([X_1-Y_1,P]-[X_1,Q]=0\).
Subtract to force \(P=0\), then \(Q=0\). Thus the true words are their baseline values; in particular \(d=c b a b\).

Finally if \(a_1=c_1=0\), the actual \(b_1,d_1\) are independent. Use \(X=\log b,Y=\log d\) and baseline \(a_0=c_0=1\). The two leading correction comparisons for \(a,c\) are
\[
            [-X_1+Y_1,P]+[X_1,Q]=0,\qquad
            [-X_1,P]+[X_1-Y_1,Q]=0 .
\]
Adding and subtracting these equations gives nonzero first forms, proportional to the respective second forms with distinct ratios \(-1,+1\). Applying the primitive centralizer at the two choices gives \(P=Q=0\). Thus \(a=c=1\), and in particular \(c a^{-1}=1\). This exhausts all actual degree-one possibilities.

For the converse, at \(d=1\) the two actual comparisons coincide as \([a b,c a^{-1}]=1\). At \(d=c b a b\) both are the same \([d,b]=1\) as proved above. At \(c=a\) both are \([d,a]=1\). This proves precisely the three-branch word statement. The branches are allowed to overlap: in an onto free target simultaneous \(d=1=d^{-1}c b a b\) gives \(c=(b a b)^{-1}\), and simultaneous \(d=1=c a^{-1}\) gives \(c=a\), with \(a,b\) generating in both cases. The second and third branches cannot overlap in an onto rank-two target, since their conjunction makes \(d=(a b)^2\) central among generators \(a,b\), so \(d=1\) and then \(b=a^{-1}\), contrary to rank two. No conclusion about an actual opposite pair is used in this proof.

## 3. Exact prefix and cubic verification

This integer polynomial replay verifies all degree-three statements and all higher coefficient forms. It uses the actual two literal words and not special free-group input samples.
~~~js
const P=x=>typeof x==="string"?new Map([[x,1]]):new Map(x?[["",x]]:[]);
function add(...rows){const R=new Map();for(const row of rows)for(const [k,v] of row){
 let a=(R.get(k)||0)+v;if(a)R.set(k,a);else R.delete(k);
}return R;}
const scale=(n,p)=>new Map([...p].flatMap(([k,v])=>n*v?[[k,n*v]]:[]));
const neg=p=>scale(-1,p);
const mul=(p,q)=>add(...[...p].flatMap(([a,b])=>[...q].map(([c,d])=>
 new Map([[[...a+c].sort().join(""),b*d]]))));
const sub=(a,b)=>add(a,neg(b));
function rewrite(p,monomial,replacement){return add(...[...p].map(([k,v])=>{
 let rest=k;for(const a of monomial)rest=rest.replace(a,"");
 return k.length-rest.length===monomial.length?
 rewrite(mul(new Map([[rest,v]]),replacement),monomial,replacement):new Map([[k,v]]);
}));}
const W=["daDbcABC","ABCabDcd"];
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
const X=P("x"),Y=P("y"),M=P("m"),N=P("n"),J=add(P(1),X,Y);
const base=(a,b,c,d)=>({a,b,c,d});
const ea=[P(1),P(0),P(0)],eb=[P(0),P(1),P(0)],zero=P(0);
const G=[
 base(ea,[X,Y,M],eb,[J,J,N]),
 base(ea,eb,[P(1),zero,M],[P("k"),zero,N]),
 base(ea,eb,[P(-1),zero,M],[P("k"),P(2),N]),
 base([zero,zero,M],ea,[zero,zero,N],eb)
];
const cubic=[
 [[add(neg(N),neg(X),scale(-2,Y),neg(P("xy")),neg(P("yy")),P(-1),M),
   add(neg(X),neg(P("xx")),neg(P("xy")),neg(M))],
  [add(M,Y,P("xy"),P("yy")),
   add(neg(M),P("xy"),Y,N,P(1),scale(2,X),P("xx"))]],
 [[sub(M,N),M],[add(M,N,neg(P("km"))),M]],
 [[add(neg(N),scale(-2,P("k")),P(-2),M),add(P(-2),M)],
  [add(P(-2),M,neg(N),scale(2,P("k")),neg(P("km"))),add(P(2),neg(M))]],
 [[sub(N,M),M],[sub(N,M),neg(N)]]
];
for(const [i,z] of G.entries())for(const [j,w] of W.entries()){
  const [s,...T]=update(w,z);
  if(s.size||T.some((p,k)=>sub(p,scale(6,cubic[i][j][k])).size))throw Error("cubic row");
}
const marks=[
 {a:ea,b:[X,Y,zero],c:eb,d:[J,J,zero]},
 {a:ea,b:eb,c:ea,d:[P("k"),zero,zero]},
 {a:ea,b:eb,c:[P(-1),zero,zero],d:[zero,P(2),zero]},
 {a:[zero,zero,zero],b:ea,c:[zero,zero,zero],d:eb}
];
const aux=[["b","d"],["c","d"],["c","d"],["a","c"]];
function prefix(w,G,names){
 let a=[P(0),P(0)],F=[[P(0),P(0)],[P(0),P(0)]];
 for(const c of w){const l=c.toLowerCase(),e=c===l?1:-1,v=G[l].slice(0,2).map(x=>scale(e,x));
   if(e===1)a=a.map((x,i)=>add(x,v[i]));
   const t=names.indexOf(l);if(t>=0)F[t]=F[t].map((x,i)=>add(x,scale(e,a[i])));
   if(e===-1)a=a.map((x,i)=>add(x,v[i]));
 }return F;
}
const form=[
 [[[1,-1],[-1,0]],[[1,-1],[0,1]]],
 [[[1,1],[-1,0]],[[1,1],[1,0]]],
 [[[1,1],[-1,0]],[[1,-1],[-1,0]]],
 [[[-1,1],[1,0]],[[-1,0],[1,-1]]]
];
for(const [i,z] of marks.entries())for(const [j,w] of W.entries()){
 const F=prefix(w,z,aux[i]);
 for(let h=0;h<2;h++)for(let k=0;k<2;k++){
   const p=i===1&&j===1&&h===0&&k===0?sub(P(1),P("k")):P(form[i][j][h][k]);
   if(sub(F[h][k],p).size)throw Error("higher prefix");
 }
}
console.log("exact mask-100 cubic and all higher correction forms verified");
~~~