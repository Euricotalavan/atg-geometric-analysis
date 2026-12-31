# Planar product multitwists of exceptional orders (2,2,n): a binary-dihedral central-fiber witness

Use the genuine planar product-multitwist comparison group and its signed unit elimination from
poincare-r03-seat3-R820-the-actual-product-multitwist-central-fiber-has-an-exact-abelian-order-and-an-elementary-planar-low-exception-triviality-test.md.
Suppose exactly three exceptional exponents (absolute value greater than one) occur, of magnitudes (2,2,n), n≥2, with arbitrary signs. All remaining exponents are ±1, with signed sum s (s=0 if there are none). Then the actual central comparison-group fiber t is nontrivial: it has an explicit surjective finite binary-dihedral representation sending it to an element of order two. This is a statement about the genuine planar comparison group; no exact order of t in the general group, no arbitrary source recognition.

After eliminating each unit generator \(b_i=t^{-k_i}\), the three exceptional generators occur in their original order with product \(t^s\), and satisfy \(t b_i^{k_i}=1\), t central. Cyclically rotate their product to put the exponent of magnitude n last. This is a valid consequence of the same marked relation: cyclically moving the first factor to the end conjugates the product, which is central, so its value is unchanged. (For n=2 any cyclic order works.) Name the resulting three generators x,y,z and signed exponents a,b,c with |a|=|b|=2, |c|=n. Thus the actual group presentation reduces to
\[
G=\langle t,x,y,z\mid t\ {\rm central},\ xyz=t^s,\ tx^a=ty^b=tz^c=1\rangle.
\]

In the unit quaternions put \(r=\exp(\pi i/n)\) and \(D_n^*=\langle r,j\rangle\). This genuine finite group has order 4n: its explicit elements are \(r^h,jr^h\), \(0≤h<2n\), which are distinct (the first family lies in the complex plane, the second in its orthogonal j-line plane), and closed under multiplication because \(r^n=j^2=-1\) and \(jrj^{-1}=r^{-1}\). Define
\[
t\longmapsto -1,\qquad x\longmapsto j,\qquad y\longmapsto(-1)^s j^{-1}r^{-1},\qquad z\longmapsto r.
\]
The images have central t, product xyz=(-1)^s=t^s, and \(x^2=y^2=z^n=-1\): for the middle image use \(j^{-1}r^{-1}j=r\), then \(j^{-2}=-1\). Since the inverse of −1 equals itself, every signed choice of a,b,c obeys exactly \(x^a=y^b=z^c=-1\), so all three t-power relations hold. The map is onto because x,z map to j,r. In particular the image of t has order two, so t is genuinely nontrivial before projection. For n=2 the target is Q8, with \(r=i\) and \(y=(-1)^{s+1}k\).

This central witness may be combined with a separately established actual maximal quotient-rank/free-product obstruction only when that theorem's precise page and field hypotheses hold. It does not assert that the abelian order of t equals its order in G.
