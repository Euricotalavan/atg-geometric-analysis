# The seven-crossing mask-21 relator pair has five exact maximal rank-two models

Suppose four named elements \(d,e,f,h\) generate a genuine free group of rank two and satisfy the two literal words
\[
             W_1=\texttt{fdhFEHeD}=1,\qquad W_2=\texttt{EHDFhdef}=1 ,
\]
where capital letters are inverses. Then up to the choice of an actual free basis \(p,q\) the entire tuple is one of
\[
\begin{array}{c|cccc}
 &d&e&f&h\\ \hline
 {\rm I}&p&q&1&1\\
 {\rm II}&p&q&q^{-1}p^{-1}&q\\
 {\rm III}&1&p&p^{-1}q^{-1}&q\\
 {\rm IV}&p&p&p^{-1}&q\\
 {\rm V}&p&1&q&p^{-1}.
\end{array}
\]
Conversely each row is a generating solution. The geometric chart that supplies these exact words is the genuine seven-crossing word \(01203415635246\) with mask \(21\); its actual surface compilation is separate.

## 1. Exact degree-one phase restrictions from degree three

Use the [faithful noncommuting exponential expansion and cubic prefix update](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. In wedge notation on actual abelianization, the two degree-two constraints are
\[
 -d_1\wedge f_1+e_1\wedge h_1+f_1\wedge h_1=0,\qquad
 d_1\wedge f_1-d_1\wedge h_1+e_1\wedge f_1-f_1\wedge h_1=0 .
\]
When \(d_1,e_1\) are independent, normalize to \((1,0),(0,1)\) formally and put \(f_1=(x,y), h_1=(z,w)\). The quadratic equations give
\[
                  w=-x-z,\qquad x^2+xz+yz+y+z=0 .
\]
Normalize the degree-two coefficients of \(\log d,\log e\) to zero by a common formal conjugation, and let \(m,n\) be twice those of \(f,h\). The exact two cubic rows \(T/6\), reduced with the last quadratic identity, are
\[
\begin{array}{c|cc}
 &X&Y\\\hline
 W_1&-m+nx-mz+yz+xz+y&ny+mx+mz+n-xy+z\\
 W_2&-n-xz-x+mz+m-nx&-z-x+m-mx-mz-ny-y-yz .
\end{array}
\]
The two column sums give \(n=y+yz-x,\ m=x(y+2)\). The first row then gives
\[
             2yz+2y+z-2x=0,\qquad 2yz+y+z+2xy+x=0 .
\]
Subtracting gives \((2x-1)y=-3x\), so \(x\ne1/2\). Substituting into the first equation gives \(z=-4x(x+1)/(4x+1)\); the zero denominator case \(x=-1/4\) cannot solve it, since then \(2y+1=0\) and \(2x-2y\ne0\). The old quadratic after clearing these nonzero denominators has numerator \(-x(2x-1)(x+1)\). Hence \(x=0\) or \(x=-1\), with \((x,y,z,w)=(0,0,0,0)\) or \((-1,-1,0,1)\). These are phases I and II.

Next suppose \(d_1,e_1\) are dependent and \(e_1\ne0\). The sum of the two wedge equations forces \(h_1\) to be independent of \(e_1\): otherwise it forces \(f_1\) on the same line. Normalize \(e_1=(1,0),h_1=(0,1)\), and set \(d_1=(k,0)\). The two quadratic equations force \(f_1=(k^2-k-1,k-1)\). Normalize degree two in \(e,h\), naming the twice coefficients of \(d,f\) by \(m,n\). The scaled cubic rows become
\[
\begin{array}{c|cc}
 W_1 &(k^2-k-1)m-kn+k(k-1)^2&(k-1)m+(k-1)^2-n\\
 W_2 &(1+k-k^2)m+(1+k)n+k^2-1&(2-k)m+n+k-1 .
\end{array}
\]
The two column sums give \(n=-(k-1)(k^2+1)\) and \(m=-k(k-1)\). The upper right entry also gives \(n=-(k-1)^3\). Thus \(k(k-1)=0\), giving the phases III and IV of the opening table in the actual basis choices \(p=e,q=h\).

Finally if \(e_1=0\), summing the two wedge equations gives \(d_1\wedge h_1=0\). Rank two and the first equation force \(d_1,f_1\) independent and \(h_1=-d_1\). Indeed if \(d_1=0\) or \(f_1\) belonged to its line, the first equation and the span would give rank at most one. This is phase V, with actual basis choices \(p=d,q=f\). The cases above exhaust all rank-two spans. The exact cubic derivations are replayed symbolically in §3.

## 2. The baselines force the actual words

For the two initial phases use the actual words \(p=d,q=e\). In the five phases, respectively, the two nonbaseline variables are \((f,h),(f,h),(d,f),(d,f),(e,h)\); their baseline words are given by the opening table. In each case the actual chosen \(p,q\) have independent linear forms. Each baseline literally solves both relators on those two words.

Write the two nonbaseline variables \(r=r_0u,\ s=s_0v\), using their indicated literal baseline words. If \(u\) or \(v\) is nontrivial, let \(U,V\) be their first common potentially nonzero terms in degree \(k\ge2\). Both are primitive. The true next-degree equations in the two original relators are \([L_j,U]+[M_j,V]=0\), where coefficients in the \(p_1,q_1\) basis are:
\[
\begin{array}{c|cc|cc}
 &L_1&M_1&L_2&M_2\\\hline
 {\rm I}&(-1,0)&(0,1)&(1,1)&(-1,0)\\
 {\rm II}&(-1,-1)&(-1,0)&(1,2)&(0,1)\\
 {\rm III}&(-1,-1)&(0,-1)&(1,2)&(1,1)\\
 {\rm IV}&(-1,0)&(-1,-1)&(1,1)&(2,1)\\
 {\rm V}&(1,0)&(0,1)&(0,-1)&(-1,-1).
\end{array}
\]
The signs are read from the actual base prefixes: a positive occurrence appends the baseline and then the auxiliary, while a negative occurrence inserts the inverse auxiliary before the inverse baseline. The total contribution is the sum of the corresponding signed prefix vectors. Individual next-degree terms cancel by balance; two degree-\(k\) terms produce degree at least \(k+2\). The finite replay checks all these exact arrays and the baseline word identities.

Add \(t\) times the second equation to the first. The determinant of the two coefficient forms is \(t^2+t-1\) in phases I, II and its negative in III, IV and V. At the two distinct roots the first form is nonzero, and the ratio of the second form to the first in the five rows is respectively \(-t/(t-1), -1/(t-1), t/(t-1), (2t-1)/(t-1), -t\). Each gives two distinct ratios. A primitive homogeneous term of degree at least two commuting with a nonzero linear form vanishes, by the centralizer argument in the cited pentagon proof (also valid over the quadratic scalar extension). Hence \(U+\rho V=0\) for two different \(\rho\), a contradiction. Thus the baseline equalities hold as actual words. Since the four actual words generate, the two remaining actual \(p,q\) generate and constitute a basis by Hopficity. Conversely each displayed model plainly generates and satisfies both relators.

## 3. Exact symbolic replay

The following checks the indicated cubic polynomials and the entire higher prefix table with integer arithmetic.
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
const W=["fdhFEHeD","EHDFhdef"];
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
const G={d:[P(1),P(0),P(0)],e:[P(0),P(1),P(0)],
 f:[P("x"),P("y"),P("m")],h:[P("z"),neg(add(P("x"),P("z"))),P("n")]};
const r1=a=>rewrite(a,"xx",neg(add(P("xz"),P("yz"),P("y"),P("z"))));
const ex1=[
 [add(neg(P("m")),P("nx"),neg(P("mz")),P("yz"),P("xz"),P("y")),
  add(P("ny"),P("mx"),P("mz"),P("n"),neg(P("xy")),P("z"))],
 [add(neg(P("n")),neg(P("xz")),neg(P("x")),P("mz"),P("m"),neg(P("nx"))),
  add(neg(P("z")),neg(P("x")),P("m"),neg(P("mx")),neg(P("mz")),neg(P("ny")),neg(P("y")),neg(P("yz")))]
];
const H={e:[P(1),P(0),P(0)],h:[P(0),P(1),P(0)],d:[P("k"),P(0),P("m")],
 f:[add(P("kk"),neg(P("k")),P(-1)),add(P("k"),P(-1)),P("n")]};
const ex2=[
 [add(P("kkm"),neg(P("km")),neg(P("m")),neg(P("kn")),P("kkk"),scale(-2,P("kk")),P("k")),
  add(P("km"),neg(P("m")),P("kk"),scale(-2,P("k")),neg(P("n")),P(1))],
 [add(P(-1),P("m"),P("kk"),P("n"),P("kn"),neg(P("kkm")),P("km")),
  add(P(-1),scale(2,P("m")),P("k"),P("n"),neg(P("km")))]
];
for(const [B,fn,expect] of [[G,r1,ex1],[H,x=>x,ex2]])for(const [i,w] of W.entries()){
 const [s,...T]=update(w,B).map(fn);
 if(s.size||T.some((v,j)=>sub(v,scale(6,expect[i][j])).size))throw Error("cubic");
}
const models=[{d:"p",e:"q",f:"",h:""},{d:"p",e:"q",f:"QP",h:"q"},
 {d:"",e:"p",f:"PQ",h:"q"},{d:"p",e:"p",f:"P",h:"q"},{d:"p",e:"",f:"q",h:"P"}];
const vars=[["f","h"],["f","h"],["d","f"],["d","f"],["e","h"]];
const expected=[
 [[[-1,0],[0,1]],[[1,1],[-1,0]]],
 [[[-1,-1],[-1,0]],[[1,2],[0,1]]],
 [[[-1,-1],[0,-1]],[[1,2],[1,1]]],
 [[[-1,0],[-1,-1]],[[1,1],[2,1]]],
 [[[1,0],[0,1]],[[0,-1],[-1,-1]]]
];
const sw=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const inv=w=>[...w].reverse().map(sw).join("");
function red(w){let s=[];for(const c of w){if(s.at(-1)===sw(c))s.pop();else s.push(c);}return s.join("");}
const ab=w=>[...w].reduce(([x,y],c)=>[x+(c==="p"?1:c==="P"?-1:0),y+(c==="q"?1:c==="Q"?-1:0)],[0,0]);
for(const [i,M] of models.entries())for(const [j,w] of W.entries()){
 let a=[0,0], out=[[0,0],[0,0]], ref="";
 for(const c of w){
   let r=c.toLowerCase(),k=c===r?1:-1,A=ab(M[r]);
   ref+=k===1?M[r]:inv(M[r]);
   if(k===1)a=a.map((v,h)=>v+A[h]);
   const l=vars[i].indexOf(r);if(l>=0)out[l]=out[l].map((v,h)=>v+k*a[h]);
   if(k<0)a=a.map((v,h)=>v-A[h]);
 }
 if(red(ref)||JSON.stringify(out)!==JSON.stringify(expected[i][j]))throw Error("model");
}
console.log("exact two cubic charts and all five higher prefix charts verified");
~~~