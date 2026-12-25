# The actual order-five Seifert opposite has a marked icosahedral divisibility screen

Keep the actual \(S\)-injected nonexceptional \(P(5,2)\) or \(P(5,3)\) residue with simply connected original and its [actual marked base triangle](poincare-r03-the-actual-order-five-seifert-residue-has-the-standard-marked-triangle-quotient-on-its-two-projected-generators.md). Denote the two actual old opposite generators by \(b,d\). In the projected base let \(B\) name whichever is the order-three entry in the short-relation theorem (a directed inverse has the same order), and \(D\) the other. Its full projected presentation is, for the actual integer \(j\ge6\),

\[
 B^3=U^2=(UB)^j=1,
\]

where either \(U=D^{\eta}\) (direct type), or \(U=B^\epsilon D^\eta\), \(\epsilon,\eta=\pm1\) (mixed type). Then the simply connected original is impossible in the direct type if \(3\mid j\), and in the same-sign mixed type \(\epsilon=\eta\) if \(3\mid j\) or \(5\mid j\). In these rows the actual common two-slope quotient surjects onto \(A_5\). No conclusion that the original is simply connected or that it exists is drawn when these divisibilities fail. In the direct type, the quotient of the common two-slope group obtained by killing the genuine ordinary fibre is **exactly** \(A_5\) when \(3\mid j\), and trivial otherwise. This last triviality refers only to the additional fibre-killed quotient.

## 1. The exact actual marked quotient and a finite witness

