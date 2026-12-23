# The middle seven-crossing relator pair has exactly five maximal rank-two models

Suppose four named elements \(d,e,f,g\) generate a genuine free group of rank two and satisfy the two words
\[
                  f d e d^{-1} g f^{-1} e^{-1}g^{-1}=1,\qquad
                  e^{-1}g^{-1}d^{-1} f^{-1} d e f g=1 .
\]
Then, up to the choice of an actual free basis \(p,q\) in the target, the entire tuple \((d,e,f,g)\) is one of
\[
\begin{array}{c|cccc}
 &d&e&f&g\\ \hline
 {\rm I}&p&q&p^{-1}&p q^{-1}\\
 {\rm II}&p&q&q^{-1}p^{-1}&1\\
 {\rm III}&p^{-2}&q&p&p^{-1}\\
 {\rm IV}&p^{-1}&p&q&p^{-1}\\
 {\rm V}&p&1&1&q .
\end{array}
\]
Conversely every row is a generating solution of both words. This is free-target algebra only. The separately marked geometric input is the seven-double chart with time word \(01203413564265\) and mask \(4\), not the whole seven-crossing roster.

## 1. Exact degree-two and degree-three constraints on the original four labels

Use the faithful group-like exponential expansion of the [pentagon algebra proof](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. Its two properties used after the cubic computation are: the first homogeneous term of a nontrivial group-like correction to 1 is primitive, and a primitive homogeneous term of degree at least two commuting with a nonzero linear form is zero. Both apply after a characteristic-zero scalar extension. Capital letters in the computations mean inverses, so the balanced words are
\[
                              W_1=\texttt{fdeDgFEG},\qquad W_2=\texttt{EGDFdefg}.
\]
Write \(d_1,e_1,f_1,g_1\) for their abelianization vectors over the rationals. The exact two degree-two equations are, in wedge notation,
\[
                d_1\wedge e_1-e_1\wedge f_1+e_1\wedge g_1+f_1\wedge g_1=0,
                \qquad d_1\wedge f_1+e_1\wedge f_1+e_1\wedge g_1=0 .
\]

First suppose \(d_1,e_1\) are independent. Formally change the linear basis to make them \((1,0),(0,1)\), and set \(f_1=(x,y), g_1=(z,w)\). A simultaneous formal conjugation sets the degree-two coefficients of \(d,e\) to zero. Let \(m,n\) be twice the remaining two degree-two commutator coefficients of \(f,g\). The quadratic equations give
\[
                     z=y-x,\qquad xw=y(z+1)-2x-1.
\]
After those substitutions the two scaled cubic rows \(T/6\) are:
\[
\begin{array}{c|cc}
 &X&Y\\ \hline
 W_1 &2x+1+nx-my+mx-y&-m+y+ny+n-mw-w\\
 W_2 &m-y^2+xy-y&n+m-wy-2x-1 .
\end{array}
\]
The computation is the exact prefix update \(T\gets T+3(Ah-as)+\det(A,a)(A-a)\) with previous prefix linear part \(A\) and twice its degree-two coefficient \(s\), appending a signed letter with linear part \(a\) and twice its degree-two coefficient \(h\). The individual degree-three terms cancel by exponent balance. A symbolic replay of both charts is provided in §3.

Vanishing of the last row means \(m=y(z+1)\) and \(n=wy+2x+1-m\). Inserting these into the first row and using \(xw=m-2x-1\) gives exactly
\[
        (x+1)(2x+1-2y)=0,\qquad  w=2x+1+y-2m .
\]
If \(x=-1\), then \(z=y+1,\ m=y(y+2)\); the quadratic equation now gives \(y(y+1)=0\). Thus \((x,y,z,w)=(-1,0,1,-1)\) or \((-1,-1,0,0)\). If \(2x+1-2y=0\), then \(z=1/2,\ m=3y/2\), so \(w=0\); \(xw=0\) now gives \(x=-1/2,\ y=0\). This gives \((-1/2,0,1/2,0)\). No division discards a phase.

Now suppose \(d_1,e_1\) are dependent and \(e_1\ne0\). The second wedge equation shows that \(e_1,f_1\) must be independent: otherwise \(g_1\) would also be on the line of \(e_1\), contradicting generation. Use \(e_1=(1,0), f_1=(0,1)\). Write \(d_1=(k,0)\). The two wedge equations give \(g_1=(-k-2,-k-1)\). Normalize the degree-two terms of \(e,f\) to zero this time, and write \(m,n\) for the twice coefficients of \(d,g\). The exact two scaled cubic rows are
\[
                    (-m+n,n),\qquad (n+2+2k,\ k+k^2-m).
\]
Thus \(m=n=0,k=-1\), giving \(d_1=g_1=-e_1\). If \(e_1=0\), the quadratic equations say \(d_1\wedge f_1=f_1\wedge g_1=0\). A nonzero \(f_1\) would force the span to be one-dimensional. Hence \(e_1=f_1=0\) and \(d_1,g_1\) are independent. This exhausts the dependent cases as well.

## 2. The five linear phases are the five actual word models

In the first two phases take the actual independent words \(p=d,q=e\). In the half-integral third phase take \(p=f,q=e\); then \(d_1=-2p_1,g_1=-p_1\). In the fourth phase take \(p=e,q=f\), and in the last take \(p=d,q=g\). In each phase these two words are independent over the rationals in abelianization. Each model in the opening table has literally the correct degree-one terms for the other two words. Substitute it in both \(W_1,W_2\); both model relators freely cancel. We now show that those other two words really equal the specified model words, even before the two independent words \(p,q\) are known to be a free basis of the target.

For each nonbaseline word \(r\), write \(r=r_0 u\) with \(r_0\) the row's model in the actual chosen \(p,q\). The other such word is \(s=s_0 v\). If an auxiliary word is nontrivial, let \(U,V\) be their first common possibly nonzero homogeneous terms at degree \(k\ge2\). They are primitive. Their next-degree equations in each relator have form \([L,U]+[M,V]=0\), where the exact coefficient vectors in the independent \(p_1,q_1\) basis are:
\[
\begin{array}{c|c|cc|cc}
  &r,s&L_1&M_1&L_2&M_2\\ \hline
 {\rm I}&f,g&(-1,0)&(-1,1)&(1,1)&(0,1)\\
 {\rm II}&f,g&(0,-1)&(-1,0)&(1,1)&(0,1)\\
 {\rm III}&d,g&(0,-1)&(1,1)&(-1,0)&(0,1)\\
 {\rm IV}&d,g&(-1,0)&(1,1)&(0,-1)&(1,0)\\
 {\rm V}&e,f&(1,-1)&(0,-1)&(0,-1)&(1,0).
\end{array}
\]
To verify the sign rule, a positive \(r=r_0 u\) contributes \(U\) conjugated by the true base prefix including \(r_0\); a negative \(r^{-1}=u^{-1}r_0^{-1}\) contributes \(-U\) with the true base prefix before \(r_0^{-1}\). Thus \(L\) is the sum of these signed prefix abelianizations (and similarly for \(M\)). Individual degree-\((k+1)\) corrections cancel by exponent balance, and products of two degree-\(k\) terms cannot affect this comparison. All ten coefficient pairs are independently replayed in §3.

Combine the first equation with \(t\) times the second. The determinant of \(L_1+tL_2,M_1+tM_2\) is \(t^2+t-1\) in rows I, II, IV and V, and its negative in row III. At the two distinct roots the first form is nonzero. The ratios of the forms, in the five rows respectively, are \(-1/(t-1)\), \(-1/t\), \(-1/t\), \(-(1+t)\), and \(t\). Each row gives two different ratios, with nonzero denominators. The primitive centralizer test at the two roots forces \(U+\rho V=0\) for both ratios, hence \(U=V=0\), a contradiction. Thus \(u=v=1\) by faithfulness. The four original words are now generated by the actual \(p,q\), and the original generating hypothesis makes those two a genuine rank-two target basis by Hopficity. This gives precisely the word table, with the converse also checked by literal substitution below.

## 3. Exact replay

Monomial strings are stored sorted in this integer symbolic computation. No finite word search or numerical free-group test is used for the forward implications.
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
const W=["fdeDgFEG","EGDFdefg"];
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
 f:[P("x"),P("y"),P("m")],g:[P("z"),P("w"),P("n")]};
