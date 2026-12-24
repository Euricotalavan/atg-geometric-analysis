# The actual last positive A5 sector witness has image exactly the Mathieu group M11

In the [completed seventeen-row marked \(A_5\) screen](poincare-r03-the-actual-order-five-alternating-quotient-has-an-exact-seventeen-of-nineteen-a5-screen.md), use its prescribed ordered \((12340,12403)\) pair and its exact eleven-letter witness. The image of this explicit homomorphism is the Mathieu group \(M_{11}\) in its natural action. In particular the original group in this actual supplied row surjects onto \(M_{11}\). This identifies the image of the exhibited homomorphism, not the order or presentation of the full intermediate quotient \(Q\).

## 1. Transport the two exact standard generators

Write the original address witness of the preceding note as \((b,d,x)\), on \(0,\ldots,10\):
\[
\begin{split}
b&=(0\,4\,9\,3\,5)(1\,2\,6\,7\,8),\\
d&=(0\,2\,9\,3\,1)(4\,8\,7\,6\,5),\\
x&=(0\,1\,5\,9\,7)(2\,8\,6\,10\,4).
\end{split}
\]
In the [ATLAS of Finite Group Representations, \(M_{11}\), Standard generators](https://brauer.maths.qmul.ac.uk/Atlas/spor/M11/), the natural permutation generators on \(1,\ldots,11\) are
\[
a_0=(2\,10)(4\,11)(5\,7)(8\,9),\qquad
c_0=(1\,4\,3\,8)(2\,5\,6\,9).
\]
Subtract one from those addresses, and conjugate both resulting permutations by the actual zero-index image list
\[
                        p=(0,1,2,3,5,10,8,9,6,7,4)
\]
in image-list notation. The transported \(a,c\) satisfy
\[
                 a=xBBxDbx,\qquad c=xdbxDXb,
\]
where capital letters denote inverses and composition is rightmost-first. This puts the whole standard \(M_{11}\) copy in the witness image on the same eleven points.

## 2. Verify the reverse containment with the old address generators

Conversely, in those transported generators,
\[
          b=CaCacacaCacaCaca,\qquad
          d=acaCacaccacc,\qquad
          x=aCacaCaCaCac .
\]
Hence the two subgroups are literally equal. This is a direct permutation identification with the primary natural-generator data, not a group-name inference merely from order or transitivity.

A compact exact replay of all five word identities:

```js
const I=Array.from({length:11},(_,i)=>i);
const m=(u,v)=>v.map(i=>u[i]), inverse=u=>I.map(i=>u.indexOf(i));
const eq=(u,v)=>u.every((i,j)=>i===v[j]);
function cycle(...S){
  const u=I.slice();
  for(const c of S)for(let i=0;i<c.length;i++)u[c[i]]=c[(i+1)%c.length];
  return u;
}
const b=cycle([0,4,9,3,5],[1,2,6,7,8]);
const d=cycle([0,2,9,3,1],[4,8,7,6,5]);
const x=cycle([0,1,5,9,7],[2,8,6,10,4]);
const a0=cycle([1,9],[3,10],[4,6],[7,8]);
const c0=cycle([0,3,2,7],[1,4,5,8]);
const p=[0,1,2,3,5,10,8,9,6,7,4];
const a=m(m(p,a0),inverse(p)), c=m(m(p,c0),inverse(p));
const letters={b,d,x,a,c,B:inverse(b),D:inverse(d),X:inverse(x),C:inverse(c)};
const word=s=>[...s].reduce((u,v)=>m(u,letters[v]),I);
for(const [W,g] of [['xBBxDbx',a],['xdbxDXb',c],['CaCacacaCacaCaca',b],
                     ['acaCacaccacc',d],['aCacaCaCaCac',x]]) {
  if(!eq(word(W),g)) throw Error('word failed: '+W);
}
```