The [true common two-slope quotient](poincare-r03-the-actual-opposite-lid-common-two-slope-quotient-is-one-marked-length-four-relator-product.md) is
\[
 \Omega=(C_5*\pi_1(X_H))/\langle\!\langle a^q b a^{-1}d\rangle\!\rangle .
\]
Its quotient killing the genuine ordinary fibre of this specific \(X_H\) is obtained by imposing the full actual projected triangle presentation above on \(b,d\). It suffices to exhibit a homomorphism of this genuine fibre-killed quotient, not an extension of a chosen linear action across an unspecified Seifert fibre. When \(q=3\), replace \(a\) by \(a'=a^2\), \(b'\) by the old \(d\), and \(d'\) by the old \(b\). The new relator \(a'^2b'a'^{-1}d'\) is the very cyclic rotation \(a^{-1}da^3b\) of the old relator. This is an invertible change of the cyclic factor and only exchanges the two fixed marked opposite names. It preserves the allowed directed types. We may therefore verify the witnesses with \(q=2\).

Use zero-based lists of the images of \(0,1,2,3,4\) for permutations, multiplied as maps by composition. Fix \(a=[1,2,3,4,0]\). In the following exact rows the second column names the old generator which is \(B\); the last two columns are the actual values for \(b,d\), before choosing \(U\). Each assignment uses even permutations. In every row \(B\) has order three, the stipulated \(U\) has order two, \(UB\) has the stated order \(m\), and the actual old word \(a^2ba^{-1}d\) equals one. Thus if \(m\mid j\) all defining relations in the actual fibre-killed quotient hold.

| Type | \(B\) | \(m\) | \(b\) | \(d\) |
| --- | --- | ---: | --- | --- |
| direct | \(b\) | 3 | \([0,4,1,3,2]\) | \([4,2,1,3,0]\) |
| direct | \(d\) | 3 | \([0,2,1,4,3]\) | \([0,4,1,3,2]\) |
| same sign mixed | \(b\) | 3 | \([0,1,4,2,3]\) | \([0,3,1,2,4]\) |
| same sign mixed | \(d\) | 3 | \([0,1,4,2,3]\) | \([0,3,1,2,4]\) |
| same sign mixed | \(b\) | 5 | \([0,1,3,4,2]\) | \([3,4,1,2,0]\) |
| same sign mixed | \(d\) | 5 | \([1,4,0,2,3]\) | \([0,2,3,1,4]\) |

For direct \(U=D^\eta\), the two signs are immaterial. For mixed \(U=B^\epsilon D^\eta\), both same-sign choices have been retained and checked in the verifier below. If normalization of the order-three generator inverted it, the prior actual triangle presentation is unchanged, because \(UB^{-1}\) is conjugate to \((UB)^{-1}\) by \(U\). A change of the directed \(B\) for the mixed expression is equivalent to changing the displayed sign of that factor; we use the signs relative to the original old generators, not an independent later reorientation when testing whether they agree.

The image contains elements with orders \(5,3,2\), so its size is a multiple of \(30\). Its size divides \(60\) as a subgroup of \(A_5\); the order \(30\) possibility would be index two, contradictory to simplicity of \(A_5\). (The finite closure in the exact check also gives order \(60\) directly.) This proves a genuine quotient of the actual \(\Omega\), contrary to the actual simply connected original.

## 2. The additional fibre-killed group in the direct type

In this type reduce to \(q=2\) as above. Before imposing \((UB)^j\), if \(B=b\) then \(b^3=d^2=1\). The actual relator gives \(d^{-1}=a^2ba^{-1}\). Its square is \(a^2baba^{-1}=a(ab)^2a^{-1}\), so \(d^2=1\) is exactly \((ab)^2=1\). Eliminating \(d\) gives the ordinary spherical triangle presentation \(\langle a,b\mid a^5,b^3,(ab)^2\rangle=A_5\). If \(B=d\), then \(d^3=b^2=1\). The relation gives \(b=a^{-2}d^{-1}a\), whose square is one exactly when \(d^{-1}a^{-1}d^{-1}a^{-1}=1\), equivalently \((ad)^2=1\). This again yields the ordinary spherical triangle \(A_5\). Its geometric triangle classification is classical, or the order bound follows from the spherical \((2,3,5)\) reflection tessellation. The assignments in Section 1 already give surjections onto that \(60\)-element group, and show directly the element \(UB\) in each presentation has exact order three. When \(3\nmid j\), imposing \((UB)^j=1\) kills this nontrivial element and therefore kills all of the simple group. When \(3\mid j\) it imposes no new relation. This determines only the true fibre-killed quotient; without killing the fibre there may be additional nontrivial group.

## 3. Exact finite permutation replay

The following standalone body substitutes the listed images into the actual relation with the indicated generator positions, checks both signs in every allowed row, and verifies the exact finite closure.

~~~javascript
const I=[0,1,2,3,4],a=[1,2,3,4,0],key=x=>x.join("");
const m=(x,y)=>I.map(i=>x[y[i]]),inv=x=>I.map(i=>x.indexOf(i)),
  p=(x,k)=>{if(k<0)return p(inv(x),-k);let z=I;while(k--)z=m(z,x);return z;};
const ord=x=>{let z=I;for(let k=1;k<=60;k++){z=m(z,x);if(key(z)===key(I))return k;}throw Error("order");};
const even=x=>I.reduce((n,i)=>n+I.filter(j=>i<j&&x[i]>x[j]).length,0)%2===0;
const rows=[
 ["direct",0,3,[0,4,1,3,2],[4,2,1,3,0]],
 ["direct",1,3,[0,2,1,4,3],[0,4,1,3,2]],
 ["mixed",0,3,[0,1,4,2,3],[0,3,1,2,4]],
 ["mixed",1,3,[0,1,4,2,3],[0,3,1,2,4]],
 ["mixed",0,5,[0,1,3,4,2],[3,4,1,2,0]],
 ["mixed",1,5,[1,4,0,2,3],[0,2,3,1,4]]
];
if(ord(a)!==5||!even(a))throw Error("a");
const report=[];
for(const [type,major,n,b,d] of rows){
 const B=major?d:b,D=major?b:d;
 if(ord(B)!==3||!even(b)||!even(d)||key(m(m(m(p(a,2),b),inv(a)),d))!==key(I))throw Error("marked equation");
 for(const s of [-1,1]){
  const U=type==="direct"?p(D,s):m(p(B,s),p(D,s));
  if(ord(U)!==2||ord(m(U,B))!==n)throw Error("triangle");
 }
 const gens=[a,b,d,inv(a),inv(b),inv(d)],Q=[I],seen=new Set([key(I)]);
 for(let i=0;i<Q.length;i++)for(const x of gens){const y=m(Q[i],x),k=key(y);if(!seen.has(k)){seen.add(k);Q.push(y);}}
 if(Q.length!==60)throw Error("closure");
 report.push([type,major,n,Q.length]);
}
return report;
~~~
