# A genuine Seifert homology-order-two rank-two manifold has the order-two lens or octahedral model

## 1. A marked order-two Seifert L-space test

Let \(Q\) be a closed connected oriented **supplied Seifert** rational homology sphere with \(H_1(Q;\mathbb Z)=C_2\) and \(\dim I^\#(Q)=2\). Then \(Q\) is the actual order-two lens space or has an actual spherical Seifert structure of cone orders \((2,3,4)\). In the latter case the genuine connected ordinary double cover \(Q_2\), given by the unique nonzero mod-two character, has \(|H_1(Q_2;\mathbb Z)|=3\). This uses the actual Seifert structure, not recognition from an integer rank or an abstract group.

A nonorientable base of genus \(r\) would give first Betti number \(r-1\): in the actual closed abelian presentation the crosscap conjugations kill \(2h\), the exceptional relations kill the cone sections rationally, and the remaining base relation is twice the sum of the crosscap generators. Thus \(r=1\) if the total space is a rational homology sphere. For \(r=1\) the square abelian relation block has determinant \(4\prod_i a_i\): its rows are \(2h=0\), \(a_i x_i+\beta_i h=0\) for the actual cone orders \(a_i\), and \(2x+\sum_i x_i=b h\) for the single crosscap \(x\). So this cannot give \(C_2\). An orientable base has rational genus zero by the analogous actual presentation (base handle generators freely survive rationally). Hence the actual base is \(S^2\), with orders \(a_1,\ldots,a_s\ge2\). At most two genuine cones gives two true solid tori and finite cyclic group in this homology case; we may assume \(s\ge3\).

Orient the supplied structure so it has negative rational Seifert Euler number; write the actual normalized data with \(0<\beta_i<a_i\), \(\gcd(\beta_i,a_i)=1\), and \(e=-b+\sum_i\beta_i/a_i<0\). Set \(A=\prod_i a_i\) and \(\mathcal L=\operatorname{lcm}_i(a_i)\). The actual abelian relation matrix gives \(A|e|=2\). Killing the genuine fibre \(h\) gives the base orbifold group, with abelianization
\[
 \Big(\bigoplus_i C_{a_i}\Big)/\langle(1,\dots,1)\rangle
\]
of order \(A/\mathcal L\). This is a quotient of \(C_2\).

Keep the all-odd possibility aside. If there is an even order there must be at least two: if exactly one were even, the corresponding term of \(A e=-Ab+\sum_i\beta_i A/a_i\) would be odd while all others are even. In this case \(A/\mathcal L\mid 2\) implies exactly two even orders, their gcd is two, and each other order is coprime to every other order including both even ones. In particular \(A=2\mathcal L\) and
\[
             b\mathcal L-\sum_i\beta_i\mathcal L/a_i=1.       \tag{1}
\]
If both even orders were twice odd, exactly their two terms on the left of (1) would be odd (the corresponding \(\beta_i\) are odd), contradicting the odd right side. Thus exactly one is divisible by four, while the other is twice odd.

## 2. The precise negative graded increment and the actual application

The supplied \(Q\) is an instanton L-space because its framed rank is two. By [Alfieri--Baldwin--Dai--Sivek, Corollaries 1.2–1.3, PDF physical p. 2](https://arxiv.org/pdf/2010.03800#page=2) its actual base-\(S^2\) Seifert plumbing gives a Heegaard Floer L-space over \(\mathbb C\). Use [Némethi, *On the Ozsváth--Szabó invariant of negative definite plumbed 3-manifolds*, §§11.12–11.14, printed pp. 1037–1038](https://msp.org/gt/2005/9-2/gt-v9-n2-p08-p.pdf#page=47) for the actual normalized, negative-definite base-\(S^2\) graph. In the canonical Spin-c class the genuine graded-root increments are
\[
       \delta(n)=\tau(n+1)-\tau(n)
        =1+bn-\sum_i\lceil n\beta_i/a_i\rceil,\qquad \tau(0)=0.
\]
These increments must all be nonnegative for an L-space. Indeed \(\delta(0)=1\), and the formula gives eventual positive increments since \(-e>0\). If \(D=\sum_{n\ge0}\max(0,-\delta(n))>0\), then every \(\tau(n)\) for \(n\ge1\) is at least \(1-D\), and \(\tau(0)=0\) also satisfies this bound. Némethi's [Corollary 3.7, printed p. 1003](https://msp.org/gt/2005/9-2/gt-v9-n2-p08-p.pdf#page=13) therefore gives canonical reduced rank \(\min\tau+D\ge1\); the graded-root computation works over \(\mathbb C\) as well. This contradicts the actual L-space.

First rule out the all-odd case at \(s\ge3\). Here \(A/\mathcal L=1\), all orders are pairwise coprime, and \(-e=2/A\). Thus \(\delta(1)=1+b-s\) and \(\delta(A-1)=3-b\), forcing \(s=3\) or 4 by nonnegativity. If \(s=3\), put \(n_0=(A-\sum_i A/a_i)/2>0\); three distinct pairwise coprime odd orders at least three give sum of reciprocals less than one. If \(s=4\), put \(n_0=A-(\sum_i A/a_i)/2>0\); now the sum of reciprocals is at most \(4/3<2\). In both cases these are integers by parity. The actual equation \(bA-\sum_i\beta_i A/a_i=2\) shows \(n_0\beta_i\equiv1\pmod{a_i}\) for each \(i\), by reducing \(2n_0\) modulo \(a_i\) and using that two is invertible. Thus all fractional parts of \(n_0\beta_i/a_i\) are \(1/a_i\), and its increment is
\[
 \delta(n_0)=1+\frac{2n_0}{A}-s+\sum_i\frac1{a_i}=-1
\]
in either case. This contradicts the actual L-space.

In the two-even case \(\delta(1)=1+b-s\), while \(\delta(\mathcal L-1)=2-b\) by (1), since \(\lceil(\mathcal L-1)\beta_i/a_i\rceil=\mathcal L\beta_i/a_i\). Nonnegativity forces \(s=3\), \(b=2\) after our \(s\ge3\) reduction. Call the orders \(a,b',c\) with \(4\mid a\), \(b'\equiv2\bmod4\), \(c\) odd. (The separate base integer remains \(b=2\).) The Euclidean sphere triples cannot occur: \((3,3,3)\) has no even orders, \((2,4,4)\) has three, and \((2,3,6)\) has both even orders twice odd. If the base orbifold is spherical, its group is finite and the actual central fibre cannot be infinite (transfer to an infinite central cyclic subgroup of finite index would give a nonzero rational first homology class). The only spherical triple with the required even-order marks is \((a,b',c)=(4,2,3)\). The negative-\(e\) normalization forces \(b=2\), with ordered numerators \(1,2,3\) at orders \(2,3,4\): the determinant equation is \(48-(12+8\beta_3+6\beta_4)=2\). Thus the actual circle-product and meridian markings give the usual octahedral Seifert model up to reversing orientation, not just an abstract group designation.

It remains to rule out a negative Euler triangle. Put
\[
             n_0=\mathcal L-\mathcal L/a-\mathcal L/b'-\mathcal L/c>0 .
\]
Reducing (1) modulo \(a/2,b'/2,c\) yields, respectively, the true residues \(n_0\beta_a\equiv1\pmod{a/2},\ n_0\beta_{b'}\equiv1\pmod{b'/2},\ n_0\beta_c\equiv1\pmod c\). This uses \(a/2\) and \(b'/2\) coprime to each other and to \(c\), since \(A=2\mathcal L\). The first makes \(n_0\) odd since \(a/2\) is even; the residue modulo \(b'\) is consequently \(1\), not \(1+b'/2\), because \(\beta_{b'}\) is odd. The residue modulo \(c\) is also exactly \(1\). The only possibilities modulo \(a\) are \(1\) and \(1+a/2\). All are nonzero and the displayed increment becomes
\[
 1+\frac{n_0}{\mathcal L}-3+\frac1a+\frac1{b'}+\frac1c+
   \begin{cases}0,&n_0\beta_a\equiv1\pmod a,\\[2pt]1/2,&n_0\beta_a\equiv1+a/2\pmod a.\end{cases}
\]
Its value before the additional term is \(-1\), so integrality excludes the second option. Thus \(\delta(n_0)=-1\), contradicting the actual L-space. This excludes the last nonspherical case.

It remains to read the actual double cover of the possible spherical triple. The mod-two character kills the genuine regular fibre \(h\) by either even cone relation, kills the odd cone section and is nonzero on both even sections by the actual base relation. Thus the ordinary cover is the pullback over the connected degree-two cover of the genuine sphere orbifold, branched as a surface over the two marked even cones only. Its base is a sphere, with orders \(a/2,b'/2,c,c\) (order one is ordinary), and its actual rational Euler number is \(2e\). These data follow by restriction on each genuine punctured-base circle product and meridian cap, with multiplicity given by the actual base covering. In particular
\[
       |H_1(Q_2;\mathbb Z)|=(a/2)(b'/2)c^2\,2|e|=c=3 .
\]
For a direct peripheral check of the same determinant, use actual cone generators \(x,y,z\) in that order, \(x,y\) odd for the cover and \(z,h\) even. Eliminate \(y=x^{-1}h^{-b}z^{-1}\). The true transversal \(\{1,x\}\) gives generators \(h,U=x^2,Z=z,Z'=xzx^{-1}\) for its kernel. The abelianized relations are
\[
 (a/2)U+\beta_a h=0,\quad cZ+\beta_c h=cZ'+\beta_c h=0,\quad
 (b'/2)(-U-Z-Z'-2b h)+\beta_{b'}h=0 .
\]
Here the square of \(y\) abelianizes to \(-U-Z-Z'-2b h\); the two rewrites are equal because conjugation by \(x\) fixes \(h,U\) and swaps \(Z,Z'\). The other rewritten relations are exactly the first three and the two centrality identifications already used. Elimination gives absolute determinant \((a/2)c^2 b'|e|=c\), as on the actual cover.

For the genuine higher-genus charge-two pants branch, retain the actual comparator \(L=X(f)\), whose actual framed rank is two and \(H_1=C_2\) by the [marked finite-recipient classifier](poincare-r03-a-finite-recipient-at-an-actual-rank-one-genus-three-cuff-leaves-only-two-seifert-cycle-possibilities.md). Its real connected ordinary double cover has first-homology order \(2g+1\ge5\) by the [actual marked double-cover theorem](poincare-r03-the-actual-charge-two-comparator-has-a-marked-generalized-dihedral-quotient-from-its-double-cover.md). If the actual \(L\) were Seifert, its true ordinary double cover would have homology order one in the order-two lens case or three in the actual spherical case. Both contradict the supplied order \(2g+1\ge5\). Thus the higher-genus actual comparison filling itself is not Seifert fibred. No classification of unknown arbitrary closed finite-group manifolds, and no torus-avoidance statement about an old restoring core, enters this argument.