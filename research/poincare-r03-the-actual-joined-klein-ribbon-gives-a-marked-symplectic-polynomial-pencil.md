# The actual joined Klein ribbon gives a marked symplectic polynomial pencil

Use the supplied genus-two primitive hyperbolic cuff, actual oriented fibre \(Q\) of genus \(G\), and genuine odd negative Klein–fibre families of sizes \(m,n\), \(m+n=2q\). Suppose the two pure rims are joined in one true complementary component (the mixed rim is separate). On the actual capped-fibre homology let \(F\) be the monodromy. Put
\[
 S_h(t)=1-t+\cdots+t^{h-1},\qquad
 L_h(t)=t-t^2+\cdots+t^{h-2}\quad(h\ge3\text{ odd}),\qquad L_1=0.
\]
There are integral polynomials \(P,H\) of degrees \(\deg P=2(G-q+1)\), \(\deg H\le2(G-q+1)-1\), with \(H(0)=0\), such that
\[
 \det(tI-F)=S_mS_nP+(L_mS_n+L_nS_m)H.
\]
Here \(P\) is the characteristic polynomial of the actual projected symplectic block, hence monic and reciprocal. In the simply connected winding-seven residual this forces the actual family sizes to be \(5,9\). This is not a realization or an exclusion of that residual.

## 1. Actual integral splitting and the rank-one off-diagonal terms

Use the oriented capped-fibre cores \(a_i,b_j\) obtained from the two actual families. Closing their arcs in the cap gives the signed form of the [real quadrilateral calculation](poincare-r03-the-actual-even-even-klein-fibre-ribbon-cannot-realize-equal-winding-and-fibre-genus.md): the entry for \(i<j\) in either block is \(+1\), and distinct blocks pair to zero. This computation is local to the real chords and does not require the entire capped fibre to be their neighbourhood. The [actual joined-rim Mayer–Vietoris calculation](poincare-r03-the-two-actual-negative-klein-fibre-families-have-coprime-sizes.md) gives exactly the kernel relation \(R_A+R_B=0\), where \(R_A=\sum_{i=1}^m(-1)^{i-1}a_i\) and \(R_B=\sum_{j=1}^n(-1)^{j-1}b_j\). Thus the first \(m-1,n-1\) classes are independent. Let \(W\) be their true integral span. Its two even-rank skew blocks are unimodular: the Pfaffian of the matrix with every upper entry \(1\) is \(1\) by first-row expansion (the signs sum to \(1\), and all minors have the same form); the empty block has the same convention. The full capped-fibre lattice therefore splits integrally and orthogonally as \(W\oplus U\), \(U=W^\perp\), since every ambient vector's pairing against \(W\) is realized by a unique integral element of the unimodular \(W\). Both summands are symplectic and \(\operatorname{rank}U=2(G-q+1)\). Write \(R=R_A=-R_B\), in \(U\) since each alternating sum lies in the radical of its odd ribbon block.

The actual strip equations give \(F a_i=a_{i+1}\) for \(i<m\) and \(F b_j=b_{j+1}\) for \(j<n\). Split these images using
\[
 a_m=R-\sum_{i<m}(-1)^{i-1}a_i,\qquad
 b_n=-R-\sum_{j<n}(-1)^{j-1}b_j .
\]
Then the \(W\)-block of \(F|_W\) is the sum \(T\) of the two separate shift companions of \(S_m,S_n\) on the shortened blocks. The \(U\)-block is \(R\ell\), where \(\ell\) is the last coordinate of the first shortened block minus the last coordinate of the second, omitting empty blocks. Because \(R\) is isotropic and orthogonal to \(W\), the symplectic pairings of \(F\)-images from \(W\) are exactly the pairings of their \(T\)-images. Thus \(T\) is symplectic.

For \(u\in U\) write \(Fu=Cu+Du\) with \(Cu\in W,\ Du\in U\), and put \(\varphi(z)=\omega(z,R)\) on \(U\). For \(w\in W\), preservation of \(\omega(u,w)=0\) gives
\[
       0=\omega(Cu,Tw)+\varphi(Du)\ell(w).
\]
There is a unique integral \(c\in W\) with \(\omega(c,Tw)=-\ell(w)\), so \(C=c\varphi D\) has rank at most one. Its contribution to the pairing between any two \(F\)-images from \(U\) vanishes. Thus \(D\) is symplectic on \(U\) as an integral map. The splitting and all the blocks come from the actual fibre, not from a prescribed comparison monodromy.

## 2. Characteristic identity and actual winding seven

