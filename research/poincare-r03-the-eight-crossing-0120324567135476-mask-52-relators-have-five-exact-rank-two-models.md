# The eight-crossing \(0120324567135476:52\) relators have five exact maximal rank-two models

The [eight-crossing compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md) at the actual temporal word \(0120324567135476\), mask \(52\), has real rooted generators \(a,b,c,d\) at original edges \(12,13,14,15\), with actual face \(\texttt{bcBaDACd}\) and trace \(\texttt{DACdBDabcd}\). The trace cyclically reduces by cancelling its first and last letters to \(\texttt{ACdBDabc}\). Write the two literal relations
\[
                        W_1=\texttt{bcBaDACd},\qquad W_2=\texttt{ACdBDabc}.
\]
Every onto quotient to the genuine free rank-two group has exactly one of the following true word tuples in a choice of actual target basis \(p,q\), with capitals denoting inverse:
\[
\begin{array}{c|cccc}
 &a&b&c&d\\\hline
 I&p&q&1&p\\
 II&p&q&q^{-1}&1\\
 III&p&1&p^{-1}&q\\
 IV&1&p&q&p^{-1}\\
 V&p&p^{-1}&q p^{-2}&q .
\end{array}
\]
Conversely all five generate and solve the true relations. This proof concerns the specified old word, not the other actual mask-\(52\) chart.

## 1. The genuine abelianization phases

Use the [faithful exponential expansion and signed cubic update](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. The four actual vectors satisfy
\[
     -a_1\wedge d_1+b_1\wedge c_1-c_1\wedge d_1=0,\qquad
       a_1\wedge b_1+a_1\wedge c_1+b_1\wedge d_1=0 .
\]
With \(a_1,b_1\) as independent axes \(X,Y\), let \(c_1=(x,y)\), \(d_1=(z,w)\). The two wedge equations give \(z=1+y,\ wx=yz-x-w\). Set the quadratic log terms of \(a,b\) to zero by simultaneous formal conjugation and let \(m,n\) be twice the quadratic log coefficients of \(c,d\). The exact degree-three prefix pair \(T/6\) for \(W_2\) gives
\[
                     m=y(1+y-x),\qquad n=(1+y)(w-y).
\]
After inserting these and both wedge identities, the first relator's \(T/6\) is precisely \((x,w)\). The replay uses the polynomial substitution for \(wx\) rather than dividing by \(1+x\). Thus \(x=w=0\) and \(y(1+y)=0\), giving the degree-one phases I and II with actual axis words \(p=a,q=b\).

If \(a_1\ne0\) and \(b_1=k a_1\), the second wedge equation gives that \(c_1+k d_1\) lies on the \(a_1\) line. Hence \(a_1,d_1\) must be independent for the original tuple to generate rank two. In those independent axes \(c_1=(-1-k^2,-k)\). With \(m,n\) now the doubled quadratic coefficients of \(b,c\), the exact cubic rows \(T/6\) are
\[
   (k^2-k^3+k^2m+kn+m,\ k-k^2+km+n),\qquad
   (-k^2+k^3+m+n,\ k+k^2-m).
\]
Hence \(m=k+k^2,n=-k-k^3\), and the first coordinate becomes \(k+k^2=0\). The phases \(k=0,-1\) are respectively III and V, with actual axes \(p=a,q=d\). If \(a_1=0\), the two wedge equations give \((b_1+d_1)\wedge c_1=b_1\wedge d_1=0\). The rank-two hypothesis then forces \(b_1,c_1\) independent and \(d_1=-b_1\) (if \(b_1=0\) the dimension is at most one, and otherwise \(d_1\) lies on its line). This is IV with actual axes \(p=b,q=c\). The phases exhaust all possibilities.

## 2. The complete exact word models

Use the designated actual axes in each phase, without assuming them a true free basis until the end. Each displayed tuple solves the true relators as literal words on those axes. Compare the two original other words in each phase to these baselines; their group-like corrections have degree one zero. If they are not both trivial, take their first common potentially nonzero primitive terms \(U,V\) of some degree \(j\ge2\). The true subsequent equations are \([L_i,U]+[M_i,V]=0\) with forms in the actual axes:
\[
\begin{array}{c|c|cc|cc}
 &\text{correction slots}&L_1&M_1&L_2&M_2\\\hline
 I&c,d&(1,1)&(-1,0)&(1,0)&(0,1)\\
 II&c,d&(0,1)&(-1,1)&(1,0)&(0,1)\\
 III&b,c&(1,0)&(0,1)&(1,-1)&(1,0)\\
 IV&a,d&(-1,0)&(0,-1)&(-1,-1)&(1,0)\\
 V&b,c&(2,-1)&(-1,1)&(1,-1)&(1,0).
\end{array}
\]
The signed prefix comparison inserts an auxiliary following its actual positive baseline, and inserts its inverse before the inverse baseline. Its own next-order terms cancel through balance. The determinant of \(L_1+tL_2,M_1+tM_2\) is \(1+t+t^2\) in each row. At its two distinct roots the first form is nonzero and the five respective proportionality ratios of the second to the first are \(t,\ 1+t,\ -1/t,\ 1/t,\ -1/(1+t)\), differing at the two roots. For characteristic zero (also in the scalar extension) the homogeneous centralizer of a nonzero linear form contains no primitive in degree at least two. The two root equations therefore give \(U+\rho V=0\) for different ratios, impossible for a nonzero correction. Faithfulness then gives the actual tuple identities. The original generation condition now makes the chosen actual axes \(p,q\) generate, so they are a true basis by Hopficity.

## 3. Exact signed polynomial replay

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


const W=["bcBaDACd","ACdBDabc"],orig="DACdBDabcd";
if(orig.slice(1,-1)!==W[1]||orig[0]!=="D"||orig.at(-1)!=="d")throw Error("old cyclic trace");
const X=[P(1),P(0),P(0)],Y=[P(0),P(1),P(0)],x=P("x"),y=P("y"),z=P("z"),w=P("w"),m=P("m"),n=P("n");
const L={a:X,b:Y,c:[x,y,m],d:[z,w,n]},z0=add(P(1),y),wx=sub(sub(mul(y,z0),x),w);
const f=p=>rewrite(rewrite(p,"z",z0),"wx",wx);
const h=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify(a));};
const m0=mul(y,sub(z0,x)),n0=mul(z0,sub(w,y));
h(W.map(s=>update(s,L).map(f).map(p=>rewrite(rewrite(p,"m",m0),"n",n0)).map(p=>rewrite(p,"wx",wx)).map(out)),
 [["","+6x","+6w"],["","",""]]);
