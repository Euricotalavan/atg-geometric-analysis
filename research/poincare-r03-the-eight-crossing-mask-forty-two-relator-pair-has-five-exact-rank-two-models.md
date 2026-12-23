# The eight-crossing mask-42 relator pair has five exact maximal rank-two models

Suppose four named elements \(a,b,c,d\) generate a genuine free group of rank two and satisfy both literal words
\[
                    W_1=\texttt{dabDCBcA},\qquad
                    W_2=\texttt{ADBCabcd},
\]
where uppercase denotes inverses. Then, in a choice of actual free basis \(p,q\) of that target, the four whole words have exactly the following five forms:
\[
\begin{array}{c|cccc}
 &a&b&c&d\\\hline
 I&p&q&1&q^{-1}p^{-1}\\
 II&p&q&q^{-1}&1\\
 III&p&q&p&p^{-1}\\
 IV&p&q^{-1}p q^{-2}&q&q p^{-1}\\
 V&1&1&p&q .
\end{array}
\]
Conversely every row is a generating solution. The actual genus-two filling chart of the [eight-crossing compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md) at true word \(0120341546726357\), mask 42, supplies \(W_1\) and actual trace \(\texttt{bDCBcABCabcd}\) in its genuine edge coordinates \(10,11,13,14\). The surface face \(W_1\) gives \(\texttt{bDCBcA}=\texttt{AD}\), so this true trace equation is exactly \(W_2=1\) in the original surface group. No other chart or original gluing is classified here.

## 1. All genuine linear phases

