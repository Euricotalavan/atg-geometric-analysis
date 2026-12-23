# The actual \(0120345263157647:53\) relators have four exact rank-two models

In the original genus-two [eight-crossing compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md), use this one marked row or its simultaneous mirror. Up to changing the target basis, the four generating images of the old retained generators \((a,b,c,d)\) are
\[
 (p^{-1},p,1,q),\quad (p^{-2},p,qp^{-1},q),\quad
 (q,p,q,q),\quad(p,1,q,1).
\]
There is no other generating image in a rank-two free group. This is a marked presentation calculation, not an assertion that other eight-contact rows have these targets.

## 1. Genuine two words and the degree-two and degree-three gates

The old rooted face and trace are \(\texttt{CdcABDab}\) and \(\texttt{ABaCBAdbaCDcbcABDabd}\), respectively; capital letters mean inverses. Rotate the trace to \(\texttt{BAdbaCDcbcABDabdABaC}\), use the face to replace \(\texttt{BAdb}\) by \(\texttt{CdcA}\), and reduce to \(\texttt{bcABDabdABaC}\). Rotate to \(\texttt{cABDabdABaCb}\), substitute \(\texttt{DcBA}\) for \(\texttt{cABD}\), and reduce. Thus the literal second relator is \(\texttt{DcdABaCb}\) on the true first face. These are reversible relator operations.

If lowercase letters denote degree-one rational abelian classes, the two degree-two equations are
\[
 a\wedge b+a\wedge d+b\wedge d-c\wedge d=0,\qquad
 a\wedge b+b\wedge c+c\wedge d=0.
\]
If \(b\ne0\) and \(d=k b\), the equations on \(a\wedge b,c\wedge b\) have determinant \(k^2+k-1\), up to sign. It never vanishes for rational \(k\). Hence every degree-one class is on the line of \(b\), contrary to generation. If \(b=0,d\ne0\), both \(a\wedge d\) and \(c\wedge d\) vanish with the same contradiction. The sole dependent phase is \(b_1=d_1=0\) with \(a_1,c_1\) independent.

In the independent phase use the full primitive logs of \(b,d\) for formal axes \(X,Y\). This is an invertible formal coordinate change in each finite degree because its linear part is invertible. Write \(a_1=xX+yY,\ c_1=zX+wY\); the first equations give \(z=1+x-y,\ w=2y-1-x\). Write the degree-two parts of \(a,c\) as \(m[X,Y]/2,n[X,Y]/2\). The degree-three relator pairs in the Hall basis \([X,[X,Y]],[Y,[X,Y]]\), in a common nonzero scale, are
\[
\begin{split}
&(-m-xy-y+y^2,\ -1-m+n-2x-x^2+2xy+2y-y^2),\\
&(1-m+n+x-2y+y^2,\ -1-n-x+xy+2y-y^2).
\end{split}
\]
Consequently \(m=-xy-y+y^2,\ n=1+m+2x+x^2-2xy-2y+y^2\). The sum of the remaining two equations gives \(y(2x+1-y)=0\). If \(y=0\), the other equation is \((x+1)(x+2)=0\). If \(y=2x+1\), it is \(x(5x+1)=0\), up to a nonzero scalar. The three listed integral phases have \((x,y)=(-1,0),(-2,0),(0,1)\). The other possible phase has
\[
(x,y,z,w,m,n)=(-1/5,3/5,1/5,2/5,-3/25,-2/25).
\]

## 2. Fourth-order removal and exact uniqueness

In the fifth-integral phase evaluate the relators with the exact linear and quadratic primitive logs just computed, and zero cubic terms in \(a,c\). Substitute \(X=5X',Y=5Y'\); the twice logs are now integral in the two formal axes. In the three degree-four coordinates \(24[X'X'X'Y'],12[X'Y'X'Y'],-24[Y'Y'Y'X']\), the baseline triples are
\[
(A_1,B_1,C_1)=(-210,-620,-350),\qquad
(A_2,B_2,C_2)=(250,-210,80).
\]
After absorbing the common nonzero scale, cubic primitive corrections \((u,v),(s,t)\) to \(a,c\) add the triples
\[
(-u,-u-v+s,-v+t),\qquad(-u+s,-v-s+t,-t).
\]
Indeed the degree-one prefix differences at the two correction slots in the two relators are \((-X-Y,Y)\) and \((-X,X-Y)\). The four outer coefficients force \(u=A_1,\ t=C_2,\ v=C_1+C_2,\ s=A_1-A_2\). The remaining middle coefficient in the first relation would require \(B_1-C_1-C_2-A_2=-600=0\), impossible.

