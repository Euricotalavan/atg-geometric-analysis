# The first seven-crossing relator pair has exactly five maximal rank-two models

Suppose the four named elements \(b,e,f,g\) generate an actual free group of rank two and satisfy the two precise words
\[
 R_1=f g f^{-1}e^{-1}b e b^{-1}g^{-1}=1,\qquad
 R_2=b^{-1}g^{-1}b e^{-1}f^{-1}e f g=1 .
\]
Up to the choice of actual target free basis \(P,Q\), every such tuple is one of the following:
\[
\begin{array}{c|cccc}
 &b&e&f&g\\ \hline
 {\rm I}&P&Q&Q^{-1}&P^{-1}\\
 {\rm II}&P&Q&Q^{-1}P Q^{-1}&Q P^{-1}\\
 {\rm III}&Q&Q&P^{-1}&P\\
 {\rm IV}&P&1&Q&1\\
 {\rm V}&1&P&1&Q .
\end{array}
\]
These are genuine word identities, not just abelianization phases. The marked geometry of the seven-crossing graph is treated separately.

## 1. The independent \(b,e\) chart, through degree three

Use the faithful completed noncommuting exponential series of the [pentagon algebra proof](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. In particular the first nonzero homogeneous correction to 1 for a group-like series is primitive, and a primitive homogeneous term of degree \(k\ge2\) commuting with a nonzero linear form vanishes. The latter follows by changing the form to one free variable, whose degree-\(k\) homogeneous centralizer is spanned by its \(k\)-th power; that power is not primitive in characteristic zero. Both assertions apply after a characteristic-zero scalar extension.

Assume first that the degree-one forms of \(b,e\) are independent. Normalize them to \((1,0),(0,1)\) by a rational linear change of variables. Let \(f_1=(x,y)\) and \(g_1=(z,w)\). A common formal conjugation makes the degree-two coefficients of \(b,e\) zero. Write \(m,n\) for twice the respective coefficient of the degree-two commutator in \(\log f,\log g\). The two degree-two relator rows divided by two are \(1+xw-yz\) and \(w-x\). Thus
\[
                          w=x,\qquad yz=x^2+1.
\]
The scaled cubic rows, with the notation \(T/6\) from the pentagon update, are exactly
\[
\begin{array}{c|cc}
 &\text{first coordinate}&\text{second coordinate}\\ \hline
 R_1 & nx-mz-x+z+1 & ny-mx-y+x-1\\
 R_2 & n-x+x^2+xz & x+m+xy+x^2.
\end{array}
\]
For completeness, this is obtained by storing degree-one prefix \(A\), scaled degree-two coefficient \(s\), and scaled degree-three vector \(T\), and appending a signed letter \((a,d)\) by
\[
 A\gets A+a,\quad s\gets s+d+\det(A,a),\quad
 T\gets T+3(Ad-as)+\det(A,a)(A-a).
\]
Each right side uses the old prefix; the individual degree-three terms cancel by exponent balance. The code in §3 reproduces the exact reduced polynomial table.

Vanishing of the last row gives \(m=-x(1+y+x)\), \(n=x(1-x-z)\). The first row becomes
\[
 (x+1)z=-x^2-1,\qquad (x-1)y=1-x^2.
\]
In particular \(x\ne-1\). If \(x\ne1\) the second equation gives \(y=-x-1\); if \(x=1\), the first equation gives \(z=-1\) and then \(yz=2\) gives \(y=-2\). Thus in all cases \(y=-x-1\), \(m=0\), and
\[
                      t:=x+z=\frac{x-1}{x+1}.
\]

## 2. An exact fourth-degree obstruction, and the genuine word phases

In the completed group-like series let
\[
 T=b,\quad V=b e^{-1},\quad U=e f,\quad
 U=u V^x,\quad V^x g=T^t v .
\]
Here rational powers of the group-like series are defined as the exponential of the corresponding rational multiple of the formal logarithm. Put \(X=(\log V)_1,\ Y=(\log T)_1\); these are independent linear forms, and \((\log e)_1=Y-X\). Both \(u,v\) have degree-one term zero. Moreover \(u=1+O(3)\): in the former \(b,e\) linear basis the degree-two coefficient of \(\log(e f)\) is \(m/2-x/2=-x/2\), the same as that of \(x\log V\). The leading parts of these two logarithms agree in degree one as well.

The two actual relators, before any series comparison, are equivalently
\[
            U g U^{-1} V e V^{-1}=e g,\qquad
            U^{-1}e U g=V^{-1}g V e .
\]
In the new variables the second equation is
\[
                  (T^t v)T(T^t v)^{-1}=V u^{-1}e u .
\]
Since \(u=1+O(3)\), comparison in degree three shows that a degree-two term of \(v-1\) commutes with \(Y\); it is primitive and hence zero. Thus \(v=1+O(3)\). The first equation is exactly
\[
           u T^t v V^{-x}u^{-1}T V^{-1}=V^{-1}T V^{-x}T^t v .
\]
Write \(C,D\) for the degree-three terms of \(u-1,v-1\), allowing zero. Primitive degree-three terms are combinations of \([X,[X,Y]]\) and \([Y,[X,Y]]\): this also follows by comparing the coefficients of the primitive coproduct directly for the two mixed multidegrees. The fourth-degree comparison in the second equation, and that in the first equation, are respectively
\[
\begin{split}
 [Y,D]+[Y-X,C]&=0,\\
 W_4+[xX-tY,C]+[(1+x)X-Y,D]&=0 .
\end{split}
\]
Here \(W_4\) is the fourth-degree difference of the baseline product \(T^t V^{-x}T V^{-1}\) and the reverse product \(V^{-1}T V^{-x}T^t\). To check the correction terms, insertion of \(u,u^{-1}\) compares their position before \(T^t V^{-x}\) with their position after it; the commutator is \([xX-tY,C]\). Insertion of \(v\) compares left prefixes with linear parts \(tY\) and \((1+t)Y-(1+x)X\), giving the other commutator. The individual degree-four corrections in \(u,v\) cancel. In the second equation conjugation contributes \([D,Y]\) on the left and \([Y-X,C]\) on the right, with the signs shown.

The two examined monomials of \(W_4\) are those of the products of \(\exp(tY),\exp(-xX),\exp(Y),\exp(-X)\) in opposite orders. Indeed \(X,Y\) can for this calculation be replaced by the full formal logarithms of \(V,T\): the difference has zero components through degree three under \(t=(x-1)/(x+1)\), so its fourth-degree component depends only on their linear terms. More explicitly the first-degree difference cancels, the degree-two difference is a multiple of \(1-x+t(1+x)=0\), and reversing exponential factors changes the sign of even homogeneous logarithm degrees while keeping odd degrees. Under that degree-two equality the products also agree through degree three. The two fourth-degree coefficients are
\[
 [XXXY]W_4=\frac{-x^3+1+t(1+x)^3}{6}=\frac{x(x-1)}6,\qquad
 [XYXY]W_4=-xt .
\]
These are direct noncommutative expansions, also replayed in §3.

Set \(C=C_1[X,[X,Y]]+C_2[Y,[X,Y]]\) and similarly \(D=D_1[X,[X,Y]]+D_2[Y,[X,Y]]\). In the first displayed comparison the three independent degree-four multidegrees give \(C_1=0,\ D_1=C_2,\ D_2=-C_2\). Thus the correction in the other comparison is \(C_2((1+x)P_4-2Q_4+(1-t)S_4)\) with
\[
 P_4=[X,[X,[X,Y]]],\quad Q_4=[Y,[X,[X,Y]]]=[X,[Y,[X,Y]]],\quad
 S_4=[Y,[Y,[X,Y]]].
\]
The monomial \(XXXY\) has coefficient 1 in \(P_4\) and zero in the others. The monomial \(XYXY\) has coefficient 2 in \(Q_4\) and zero in the others. It follows that \(C_2=-xt/6\) and also \(-xt-4C_2=0\), hence \(xt=0\). Therefore \(x=0,t=-1\) or \(x=1,t=0\).

At either of those two values the baseline products now agree **as words**, not merely through degree four. If either \(u\) or \(v\) is nontrivial, take their first common possibly nonzero homogeneous degree \(k\ge3\) and again call the two primitive terms \(C,D\). The exact comparisons in degree \(k+1\) give the same two equations with \(W_4\) omitted. Add \(\lambda\) times \([Y,D]+[Y-X,C]=0\) to the other. The coefficient forms of \(C,D\) are \((x-\lambda)X+(\lambda-t)Y\) and \((1+x)X+(\lambda-1)Y\). At either of the two phases their determinant is \(-1-\lambda^2\). For \(\lambda=\pm i\) the first form is nonzero, and the ratio of the two proportional forms is \(-1/\lambda\) for \(x=0\) and \(2/(1-\lambda)\) for \(x=1\). The two ratios in each phase are distinct. The primitive centralizer argument therefore forces \(C+\rho D=0\) at both ratios, contradiction. Thus \(u=v=1\) exactly. Because the allowed powers are integral at the two remaining phases, faithfulness gives respectively
\[
     (f,g)=(e^{-1},b^{-1}),\qquad
     (f,g)=(e^{-1} b e^{-1},e b^{-1})
\]
as actual words. This leaves the full group generated by \(b,e\), so those two are a genuine free basis by Hopficity. These are types I and II.

## 3. Other rank-two marks and exact polynomial replay

The substitution \((b,e,f,g)\mapsto(f^{-1},e,b^{-1},g^{-1})\) is an involution and literally exchanges \(R_1,R_2\). If \(b_1,e_1\) are dependent, the two quadratic equations in basis-free wedge notation are
\(b_1\wedge e_1+f_1\wedge g_1=0\) and
\(b_1\wedge g_1+e_1\wedge f_1=0\).
Thus \(f_1,g_1\) are dependent too. Since all four span dimension two, the two pairs lie on two distinct nonzero lines. If both \(e_1\) and \(f_1\) are nonzero, the signed involution gives independent new \(b,e\). Undoing it on type I gives III; on type II it is again type II after a change of basis (the two leading vectors are still independent).

If \(e_1=0\), then \(b_1\ne0\) and the second wedge equation forces \(g_1=0\). If \(f_1=0\), it similarly forces \(b_1=0\). To see that either resulting pair of leading-zero variables is genuinely trivial, first let \(C,D\) be the common first possibly nonzero primitive terms of \(e-1,g-1\) in the first case. With \(B=b_1,F=f_1\) independent, comparison of the two original relators in the next degree gives
\([B,C]+[F,D]=0,\ -[F,C]+[B,D]=0\).
For leading-zero \(b,f\) use \(C,D\) for their terms and use \(B=e_1,F=g_1\); the same two equations follow, up to whole-equation signs. At \(\lambda=\pm i\) the combination has proportional forms \(B-\lambda F\) and \(F+\lambda B\), ratio \(\lambda\), so primitivity forces \(C+\lambda D=0\) at two distinct scalars. Thus both variables are actually trivial. The other two generate the real rank-two group, giving types IV and V. Conversely each of the five displayed tuples satisfies both literal words and generates.

The following integer polynomial replay checks the small cubic table and both fourth-degree raw coefficients. A monomial string is sorted, and an empty string is the constant monomial. The two fourth-degree outputs are scaled by 6; the displayed \(XYXY\) coefficient is a noncommuting monomial coefficient, not a Lie coordinate.
~~~js
const P=x=>typeof x==="string"?new Map([[x,1]]):new Map(x?[["",x]]:[]);
const add=(...ps)=>{let r=new Map();for(const p of ps)for(const [k,v] of p){
  let q=(r.get(k)||0)+v;if(q)r.set(k,q);else r.delete(k);
}return r;};
const neg=p=>new Map([...p].map(([k,v])=>[k,-v]));
const mul=(p,q)=>add(...[...p].flatMap(([i,u])=>[...q].map(([j,v])=>
  new Map([[[...i+j].sort().join(""),u*v]]))));
const sub=(p,q)=>add(p,neg(q));
const times=(k,p)=>mul(P(k),p);
const equal=(a,b)=>sub(a,b).size===0;
const B={b:[P(1),P(0),P(0)],e:[P(0),P(1),P(0)],
         f:[P("x"),P("y"),P("m")],g:[P("z"),P("x"),P("n")]};
function reduce(p){let r=P(0);for(const [k,v] of p){
  if(k.includes("y")&&k.includes("z")){
    let j=k.replace("y","").replace("z","");
    r=add(r,reduce(mul(new Map([[j,v]]),add(P(1),P("xx")))));
  }else r=add(r,new Map([[k,v]]));
}return r;}
function update(w){let a=[P(0),P(0)],s=P(0),t=[P(0),P(0)];
  for(const c of w){let g=B[c.toLowerCase()], u=c===c.toLowerCase()?g:g.map(neg);
    const D=sub(mul(a[0],u[1]),mul(a[1],u[0]));
    t=t.map((z,i)=>add(z,times(3,sub(mul(a[i],u[2]),mul(u[i],s))),
                           mul(D,sub(a[i],u[i]))));
    s=add(s,u[2],D);a=a.map((z,i)=>add(z,u[i]));
  }return [reduce(s),t.map(reduce)];
}
const ex=[
 [add(P("nx"),neg(P("mz")),neg(P("x")),P("z"),P(1)),
  add(P("ny"),neg(P("mx")),neg(P("y")),P("x"),P(-1))],
 [add(P("n"),neg(P("x")),P("xx"),P("xz")),add(P("x"),P("m"),P("xy"),P("xx"))]
];
for(const [i,w] of ["fgFEbeBG","BGbEFefg"].entries()){
  const [s,t]=update(w);
  if(s.size||t.some((a,j)=>!equal(a,times(6,ex[i][j]))))throw Error("cubic");
}
const words=["","X","Y"];
for(let k=2;k<=4;k++)for(const w of words.filter(a=>a.length===k-1))
  words.push(w+"X",w+"Y");
const index=new Map(words.map((w,i)=>[w,i]));
const prod=(a,b)=>{let o=words.map(()=>P(0));
  for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){
    const k=index.get(words[i]+words[j]);
    if(k!==undefined)o[k]=add(o[k],mul(a[i],b[j]));
  }return o;
};
const exp=(sym,arg)=>{let p=P(1),a=words.map(()=>P(0));
  for(let k=0;k<=4;k++){a[index.get(sym.repeat(k))]=times([24,24,12,4,1][k],p);p=mul(p,arg);}
  return a;
};
const Z=[exp("Y",P("t")),exp("X",neg(P("x"))),exp("Y",P(1)),exp("X",P(-1))];
const L=Z.reduce(prod), J=Z.slice().reverse().reduce(prod);
const coeff=w=>times(6,sub(L[index.get(w)],J[index.get(w)]));
const S=24**4;
if(!equal(coeff("XXXY"),times(S,add(neg(P("xxx")),P(1),P("txxx"),times(3,P("txx")),times(3,P("tx")),P("t"))))
   ||!equal(coeff("XYXY"),times(-6*S,P("tx"))))throw Error("fourth degree");
console.log("exact cubic and fourth-degree coefficients verified");
~~~