Use the faithful rational exponential expansion, exact balanced cubic prefix update and primitive centralizer of the [rank-two pentagon calculation](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. Let \(a_1,b_1,c_1,d_1\) denote the actual abelianizations, also viewed over \(\mathbb Q\). The two degree-two equations are
\[
 -a_1\wedge d_1-b_1\wedge c_1-b_1\wedge d_1=0,\qquad
 a_1\wedge b_1+a_1\wedge c_1+a_1\wedge d_1+b_1\wedge c_1=0 .
\]
If \(a_1\ne0\) and \(b_1=k a_1\), summing them gives \(a_1\wedge(c_1-kd_1)=0\). The first then gives \((1+k+k^2)a_1\wedge d_1=0\). The coefficient is strictly positive over \(\mathbb Q\), so all four vectors lie in one line, contradicting generation. The vanishing case \(a_1=0\) is handled separately below.

First assume \(a_1,b_1\) independent. Use their actual degree-one vectors as \(X,Y\) and take \(c_1=(x,y), d_1=(z,w)\). The two wedge equations give \(z=-y-1,\ w=x-y-1\). By common formal conjugation normalize the degree-two logarithms of \(a,b\) to zero; let \(m,n\) be twice the degree-two logarithm coefficients of \(c,d\). The exact prefix replay below, after inserting \(z,w\), gives scaled cubic row \(T/6\) for \(W_1\)
\[
            (-1-n+2x-x^2+xy-y,\ -1-m-n+2x-x^2-y).
\]
Its vanishing gives \(m=-xy,\ n=(x-y-1)(1-x)\). The corresponding \(T/6\) for \(W_2\) is now
\[
                         \bigl(y(1+y-2x),\,x(x-1-2y)\bigr).
\]
Thus \((x,y)=(0,0),(0,-1),(1,0),(1/3,-1/3)\). These are exactly rows I–IV, using the actual axes \(p=a,q=b\) in the first three and \(p=a,q=c\) in row IV: there \(b_1=a_1-3c_1\), \(d_1=c_1-a_1\). The rational normalization introduces no false integral primitive assumption; the chosen actual two axes in each phase are independent.

It remains to show that \(a_1=0\) yields only row V. Then the wedge equations make \(b_1\wedge c_1=b_1\wedge d_1=0\); generation forces \(b_1=0\) and \(c_1,d_1\) independent. Thus both \(a,b\) have degree one zero, regardless of whether they are actual identities. The baseline with \(a=b=1,p=c,q=d\) satisfies the two real words. The next-degree argument in §2 for row V proves the actual identities \(a=b=1\) and completes this case. There is no appeal just to an abelian vanishing.

## 2. All higher degrees and exact words

For rows I–V the two nonbaseline variables are respectively \((c,d),(c,d),(c,d),(b,d),(a,b)\). In each phase compare their actual words to the given expressions in the two actual independent axes \(p,q\). Each baseline solves both actual words, as checked below by free reduction. Write the two actual variables as their baselines followed by corrections \(u,v\) of zero linear part. If either correction is nontrivial, let \(U,V\) be their first common potentially nonzero homogeneous terms in degree \(j\ge2\); they are primitive. The degree-\((j+1)\) equations in the two genuine relators are \([L_i,U]+[M_i,V]=0\), with exact signed prefix forms in the actual axes:
\[
\begin{array}{c|cc|cc}
 &L_1&M_1&L_2&M_2\\\hline
 I,II,III&(0,-1)&(-1,-1)&(1,1)&(1,0)\\
 IV&(-1,2)&(-2,3)&(1,-1)&(1,0)\\
 V&(0,1)&(1,1)&(-1,-1)&(-1,0).
\end{array}
\]
Indeed a positive correction follows the baseline and uses that full prefix; its inverse precedes the inverse baseline and uses the preceding prefix with a minus sign. Individual next-degree terms cancel by exact balance, and two degree-\(j\) corrections cannot affect degree \(j+1\).

The determinant of \(L_1+tL_2,M_1+tM_2\) is \(-(t^2-t+1)\) for I, II, III and V, and \(t^2-t+1\) for IV. At the two distinct complex roots the first form is nonzero and the proportionality ratio of the second form to the first is \((t-1)/t\) in the first group or \((t-2)/(t-1)\) in IV. Both ratios take distinct values at the two roots. Over this quadratic scalar extension a primitive homogeneous term in degree at least two cannot commute with a nonzero linear form unless it is zero: the homogeneous associative centralizer consists of powers of that form, and such powers are not primitive in characteristic zero. Applying this twice gives \(U=V=0\), a contradiction. Faithfulness proves the two auxiliaries are actual trivial words. Since the whole target was generated by the four original words, the two actual axes generate it and form a basis by Hopficity. This proves all five rows and the converse.

## 3. Exact integer replay

The verification uses sorted scalar polynomial monomials to accumulate the exact noncommuting cubic prefix bracket coefficients, together with ordinary free reduction for each real baseline and its prefix equations. No finite word search serves as a forward implication.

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

const W=["dabDCBcA","ADBCabcd"], orig="bDCBcABCabcd";
const Wraw= W[0].slice(2); // bDCBcA = AD when the genuine face is imposed
if(Wraw!=="bDCBcA"||orig.replace(Wraw,"AD")!==W[1])throw Error("literal trace rewrite");
const B={a:[P(1),P(0),P(0)],b:[P(0),P(1),P(0)],c:[P("x"),P("y"),P("m")],d:[P("z"),P("w"),P("n")]};
const w=add(P("x"),neg(P("y")),P(-1)),z=add(neg(P("y")),P(-1));
const f=p=>rewrite(rewrite(p,"w",w),"z",z);
const c0=W.map(v=>update(v,B).map(f).map(out));
if(JSON.stringify(c0)!==JSON.stringify([
 ["","-6-6n+12x-6xx+6xy-6y","-6-6m-6n+12x-6xx-6y"],
 ["","+6+6m+6n-12x+6xx-12xy+12y+6yy","+6m-6x+6xx-6xy"]]))
 throw Error("signed cubic prefix arithmetic");
const m=neg(P("xy")),n=mul(w,add(P(1),neg(P("x"))));
const c1=W.map(v=>update(v,B).map(f).map(p=>rewrite(rewrite(p,"m",m),"n",n)).map(out));
if(JSON.stringify(c1)!==JSON.stringify([["","",""],["","-12xy+6y+6yy","-6x+6xx-12xy"]]))
 throw Error("cubic elimination");
const models=[{a:"p",b:"q",c:"",d:"QP"},{a:"p",b:"q",c:"Q",d:""},
 {a:"p",b:"q",c:"p",d:"P"},{a:"p",b:"QpQQ",c:"q",d:"qP"},{a:"",b:"",c:"p",d:"q"}];
const vars=[["c","d"],["c","d"],["c","d"],["b","d"],["a","b"]];
const expected=[
 [[[0,-1],[-1,-1]],[[1,1],[1,0]]],
 [[[0,-1],[-1,-1]],[[1,1],[1,0]]],
 [[[0,-1],[-1,-1]],[[1,1],[1,0]]],
 [[[-1,2],[-2,3]],[[1,-1],[1,0]]],
 [[[0,1],[1,1]],[[-1,-1],[-1,0]]]
];
const sw=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const inv=w=>[...w].reverse().map(sw).join("");
function red(w){let s=[];for(const x of w){if(s.at(-1)===sw(x))s.pop();else s.push(x);}return s.join("");}
const ab=w=>[...w].reduce(([x,y],d)=>[x+(d==="p"?1:d==="P"?-1:0),y+(d==="q"?1:d==="Q"?-1:0)],[0,0]);
for(const [i,M] of models.entries())for(const [j,w] of [...W,orig].entries()){
 let A=[0,0],out=[[0,0],[0,0]],ref="";
 for(const c of w){
  const r=c.toLowerCase(),e=c===r?1:-1,v=ab(M[r]);
  ref+=e>0?M[r]:inv(M[r]);if(e>0)A=A.map((h,k)=>h+v[k]);
  const l=vars[i].indexOf(r);if(l>=0)out[l]=out[l].map((h,k)=>h+e*A[k]);
  if(e<0)A=A.map((h,k)=>h-v[k]);
 }
 if(red(ref)||(j<2&&JSON.stringify(out)!==JSON.stringify(expected[i][j])))throw Error("free identity or prefix");
}
console.log("exact mask-42 cubic and five higher-prefix models verified");
~~~