In a nonempty shortened block of size \(h-1\) with basis \(z_1,\dots,z_{h-1}\), the condition defining \(c\) makes its component minus \(z_2-z_3+\cdots+z_{h-1}\) for the first block and plus that vector for the second. Indeed the alternating vector pairs zero against \(z_2,\dots,z_{h-1}\) and \(+1\) against \(Tz_{h-1}=-z_1+z_2-\cdots+z_{h-1}\). The last row of the resolvent \((tI-T)^{-1}\) on the block is \((1,t,\dots,t^{h-2})/S_h(t)\): multiplying by \(tI-T\) makes the earlier columns zero and the last \(1\). Thus
\[
 \ell(tI-T)^{-1}c=-L_m/S_m-L_n/S_n.
\]
Over \(\mathbb Q(t)\), the Schur complement of \(tI-T\) in \(tI-F\) is \(tI-D-R\ell(tI-T)^{-1}c\varphi D\). The rank-one determinant identity now gives the indicated pencil, where
\[
 P(t)=\det(tI-D),\qquad H(t)=\varphi D\,\operatorname{adj}(tI-D)R.
\]
In particular \(H(0)=0\), because \(D\operatorname{adj}(-D)=-\det(-D)I\) and \(\varphi(R)=0\). This is an integral polynomial identity with the stated degree bounds.

For \(q=7\) the [actual prism torsion roster](poincare-r03-the-actual-winding-seven-primitive-cuff-has-one-alexander-polynomial-left-by-prism-torsion.md) gives \(p=11,G=9\) and exponents \((2,3,4,5,8,9)\). The characteristic polynomial is \(t^9\Delta_b(t)\) since both sides are monic with this normalization. The permitted odd coprime sizes sum to \(14\), hence are \((1,13),(3,11),(5,9)\) up to exchange. Separate pure rims would force \(mn\mid11\) by the [actual coprime family theorem](poincare-r03-the-two-actual-negative-klein-fibre-families-have-coprime-sizes.md), impossible for all three. Thus the joined pencil applies with \(\deg P=6,\deg H\le5,H(0)=0\). Coefficient comparison over \(\mathbb F_2\) across all polynomials of these bounds has column rank \(12\) in all three cases and is inconsistent for the first two. For \(5,9\) the unique rational solution is integral:
\[
               P=1+t+t^2-t^3+t^4+t^5+t^6,\qquad H=-t-t^5 .
\]
The following exact check performs both inconsistent comparisons and the rank tests, and multiplies the surviving pair back over the integers. Rank \(12\) mod two certifies rational column independence, hence uniqueness. No realization of the surviving coefficient pair by genuine original banks is asserted.

```js
const S=h=>Array.from({length:h},(_,j)=>(-1)**j);
const L=h=>Array.from({length:Math.max(1,h-1)},(_,j)=>j===0?0:(-1)**(j-1));
function mul(a,b){
  const c=Array(a.length+b.length-1).fill(0);
  for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];
  return c;
}
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0)+(b[i]??0));
const target=Array(19).fill(0),e=[2,3,4,5,8,9];
target[9]=1;
e.forEach((j,i)=>target[9-j]=target[9+j]=(-1)**(e.length-1-i));
const report=[];
for(const [m,n] of [[1,13],[3,11],[5,9]]){
  const a=mul(S(m),S(n)),b=add(mul(L(m),S(n)),mul(L(n),S(m)));
  const rows=target.map((v,i)=>[...Array.from({length:7},(_,j)=>a[i-j]??0),...Array.from({length:5},(_,j)=>b[i-j-1]??0),v].map(w=>w&1));
  let k=0;
  for(let j=0;j<12;j++){
    const h=rows.findIndex((r,i)=>i>=k&&r[j]);
    if(h<0)continue;
    [rows[h],rows[k]]=[rows[k],rows[h]];
    for(let i=0;i<rows.length;i++)if(i!==k&&rows[i][j])rows[i]=rows[i].map((v,l)=>v^rows[k][l]);
    k++;
  }
  const bad=rows.some(r=>r[12]&&r.slice(0,12).every(v=>v===0));
  if(k!==12||bad!==(m!==5))throw Error("mod-two roster");
  if(!bad){
    const P=[1,1,1,-1,1,1,1],H=[0,-1,0,0,0,-1];
    const z=add(mul(a,P),mul(b,H));
    if(target.length!==z.length||!target.every((v,i)=>v===z[i]))throw Error("exact lift");
  }
  report.push([m,n,k,bad]);
}
return report;
```