const k=P("k"),M={a:X,d:Y,b:[k,P(0),m],c:[add(P(-1),neg(P("kk"))),neg(k),n]};
h(W.map(s=>update(s,M).map(out)),[
 ["","+6kk-6kkk+6kkm+6kn+6m","+6k-6kk+6km+6n"],
 ["","-6kk+6kkk+6m+6n","+6k+6kk-6m"]
]);
const models=[{"a":"p","b":"q","c":"","d":"p"},{"a":"p","b":"q","c":"Q","d":""},{"a":"p","b":"","c":"P","d":"q"},{"a":"","b":"p","c":"q","d":"P"},{"a":"p","b":"P","c":"qPP","d":"q"}],pref=[[[[1,1],[-1,0]],[[1,0],[0,1]]],[[[0,1],[-1,1]],[[1,0],[0,1]]],[[[1,0],[0,1]],[[1,-1],[1,0]]],[[[-1,0],[0,-1]],[[-1,-1],[1,0]]],[[[2,-1],[-1,1]],[[1,-1],[1,0]]]],sites=["cd","cd","bc","ad","bc"];
const sw=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase(),inv=w=>[...w].reverse().map(sw).join("");
function red(w){const s=[];for(const x of w){if(s.at(-1)===sw(x))s.pop();else s.push(x);}return s.join("");}
const ab=w=>[...w].reduce(([x,y],c)=>[x+(c==="p"?1:c==="P"?-1:0),y+(c==="q"?1:c==="Q"?-1:0)],[0,0]);
function pre(w,M,B){
 let a=[0,0],out=[[0,0],[0,0]],s="";
 for(const x of w){const c=x.toLowerCase(),v=x===c?1:-1,h=ab(M[c]),k=B.indexOf(c);
  s+=v>0?M[c]:inv(M[c]);if(v>0)a=a.map((x,j)=>x+h[j]);
  if(k>=0)out[k]=out[k].map((x,j)=>x+v*a[j]);
  if(v<0)a=a.map((x,j)=>x-h[j]);
 }
 if(red(s))throw Error("marked baseline not literal");
 return out;
}
for(let i=0;i<models.length;i++){
 h(W.map(w=>pre(w,models[i],sites[i])),pref[i]);pre(orig,models[i],sites[i]);
}
console.log("second mask 52: exact two cubic charts and all five true word/prefix models verified");
~~~