# All three actual positive product reference originals surject onto SL(2,11)

Keep the three [genuine marked positive PL references](poincare-r03-three-explicit-marked-product-comparisons-have-genuine-positive-integral-homology-sphere-restorations.md). For each of them the original fundamental group surjects onto \(\mathrm{SL}_2(\mathbb F_{11})\), and hence is infinite. In particular this proves infinitude for the actual constructed \((5,17)\) reference also, without a Floer premise or recognizing any original manifold. It does not assert that any of the three reference homology spheres is an L-space or occurs among supplied two-L-space comparisons.

## 1. Exact witnesses in the two genuine marked generators

The [actual balanced presentation](poincare-r03-the-three-actual-product-reference-originals-have-explicit-balanced-two-generator-presentations.md) has genuine generators \(A,D\). For its parameters \(r,K,R\), set \(b=D^{-1}A^{-1}D^R\), \(s=A^2b\). The relations are \(A b^r=D^{-1}sD\) and \(AsA^{-1}=(sD^{-R})^K D\). Work in \(\mathrm{SL}_2(\mathbb F_{11})\) with the signed lifts displayed below. Here are the literal matrices in those two generators, without separately changing their marking:
\[
\begin{array}{c|c|c|c}
(n,m)&(r,K,R)&A&D\\ \hline
(3,23)&(2,4,6)&\begin{pmatrix}0&10\\1&4\end{pmatrix}&
                   \begin{pmatrix}10&9\\8&4\end{pmatrix}\\
(5,17)&(3,3,6)&\begin{pmatrix}0&1\\10&6\end{pmatrix}&
                   \begin{pmatrix}0&8\\4&3\end{pmatrix}\\
(9,11)&(5,3,4)&\begin{pmatrix}0&1\\10&10\end{pmatrix}&
                   \begin{pmatrix}0&8\\4&6\end{pmatrix}.
\end{array}
\]
The standalone exact replay checks determinants one and both genuine signed relations as exact matrix identities, not only modulo the central sign. Hence these are honest linear homomorphisms of the genuine original. For each pair the finite closure under right multiplication by the two assigned matrices has 1320 elements. This is a group, since inverses of finite-order generators are positive powers. The full target has size \((11^2-1)11=1320\): choose a nonzero first column, then there are 11 second columns of determinant one. Thus the closure is the entire target in all three rows.

Each original is a genuine integral homology sphere by its actual degree-one restoration. The [finite integral-homology-sphere group theorem](poincare-r03-a-finite-integral-homology-three-sphere-group-is-abstractly-trivial-or-binary-icosahedral-without-sphere-recognition.md) says its finite group would be abstractly trivial or of order 120. Neither can surject onto a group of order 1320. This proves the asserted infinitude without an external recognition of any reference or arbitrary spherical space.

## 2. Untouched finite exact replay

```javascript
"use strict";
const q=11, mod=x=>(x%q+q)%q, I=[1,0,0,1];
function prod(a,b){return [mod(a[0]*b[0]+a[1]*b[2]),mod(a[0]*b[1]+a[1]*b[3]),
                           mod(a[2]*b[0]+a[3]*b[2]),mod(a[2]*b[1]+a[3]*b[3])];}
function mul(...w){return w.reduce(prod,I);}
const inv=a=>[a[3],mod(-a[1]),mod(-a[2]),a[0]], det=a=>mod(a[0]*a[3]-a[1]*a[2]);
function pow(a,n){let v=I;while(n){if(n&1)v=prod(v,a);a=prod(a,a);n>>=1;}return v;}
function key(a){return a.join(",");}
function size(A,D){const Q=[I],seen=new Set([key(I)]);for(let j=0;j<Q.length;j++)for(let a of [A,D]){
  const v=prod(Q[j],a),k=key(v);if(!seen.has(k)){seen.add(k);Q.push(v);}
}return Q.length;}
const rows=[
 [3,23,2,4,6,[0,10,1,4],[10,9,8,4]],
 [5,17,3,3,6,[0,1,10,6],[0,8,4,3]],
 [9,11,5,3,4,[0,1,10,10],[0,8,4,6]]
];
const output=[];
for(const [n,m,r,K,R,A,D] of rows){
 if(det(A)!==1||det(D)!==1)throw Error("determinant");
 const b=mul(inv(D),inv(A),pow(D,R)),s=mul(pow(A,2),b);
 const L=[mul(A,pow(b,r)),mul(A,s,inv(A))],
       P=[mul(inv(D),s,D),mul(pow(mul(s,inv(pow(D,R))),K),D)];
 if(L.some((x,i)=>key(x)!==key(P[i])))throw Error("marked honest relator");
 const N=size(A,D);if(N!==1320)throw Error("not the full target");
 output.push({n,m,closure:N,sign:L.map((x,i)=>x.every((y,j)=>y===P[i][j])?1:-1)});
}
return output;
```
