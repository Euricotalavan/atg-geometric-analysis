# The actual winding-eight primitive cuff is excluded by prism torsion

Use the supplied primitive hyperbolic two-contact cuff in the original simply connected genus-two splitting of distance at least three. The actual winding \(q=|r|=8\) is impossible, without an upper assumption on the actual fibre genus. The previous \(q\le6\) exclusions and separately verified \(q=7\) closure would thus leave \(q\ge9\) in this specific branch, not in arbitrary Heegaard diagrams.

## 1. All possible degrees of the actual coherent Alexander polynomial

Keep the actual positive \(4q\)-surgery and normalization of the [Casson–Alexander formula](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md). Write \(p=|s|\) for the actual branch determinant, \(G\) for the genuine fibre genus, and \(n_1<\dots<n_k=G\) for the positive exponents of the [actual coherent instanton chain](poincare-r03-coherent-instanton-polynomials-exclude-the-actual-four-framed-cuff-and-rigidify-eight.md). Its normalized reciprocal coefficients are \((-1)^k\) at zero and \((-1)^{k-j}\) at each \(\pm n_j\). It has \(p\le 2k+1\) and \(k^2\le(5q^2-6q+4)/3\). The [actual primitive mixed-rim obstruction](poincare-r03-the-actual-mixed-klein-ribbon-rim-is-primitive-in-the-original-twisted-bank.md) gives \(G\ge q+2=10\). Thus \(k\le9\) and \(p\le19\).

The actual two odd family sizes \(m,n\) are positive, coprime, and sum to \(16\); their unordered possibilities are \(1,15;\ 3,13;\ 5,11;\ 7,9\). Their products modulo \(32\) are \(15,7,23,31\), respectively. The [actual marked Klein congruence](poincare-r03-the-actual-negative-arc-lifts-sharpen-the-klein-congruence-to-four-winding.md) gives \(p\equiv \pm mn\bmod32\). The [exact adjacent-determinant exclusion](poincare-r03-the-actual-primitive-hyperbolic-cuff-excludes-both-adjacent-determinants-and-winding-six.md) gives \(p\ne 2q\pm1\). Hence the only orders and physical unordered pairs are
\[
                  1:\{7,9\},\qquad 7:\{3,13\},\qquad 9:\{5,11\}.
\]

For these three orders the exact signed Casson identity reads
\[
 A:=\Delta_b''(1)/2
 =\frac{(4q-1)(2q-1)}{12}+\epsilon\bigl(p/4-2q\,s(p,q)\bigr),\quad \epsilon=\pm1.
\]
The sawtooth definition gives \(s(1,8)=s(9,8)=7/16\) and \(s(7,8)=-7/16\). The base term is \(155/4\), with correction brackets respectively \(-27/4,35/4,-19/4\) in order \(p=1,7,9\). Since \(A\) is integral, the orientation signs are \(+1,-1,+1\) and \(A=32,30,34\) respectively. Here the use for \(p=1\) is the explicit lens-space case of the same signed formula; the actual cable winding one does not imply a branch determinant different from one.

The case \(k=1\) has \(A=G^2\ge100\), so it is impossible even for \(p=1\). In all remaining cases \(k\ge\max(2,(p-1)/2)\). Pairing \(G^2\) with the preceding negative term of the alternating sum of squares, and then pairing the earlier terms, gives \(A\ge 2G-1\); all remaining paired differences (and an unpaired first square, if present) are positive. Thus all possible \(G\) are covered by \(10\le G\le16,15,17\) at \(p=1,7,9\), respectively. Check every increasing list in that finite range against
\[
 A=\sum_{j=1}^k(-1)^{k-j}n_j^2,\qquad
 p=\left|(-1)^k+2\sum_{j=1}^k(-1)^{k-j+n_j}\right|.
\]
The exact replay below finds precisely these lists:
\[
\begin{array}{c|l}
1&(6,7,9,10),\ (1,2,4,9,10),\ (2,4,5,9,10),\ (5,6,10,11),\ (2,3,4,10,11),\\[-2pt]
 &\quad(3,11,12),\ (4,5,11,12),\ (3,4,12,13),\ (2,3,13,14),\ (1,2,14,15),\ (1,15,16)\\
7&(3,10,11),\ (4,5,10,11),\ (2,3,12,13),\ (1,14,15)\\
9&(1,4,9,10),\ (7,8,9,10),\ (2,5,6,9,10),\ (5,6,11,12),\
(2,3,4,11,12),\ (3,4,13,14),\ (1,2,15,16).
\end{array}
\]
This uses an actual upper degree bound from the Casson identity, not a conjectural requirement that \(G\) be near \(q\).

## 2. An actual order-thirty-two character excludes every row

The actual alternative prism fibration and unshifted section basis are those in §1 of the cited Casson–Alexander theorem. The actual \(+32\)-filled manifold, up to orientation (which does not change absolute torsion), is the pants product with fibre \(h=x^2\) and sections \(a=x,\,a'=x^{-1}v^{-1},\,c=v\), with the three real meridians \(a^2=h,\,(a')^2=h^{-1},\,c^p h^8=1\). In the actual abelianization, \([v]\) has order dividing two and the last identity gives \(v=x^{16}\); \(x\) generates the cyclic homology of order \(32\). The first two core exponents are \(1,15\) because their section slopes pair once with their true filled meridians. A third core is \(c^\alpha h^\beta\), with \(p\beta-8\alpha=1\): use \((\alpha,\beta)=(0,1),(6,7),(1,1)\) for \(p=1,7,9\), respectively. The corresponding core exponents modulo \(32\) are \(2,14,18\); in the \(p=1\) lens case this decomposition still glues the real regular third solid torus. The fibre exponent is \(2\).