Each of the four claimed word models satisfies the two relators exactly. For the first three keep the actual \(b,d\) fixed and compare the actual \(a,c\) to the proposed words in \(b,d\). For the fourth keep actual \(a,c\) fixed and compare \(b,d\) to \(1,1\). The first differing degree \(j\), if any, is at least two. Its two primitive components \(U,V\) must satisfy the first prefix equations at degree \(j+1\). Their coefficient pairs in the two rows are
\[
((-X-Y,Y),(-X,X-Y))\quad\hbox{or}\quad
((X,X-Y),(X-Y,Y)),
\]
respectively. This first prefix formula follows by inserting the first homogeneous errors on the left of each occurrence, transporting past each signed degree-one prefix, and using the zero exponent sum in each relator (the degree-\((j+1)\) homogeneous errors themselves cancel).

For completeness, the primitive obstruction can be checked by a two-by-two linear calculation: the first system yields
\[
 [X,U]=[Y,-U+V],\qquad [X,V]=[Y,2V-U].
\]
The matrix on the right has two distinct eigenvalues, and the two left eigenvectors give independent combinations \(W\) with \([X-\lambda Y,W]=0\). For the fourth phase the equations give
\[
 [X,U]=[Y,U-V],\qquad [X,V]=[Y,V]-[X,U]=[Y,-U+2V].
\]
The same argument applies (in either display the two eigenvalues are distinct). A homogeneous primitive of degree \(j\ge2\) commuting with a nonzero linear generator is zero: after a linear coordinate change a homogeneous tensor commuting with \(X\) is a multiple of \(X^j\), and \(X^j\) is not primitive in characteristic zero. Thus \(U=V=0\), contrary to the first differing degree. The injective Magnus expansion of a free group, equivalently its usual expansion with generators mapped to exponentials after invertible formal substitution, yields equality of the actual words. The fixed pair therefore generates the actual target and is a free basis. This is what excludes nonbasis interpretations of the axes; no lattice primitivity of arbitrary independent images was assumed.

## 3. Exact arithmetic replay

The first block checks the old marked relator operations, cubic coefficients, and exact candidate words/prefixes. The second independently computes the scaled quartic coefficient triples and the nonzero residual.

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

const W=["CdcABDab","DcdABaCb"],original="ABaCBAdbaCDcbcABDabd",steps=[["BAdbaCDcbcABDabdABaC","BAdb","CdcA","bcABDabdABaC"],["cABDabdABaCb","cABD","DcBA","DcdABaCb"]];
const sw=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase(),inv=w=>[...w].reverse().map(sw).join("");
function red(w){const s=[];for(const x of w){if(s.at(-1)===sw(x))s.pop();else s.push(x);}return s.join("");}
function cyc(w){w=red(w);while(w.length>1&&w.at(-1)===sw(w[0]))w=w.slice(1,-1);return w;}
const shift=s=>[...s].map((_,i)=>s.slice(i)+s.slice(0,i));
let start=original;for(const [rot,u,v,end] of steps){
 if(!shift(start).concat(shift(inv(start))).includes(rot)||!rot.startsWith(u)||
    !shift(W[0]).concat(shift(inv(W[0]))).includes(u+inv(v))||cyc(v+rot.slice(u.length))!==end)
  throw Error("wrong actual face rewrite");
 start=end;
}
if(start!==W[1])throw Error("true trace comparison");
const x=P("x"),y=P("y"),z=P("z"),w=P("w"),m=P("m"),n=P("n");
const B={b:[P(1),P(0),P(0)],d:[P(0),P(1),P(0)],a:[x,y,m],c:[z,w,n]};
const f=p=>rewrite(rewrite(p,"w",add(scale(2,y),P(-1),neg(x))),"z",add(P(1),x,neg(y)));
const ck=(u,v)=>{if(JSON.stringify(u)!==JSON.stringify(v))throw Error(JSON.stringify(u));};
ck(W.map(t=>update(t,B).map(f).map(out)),[
 ["","-6m-6xy-6y+6yy","-6-6m+6n-12x-6xx+12xy+12y-6yy"],
 ["","+6-6m+6n+6x-12y+6yy","-6-6n-6x+6xy+12y-6yy"]]);
