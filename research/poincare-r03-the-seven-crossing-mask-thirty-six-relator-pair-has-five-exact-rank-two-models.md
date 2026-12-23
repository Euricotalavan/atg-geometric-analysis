# The seven-crossing mask-36 relator pair has five exact maximal rank-two models

Suppose four named elements \(c,f,g,h\) generate a genuine free group of rank two and satisfy the marked words
\[
              W_1=\texttt{ChfgcFGH}=1,\qquad W_2=\texttt{fCGFFcHfgh}=1 ,
\]
with capitals denoting inverses. Then, up to choice of an actual target basis \(p,q\), their full tuple is one of
\[
\begin{array}{c|cccc}
 &c&f&g&h\\ \hline
 {\rm I}&p&q&p^{-1}&p\\
 {\rm II}&p&q&q^{-2}&q\\
 {\rm III}&p&q^2&q^{-1}p^{-1}&q\\
 {\rm IV}&p&p&q&1\\
 {\rm V}&1&p&p^{-1}&q .
\end{array}
\]
Conversely each is a generating solution of both words. The physical occurrence of the words is the actual seven-crossing visit word \(01203415635246\) and mask \(36\), with separate original marking.

## 1. Exact cubic phase classification

Use the [faithful completed exponential expansion and signed cubic prefix update](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. For the two equations the degree-two identities in actual rational abelianization are
\[
\begin{split}
 -c_1\wedge f_1-c_1\wedge g_1-c_1\wedge h_1+f_1\wedge g_1&=0,\\
 2c_1\wedge f_1+c_1\wedge g_1-f_1\wedge g_1+f_1\wedge h_1+g_1\wedge h_1&=0.
\end{split}
\]
If \(c_1,f_1\) are independent, use \(c_1=(1,0), f_1=(0,1)\), \(g_1=(x,y),h_1=(z,w)\). Their degree-two identities give
\[
                w=-1-x-y,\qquad z(1+y)+x(x+y)=2+y .
\]
Normalize the degree-two terms of \(c,f\) to zero by simultaneous formal conjugation, letting \(m,n\) be twice the remaining degree-two commutator coefficients of \(g,h\). After the two quadratic substitutions, the exact cubic rows, in the \(T/6\) normalization, are
\[
\begin{array}{c|cc}
 &X&Y\\\hline
 W_1&-n-x-m-xz-2-y&m+x+2+y-z-yz\\
 W_2&m-y-2-2x+nx-mz+2xz+2z+yz&
 ny+n+mx+my-4y-y^2+2yz-4+2z-2x-xy .
\end{array}
\]
The replay in §3 independently uses the signed prefix update and the displayed scalar substitutions. Put \(s=1+x+y\). The first row and the quadratic identity give \(m=-xs,\ n=-zs\). Inserting these into the second row and using the same quadratic identity leaves exactly
\[
                   z(2s+1)=x+2s+2,\qquad x=(s+1)(2s-1).
\]
Consequently \(y=-2s^2\). If \(2s+1\ne0\), then the first equation gives \(z=s+1\); the old quadratic then reduces to \(s(s+1)=0\). This gives \((x,y,z,w)=(-1,0,1,0)\) or \((0,-2,0,1)\). If \(2s+1=0\), the equations give \(x=-1,\ y=-1/2,\ w=1/2\); the old quadratic then forces \(z=0\). These are precisely the degree-one phases of I, II, III, with \(p=c,q=f\) in the first two and \(p=c,q=h\) in the last.

If \(c_1,f_1\) are dependent but \(c_1\ne0\), write \(f_1=k c_1\). The first wedge equation shows that \(g_1\) is independent of \(c_1\): otherwise \(h_1\) too would lie on their line. Use the basis \(c_1=(1,0),g_1=(0,1)\). The two wedge equations give \(h_1=((k-1)^2,k-1)\). Normalize degree two for \(c,g\) and let \(m,n\) be twice the coefficients of \(f,h\). The exact cubic rows are
\[
\begin{array}{c|cc}
 W_1 &-n+2k+k^3-1-2k^2-m&k^2-k-m\\
 W_2 &m+3k^2-k+kn-2k^3-k^2m+2km&
                 2m+3k+n-2k^2-km-1 .
\end{array}
\]
The first row yields \(m=k^2-k,\ n=(k-1)^3\); the last entry now equals \(-2(k-1)^2\), so \(k=1\). Thus \(f_1=c_1,h_1=0\), the phase IV with \(p=c,q=g\). If instead \(c_1=0\), the wedge equations give \(f_1\wedge g_1=0,\ (f_1+g_1)\wedge h_1=0\). Rank two therefore forces \(f_1,h_1\) independent and \(g_1=-f_1\), phase V with \(p=f,q=h\). This exhausts the real rank-two targets' degree-one phases, with no discarded zero divisor.

## 2. Actual rigidity of each phase

In the just specified choice of actual words \(p,q\), their degree-one forms are independent and each model in the opening table satisfies the two relators by literal substitution. Write each of the two other actual words \(r,s\) as its baseline \(r_0,s_0\) on those \(p,q\) followed by auxiliary words \(u,v\) of degree one zero. Their first possibly nonzero homogeneous terms \(U,V\) at common degree \(j\ge2\) are primitive. The actual next-degree equations have the form \([L_i,U]+[M_i,V]=0\), for \(i=1,2\) and the following exact signed prefix vectors in the basis \(p_1,q_1\):
\[
\begin{array}{c|c|cc|cc}
 &r,s&L_1&M_1&L_2&M_2\\\hline
 {\rm I}&g,h&(-1,1)&(-1,0)&(0,-1)&(-1,1)\\
 {\rm II}&g,h&(-1,1)&(-1,0)&(1,-2)&(0,-1)\\
 {\rm III}&f,g&(0,1)&(-1,2)&(1,-2)&(1,-3)\\
 {\rm IV}&f,h&(-1,-1)&(-1,0)&(2,1)&(1,1)\\
 {\rm V}&c,g&(0,1)&(1,0)&(-1,0)&(-1,-1).
\end{array}
\]
These are the actual signed prefix sums: the auxiliary is after the baseline in a positive letter and its inverse is before the inverse baseline in a negative one. Individual degree-\((j+1)\) auxiliary terms cancel, and any product of two degree-\(j\) corrections has degree at least \(j+2\). The replay verifies all prefix arrays and the true baseline identities by free reduction.

The determinant of \(L_1+tL_2,\ M_1+tM_2\) is \(-(t^2+t-1)\) in the first three rows and \(t^2+t-1\) in the last two. At the two distinct roots the first form is nonzero. The proportionality ratios of the second to the first in the five rows, respectively, are \(1+t,-1/(t-1),(t-1)/t,(t-1)/(2t-1),(t-1)/t\); each takes distinct values at the two roots. The homogeneous centralizer of a nonzero linear form consists of its powers, and no such power of degree at least two is primitive in characteristic zero, as in the cited exponential-expansion proof. Thus both equations imply \(U+\rho V=0\) for the two distinct ratios, impossible unless \(U=V=0\). The auxiliary words are therefore identities by faithfulness. After these actual word reductions, the original generating condition makes the two specified words \(p,q\) a true basis by Hopficity. This proves the complete list and its converse.

## 3. Exact symbolic replay

The code verifies the reduced cubic rows and the complete higher prefix table by integer polynomial arithmetic. It does not search target words for the forward implication.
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
const W=["ChfgcFGH","fCGFFcHfgh"];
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
const G={c:[P(1),P(0),P(0)],f:[P(0),P(1),P(0)],
 g:[P("x"),P("y"),P("m")],h:[P("z"),neg(add(P(1),P("x"),P("y"))),P("n")]};
const r1=a=>rewrite(a,"xx",add(P(2),P("y"),neg(P("xy")),neg(P("z")),neg(P("yz"))));
const ex1=[
 [add(neg(P("n")),neg(P("x")),neg(P("m")),neg(P("xz")),P(-2),neg(P("y"))),
  add(P("m"),P("x"),P(2),P("y"),neg(P("z")),neg(P("yz")))],
 [add(P("m"),neg(P("y")),P(-2),scale(-2,P("x")),P("nx"),neg(P("mz")),scale(2,P("xz")),scale(2,P("z")),P("yz")),
  add(P("ny"),P("n"),P("mx"),P("my"),scale(-4,P("y")),neg(P("yy")),scale(2,P("yz")),P(-4),scale(2,P("z")),scale(-2,P("x")),neg(P("xy")))]
];
const H={c:[P(1),P(0),P(0)],g:[P(0),P(1),P(0)],f:[P("k"),P(0),P("m")],
 h:[add(P("kk"),scale(-2,P("k")),P(1)),add(P("k"),P(-1)),P("n")]};
const ex2=[
 [add(neg(P("n")),scale(2,P("k")),P("kkk"),P(-1),scale(-2,P("kk")),neg(P("m"))),
  add(P("kk"),neg(P("k")),neg(P("m")))],
 [add(P("m"),scale(3,P("kk")),neg(P("k")),P("kn"),scale(-2,P("kkk")),neg(P("kkm")),scale(2,P("km"))),
  add(scale(2,P("m")),scale(3,P("k")),P("n"),scale(-2,P("kk")),neg(P("km")),P(-1))]
];
for(const [B,fn,expect] of [[G,r1,ex1],[H,x=>x,ex2]])for(const [i,w] of W.entries()){
 const [s,...T]=update(w,B).map(fn);
 if(s.size||T.some((v,j)=>sub(v,scale(6,expect[i][j])).size))throw Error("cubic");
}
const models=[{c:"p",f:"q",g:"P",h:"p"},{c:"p",f:"q",g:"QQ",h:"q"},
 {c:"p",h:"q",f:"qq",g:"QP"},{c:"p",g:"q",f:"p",h:""},{f:"p",h:"q",c:"",g:"P"}];
const vars=[["g","h"],["g","h"],["f","g"],["f","h"],["c","g"]];
const expected=[
 [[[-1,1],[-1,0]],[[0,-1],[-1,1]]],
 [[[-1,1],[-1,0]],[[1,-2],[0,-1]]],
 [[[0,1],[-1,2]],[[1,-2],[1,-3]]],
 [[[-1,-1],[-1,0]],[[2,1],[1,1]]],
 [[[0,1],[1,0]],[[-1,0],[-1,-1]]]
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