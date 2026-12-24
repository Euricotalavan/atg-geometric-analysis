# The three actual tetrahedral opposite marks have exact alternating quotients

Keep the real marked order-five four-sector quotient with a prescribed \(B\to A_4\) epimorphism. The [actual three tetrahedral ordered types](poincare-r03-an-actual-tetrahedral-opposite-quotient-excludes-the-order-five-four-sector-residue.md) determine the whole particular further quotient
\[
                     Q_T=(C_5*A_4)/\langle\!\langle xb x^2d\rangle\!\rangle
\]
as follows. The ordered mixed types of orders \(3,2\) or \(2,3\) give exactly \(A_5\). The equal-order type, where both orders are three and the actual \(C_3\) charges have the same sign, gives exactly \(\mathrm{PSL}_2(\mathbb F_{11})\). This calculates \(Q_T\), not the original group nor the unprojected two-slope quotient. In the equal-order case an actual integral homology-sphere original group is infinite, by the [finite-IHS order obstruction applied to this same order-660 witness](poincare-r03-the-actual-odd-order-five-action-inverts-the-two-opposite-sectors-and-excludes-finite-original-groups-in-the-noncyclic-finite-branch.md#2-two-exact-finite-noncyclic-rotation-tests-and-the-cyclic-exception); that finite-order implication does not require equivariance once the same signed tetrahedral pair is supplied.

## 1. The two genuine mixed types

If the order-two letter is first, reverse the whole directed relator and cyclically restart at \(x^{-1}\), so \(x^{-1},d^{-1},b^{-1}\) are the three new named generators. The exponent two remains in the second \(C_5\)-slot. Thus we can put the order-three letter first without an independent orientation change. The actual tetrahedral pair then has presentation \(b^3=d^2=(bd)^3=1\), by the spherical \((3,2,3)\) triangle presentation as in the old pair census. Eliminate \(d=(x b x^2)^{-1}\). Before imposing the old product relation \((bd)^3=1\), the presentation is the spherical \((5,3,2)\) group: \(x b x^2\) is conjugate to \(b x^3\) and \(x^3\) generates \(C_5\). Thus \(Q_T\) is a quotient of \(A_5\). The genuine mixed \(A_5\) permutation witnesses in the old tetrahedral screen satisfy the last relation and are nontrivial. Simplicity of \(A_5\) makes each mixed \(Q_T\) exactly \(A_5\).

## 2. The genuine same-charge type and the finite upper deduction

Here the original \(A_4\) pair has marked presentation \(b^3=d^3=(b^{-1}d)^2=1\), by the spherical \((3,3,2)\) presentation and the fact that the opposite same-sign \(C_3\) charges give a genuine nontrivial Klein-four difference. Put \(s=x^3\), so \(x=s^2,\ x^2=s^{-1}\), and \(r=bs\). Then \(b=rs^{-1}\). The actual sector relator is \(s^2 r s^{-2}d=1\), so \(d=s^2r^{-1}s^{-2}\). The element
\(b^{-1}d=s r^{-1}s^2r^{-1}s^{-2}\) is conjugate to \(r^{-1}s^2r^{-1}s^{-1}\). Thus the exact Tietze result, preserving these names, is
\[
       Q_T=\langle s,r\mid s^5,\ r^3,\ (rs^{-1})^3,\
                           (r^{-1}s^2r^{-1}s^{-1})^2\rangle .
\]

The following [Todd–Coxeter replay](https://doi.org/10.1017/S0013091500008221) proves an upper bound of \(132\) for the index of \(\langle s\rangle\). The letters are \(s,s^{-1},r,r^{-1}\) in this order. Each definition adds a state representing the *actual* adjacent right coset, whether or not that actual coset was already represented. Every one-gap scan deduces a true transition from the defining relator by comparing its known prefix and its backwards known suffix. The initial \(s\)-transition is the actual subgroup relation, and reverses are forced. The replay has no unidentified coincidences or guessed equalities. Since the closure on 132 states contains all transitions of all four letters, every actual coset is represented. The order of the presented group is therefore at most \(132\cdot5=660\).

```js
function tetraTable() {
 const inverse=[1,0,3,2];
 const words=[[0,0,0,0,0],[2,2,2],[2,1,2,1,2,1],[3,0,0,3,1,3,0,0,3,1]];
 const table=[Array(4).fill(-1)];
 function link(p,a,q) {
  if((table[p][a]>=0&&table[p][a]!==q)||(table[q][inverse[a]]>=0&&table[q][inverse[a]]!==p))
    throw Error('transition conflict');
  const changed=table[p][a]<0;
  table[p][a]=q;table[q][inverse[a]]=p;
  return changed;
 }
 link(0,0,0);
 function scan(base,w) {
  let lo=0,hi=w.length,p=base,q=base;
  while(lo<hi&&table[p][w[lo]]>=0)p=table[p][w[lo++]];
  while(lo<hi&&table[q][inverse[w[hi-1]]]>=0)q=table[q][inverse[w[--hi]]];
  if(lo===hi&&p!==q)throw Error('closed word conflict');
  return hi===lo+1&&link(p,w[lo],q);
 }
 while(true) {
  let changed;
  do {changed=false;for(let i=0;i<table.length;i++)for(const w of words)if(scan(i,w))changed=true;}while(changed);
  const p=table.findIndex(t=>t.includes(-1));
  if(p<0)break;
  const q=table.length,a=table[p].indexOf(-1);
  if(q>=132)throw Error('needs more cosets');
  table.push(Array(4).fill(-1));link(p,a,q);
 }
 if(table.length!==132)throw Error('wrong count');
 return table.length;
}
console.log(tetraTable()); // 132
```

In the same genuine signed type the old exact determinant-one matrices give an image containing the actual \(A_4\) of order twelve and \(x\) of order five. In addition the displayed word \(b x^{-1}d=\left(\begin{smallmatrix}8&1\\6&5\end{smallmatrix}\right)\) is nonscalar and has trace two in characteristic eleven, hence projective order eleven. These three divisibilities force the image to be all of \(\mathrm{PSL}_2(\mathbb F_{11})\), of order \(660\). The finite upper bound and this lower witness prove the exact isomorphism.