const m0=add(neg(mul(x,y)),neg(y),mul(y,y)),n0=add(P(1),m0,scale(2,x),mul(x,x),
 scale(-2,mul(x,y)),scale(-2,y),mul(y,y));
ck(W.map(t=>update(t,B).map(f).map(p=>rewrite(rewrite(p,"m",m0),"n",n0)).map(out)),[
 ["","",""],["","+12+18x+6xx-12xy-24y+12yy","-12-18x-6xx+24xy+30y-18yy"]]);
const models=[{"a":"P","b":"p","c":"","d":"q"},{"a":"PP","b":"p","c":"qP","d":"q"},{"a":"q","b":"p","c":"q","d":"q"},{"a":"p","b":"","c":"q","d":""}],expects=[[[[-1,-1],[0,1]],[[-1,0],[1,-1]]],[[[-1,-1],[0,1]],[[-1,0],[1,-1]]],[[[-1,-1],[0,1]],[[-1,0],[1,-1]]],[[[1,0],[1,-1]],[[1,-1],[0,1]]]],sites=["ac","ac","ac","bd"];
const ab=w=>[...w].reduce(([x,y],c)=>[x+(c==="p"?1:c==="P"?-1:0),y+(c==="q"?1:c==="Q"?-1:0)],[0,0]);
for(const [i,S] of models.entries())ck(W.concat([original]).flatMap((w,k)=>{
 let A=[0,0],R=[[0,0],[0,0]],s="";
 for(const x of w){const c=x.toLowerCase(),e=x===c?1:-1,v=ab(S[c]),j=sites[i].indexOf(c);
  s+=e>0?S[c]:inv(S[c]);if(e>0)A=A.map((u,k)=>u+v[k]);
  if(j>=0)R[j]=R[j].map((u,k)=>u+e*A[k]);if(e<0)A=A.map((u,k)=>u-v[k]);
 }
 if(red(s))throw Error("literal baseline");return k<2?[R]:[];
}),expects[i]);
console.log("mask 53: actual face rewrites, cubic constraints and four literal higher-prefix baselines verified");
~~~

~~~js
function plus(A,B){const C=new Map(A);for(const [k,v] of B){const x=(C.get(k)||0n)+v;
 if(x)C.set(k,x);else C.delete(k);}return C;}
function mul(A,B){let C=new Map();for(const [a,u] of A)for(const [b,v] of B)if(a.length+b.length<=4)
 C=plus(C,new Map([[a+b,u*v]]));return C;}
const scale=(k,A)=>new Map([...A].map(([w,p])=>[w,k*p]).filter(([,p])=>p));
function exp(A){let C=new Map(),P=new Map([["",1n]]);for(const r of [384n,192n,48n,8n,1n]){
 C=plus(C,scale(r,P));P=mul(P,A);}return C;}
const ell=(x,y,k)=>new Map([["X",2n*BigInt(x)],["Y",2n*BigInt(y)],["XY",BigInt(k)],["YX",-BigInt(k)]]);
const L={b:ell(5,0,0),d:ell(0,5,0),a:ell(-1,3,-3),c:ell(1,2,-2)};
const W=["CdcABDab","DcdABaCb"];
const F=W.map(w=>{
 const R=[...w].map(x=>exp(scale(x===x.toLowerCase()?1n:-1n,L[x.toLowerCase()]))).reduce(mul);
 const d=384n**BigInt(w.length);
 const q=(s,k)=>{const a=k*(R.get(s)||0n);if(a%d)throw Error("noninteger");return Number(a/d);};
 for(const s of ["X","Y","XX","XY","YX","YY","XXX","XXY","XYX","XYY","YXX","YXY","YYX","YYY"])
   if(R.has(s))throw Error("lower term not zero");
 return [q("XXXY",24n),q("XYXY",12n),q("YYYX",-24n)];
});
if(JSON.stringify(F)!=="[[-210,-620,-350],[250,-210,80]]"||
 F[0][1]-F[0][2]-F[1][2]-F[1][0]!==-600)throw Error("quartic obstruction");
console.log("mask 53: exact fourth-order obstruction in the fifth-integral phase verified");
~~~