Use the primitive \(\zeta=e^{2\pi i/32}\) character of the old meridian of the actual knot exterior. The cap generator \(x\) then maps to \(\zeta^i\) for an odd unit \(i\bmod32\), as both marked generators generate the same true surgery homology. None of the actual core exponents \(1,15\) and \(2,14\) or \(18\), nor the fibre exponent \(2\), vanishes modulo \(32\); odd \(i\) preserves this, so the solid tori, their boundary tori, and the pants product are acyclic for this character. The same excision and product calculation as in [the exact winding-seven prism test, §2](poincare-r03-the-actual-winding-seven-primitive-cuff-has-one-alexander-polynomial-left-by-prism-torsion.md) applies verbatim: the pants vertex and its two spine edges supply absolute contribution \(|\zeta^{2i}-1|\), the three cores supply the inverses of their three factors, and the boundary tori have contribution one. On the actual knot side, [Kadokami Theorems 2.1 and 2.3, printed p. 827 / PDF p. 6](https://ir.library.osaka-u.ac.jp/repo/ouka/all/11351/1794ojm.pdf#page=6) give \(|\Delta_b(\zeta)|/|\zeta-1|^2\) for this marked integral surgery in an arbitrary integral homology sphere.

Set \(D_j(t)=2-t^j-t^{-j}\). The squared equality at the primitive root is
\[
     \Delta_b(t)^2 D_i(t)D_{15i}(t)D_{gi}(t)
                       =D_1(t)^2D_{2i}(t),\qquad g=2,14,\text{ or }18.
\]
Reduce the displayed identity in the integral quotient by the minimal polynomial \(\Phi_{32}(t)=t^{16}+1\), with \(t^{32}=1\); for all twenty-two lists and all odd units \(i\) the equality fails. The full-order character matters here: using only the order-sixteen characters would leave several determinant-one lists. Here is the full integer replay, including the signed Casson calculation and every admissible degree.
~~~javascript
const base = [
 [1,1,32,2,[[6,7,9,10],[1,2,4,9,10],[2,4,5,9,10],[5,6,10,11],
            [2,3,4,10,11],[3,11,12],[4,5,11,12],[3,4,12,13],
            [2,3,13,14],[1,2,14,15],[1,15,16]]],
 [7,-1,30,14,[[3,10,11],[4,5,10,11],[2,3,12,13],[1,14,15]]],
 [9,1,34,18,[[1,4,9,10],[7,8,9,10],[2,5,6,9,10],[5,6,11,12],
           [2,3,4,11,12],[3,4,13,14],[1,2,15,16]]]
];
const mod=(k,d)=>(k%d+d)%d;
const one=(e,c)=>{let f=Array(16).fill(0);let j=mod(e,32);f[j%16]=j<16?c:-c;return f;};
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const mul=(a,b)=>{
 let v=Array(16).fill(0);
 for(let i=0;i<16;i++)for(let j=0;j<16;j++)v[(i+j)%16]+=(i+j<16?1:-1)*a[i]*b[j];
 return v;
};
const D=j=>add(add(one(0,2),one(j,-1)),one(-j,-1));
const report=[];
for(const [p,eps,A,g,expected] of base){
 const q=8, den=12*q;
 let ded=0;for(let j=1;j<q;j++)ded+=(2*j-q)*(2*mod(p*j,q)-q);
 for(const e of [-1,1]){
   const num=q*(4*q-1)*(2*q-1)+3*e*p*q-6*e*ded;
   if(e===eps?num!==den*A:num%den===0)throw Error("Casson orientation");
 }
 const lists=[];
 for(let G=10;2*G-1<=A;G++)for(let k=Math.max(2,(p-1)/2);k<=Math.min(9,G);k++){
  function visit(pre){
   if(pre.length===k-1){
    const e=[...pre,G];let a=0,d=(-1)**k;
    for(let j=0;j<k;j++){const s=(-1)**(k-1-j);a+=s*e[j]**2;d+=2*s*(-1)**e[j];}
    if(a===A&&Math.abs(d)===p)lists.push(e);
    return;
   }
   for(let j=(pre.at(-1)??0)+1;j+(k-1-pre.length)<=G;j++)visit([...pre,j]);
  }
  visit([]);
 }
 if(JSON.stringify(lists)!==JSON.stringify(expected))throw Error("whole degree roster");
 let tests=0;
 for(const e of lists){
  let a=one(0,(-1)**e.length);
  for(let j=0;j<e.length;j++){
   let s=(-1)**(e.length-1-j);a=add(add(a,one(e[j],s)),one(-e[j],s));
  }
  for(let i=1;i<32;i+=2){
   tests++;
   const L=mul(mul(a,a),mul(mul(D(i),D(15*i)),D(g*i)));
   const R=mul(mul(D(1),D(1)),D(2*i));
   if(L.every((x,j)=>x===R[j]))throw Error("untested survivor");
  }
 }
 report.push([p,lists.length,tests]);
}
console.log(JSON.stringify(report));  // [[1,11,176],[7,4,64],[9,7,112]]
~~~

No simply connected primitive winding-eight member remains in the supplied marked branch. The conditional winding bound says nothing about when that branch is forced in an original splitting.