const f1=a=>rewrite(rewrite(a,"z",sub(P("y"),P("x"))),"wx",
 add(P("yy"),P("y"),neg(P("xy")),scale(-2,P("x")),P(-1)));
const ex1=[
 [add(scale(2,P("x")),P(1),P("nx"),neg(P("my")),P("mx"),neg(P("y"))),
  add(neg(P("m")),P("y"),P("ny"),P("n"),neg(P("mw")),neg(P("w")))],
 [add(P("m"),neg(P("yy")),P("xy"),neg(P("y"))),
  add(P("n"),P("m"),neg(P("wy")),scale(-2,P("x")),P(-1))]
];
const H={e:[P(1),P(0),P(0)],f:[P(0),P(1),P(0)],
 d:[P("k"),P(0),P("m")],g:[add(P(-2),neg(P("k"))),add(P(-1),neg(P("k"))),P("n")]};
const ex2=[ [add(neg(P("m")),P("n")),P("n")],
 [add(P("n"),P(2),scale(2,P("k"))),add(P("k"),P("kk"),neg(P("m")))] ];
for(const [B,fn,expect] of [[G,f1,ex1],[H,x=>x,ex2]])for(const [i,w] of W.entries()){
 const [s,...T]=update(w,B).map(fn);
 if(s.size||T.some((x,j)=>sub(x,scale(6,expect[i][j])).size))throw Error("cubic");
}
const models=[{d:"p",e:"q",f:"P",g:"pQ"},{d:"p",e:"q",f:"QP",g:""},
 {d:"PP",e:"q",f:"p",g:"P"},{d:"P",e:"p",f:"q",g:"P"},{d:"p",e:"",f:"",g:"q"}];
const vars=[["f","g"],["f","g"],["d","g"],["d","g"],["e","f"]];
const expected=[
 [[[-1,0],[-1,1]],[[1,1],[0,1]]],
 [[[0,-1],[-1,0]],[[1,1],[0,1]]],
 [[[0,-1],[1,1]],[[-1,0],[0,1]]],
 [[[-1,0],[1,1]],[[0,-1],[1,0]]],
 [[[1,-1],[0,-1]],[[0,-1],[1,0]]]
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