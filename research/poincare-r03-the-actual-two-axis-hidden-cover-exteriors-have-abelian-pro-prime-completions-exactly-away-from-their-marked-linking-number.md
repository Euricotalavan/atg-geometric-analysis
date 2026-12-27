# The actual two-axis hidden-cover exteriors have abelian pro-prime completions exactly away from their marked linking number

**R628 — exact finite prime-group detection from genuine marked boundary lattices.** Retain all hypotheses and actual exteriors \(\widetilde L,L\) of [the marked meridian-lattice and cusp-index theorem](poincare-r03-the-actual-two-axis-abelian-hidden-cover-exterior-has-an-exact-meridian-lattice-cusp-index-and-longitudinal-pushforward-register.md). Thus their two actual torus boundaries each map injectively on first integral homology with index \(|\ell|>0\), both exteriors have first integral homology \(\mathbb Z^2\), and the actual upper oriented linking integer satisfies \(\gcd(\ell,|U|)=1\).

For either actual exterior \(E\), write \(\Gamma=\pi_1(E)\). For every prime \(p\) the following exact alternatives hold.

* If \(p\nmid\ell\), every finite \(p\)-group quotient of \(\Gamma\) is abelian. Its actual pro-\(p\) completion is canonically the pro-\(p\) completion of its integral abelianization \(\mathbb Z^2\), and inclusion of **either actual marked torus** induces an isomorphism of pro-\(p\) completions.
* If \(p\mid\ell\), there is an actual epimorphism of \(\Gamma\) onto the nonabelian group of order \(p^3\) given by the upper unitriangular \(3\times3\) matrices over \(\mathbb F_p\). In particular the actual pro-\(p\) completion is not abelian. For \(p=2\) this is the dihedral group of order eight.

Consequently \(\ell\)'s prime support is exactly the set of primes admitting nonabelian finite \(p\)-group quotients of either actual exterior. In particular at every prime of the genuine hidden deck group \(U\), both actual exterior pro-\(p\) completions are abelian and each marked torus identifies with the entire completion. If \(|\ell|=1\), **every nilpotent quotient** of either actual exterior group is abelian: all lower central quotients \(\Gamma/\gamma_j\Gamma\), \(j\ge2\), are precisely its integral abelianization. Neither equality of actual discrete groups nor residual nilpotence is claimed.

## 1. The actual peripheral generation at a coprime prime

Use either actual peripheral homomorphism \(i:\pi_1(T)\to\Gamma\). Its integral first homology matrix is injective of determinant \(\pm\ell\), by the genuine marked lattice theorem; its mod-\(p\) matrix is an isomorphism when \(p\nmid\ell\).

If a genuine quotient map \(\Gamma\twoheadrightarrow P\) has finite \(p\)-group target, consider the elementary abelian quotient \(P/\Phi(P)\), where \(\Phi(P)=P^p[P,P]\). It is an elementary abelian \(p\)-group and the map from \(\Gamma\) to it factors through \(H_1(E;\mathbb F_p)\). The mod-\(p\) isomorphism just proved implies that the actual image of \(i(\pi_1T)\) maps onto \(P/\Phi(P)\). To justify the finite generation criterion here, a proper subgroup of a finite \(p\)-group is contained in a maximal subgroup, every maximal subgroup is normal of index \(p\) (the usual finite \(p\)-group normalizer property), and every such subgroup contains \(P^p[P,P]\). A subgroup mapping onto \(P/\Phi(P)\) therefore cannot be proper. Hence \(P\) is the image of the genuine abelian torus group; it is abelian.

Every finite \(p\)-group quotient map of \(\Gamma\) now factors uniquely through its abelianization. Conversely every finite \(p\)-group quotient of that abelianization is a quotient of \(\Gamma\). The defining inverse systems of finite \(p\)-group quotients therefore coincide, giving \(\widehat\Gamma_p\simeq\mathbb Z_p^2\) canonically via the actual abelianization map. Under this identification the map \(\widehat{\pi_1T}_p\to\widehat\Gamma_p\) is the \(\mathbb Z_p\)-linear extension of the actual integer peripheral lattice map. Its determinant \(\pm\ell\) is a unit, so it is an isomorphism. This applies separately to both marked tori of both actual exteriors.

If \(|\ell|=1\) the same peripheral map is an integral homology isomorphism. For any surjective group homomorphism \(\Gamma\to N\) to a nilpotent group, the actual abelian torus image \(A\le N\) surjects onto \(N/[N,N]\), so \(N=A\gamma_2N\). Since \(A\) is abelian, reducing modulo \(\gamma_3N\) makes the latter product abelian: the image of \(\gamma_2N\) is central, and the image of \(A\) is abelian. Thus \(\gamma_2N=\gamma_3N\). Induction in the lower central series gives \(\gamma_2N=\gamma_jN\) for all \(j\ge2\); nilpotency gives \(\gamma_2N=1\). The lower central quotients of \(\Gamma\) themselves are nilpotent and abelian, hence equal its abelianization for every \(j\ge2\).

## 2. The converse from the actual cup product and a finite central lifting problem

Now suppose \(p\mid\ell\). We first check the ordinary two-torus-boundary topology, not an abstract group cohomology assumption. The genuine \(E\) is compact connected oriented with two torus boundary components, \(H_1(E;\mathbb Z)=\mathbb Z^2\), \(H_3(E)=0\), and \(\chi(E)=\chi(\partial E)/2=0\) by ordinary duality/doubling. Its \(H_2(E;\mathbb Z)\) is torsionfree (by Poincaré--Lefschetz duality it is \(H^1(E,\partial E;\mathbb Z)\)) of rank one. In the pair homology sequence
\[
 H_3(E,\partial E;\mathbb Z)=\mathbb Z\ \longrightarrow\
 H_2(\partial E;\mathbb Z)=\mathbb Z^2
 \ \longrightarrow\ H_2(E;\mathbb Z)
 \ \longrightarrow\ H_2(E,\partial E;\mathbb Z)=H^1(E;\mathbb Z)
\]
the first map sends a relative fundamental class to the sum of the two boundary-oriented fundamental classes. The image of the middle map therefore has rank one and quotient in \(H_2(E;\mathbb Z)\) torsionfree, by the injection of that quotient into \(H_2(E,\partial E;\mathbb Z)=\mathbb Z^2\). The quotient is zero. In particular each boundary torus fundamental class maps to a generator of \(H_2(E;\mathbb Z)\). Reduction modulo \(p\) preserves this fact because \(H_1(E;\mathbb Z)\) has no torsion. Thus for either actual torus \(T\) the restriction \(H^2(E;\mathbb F_p)\to H^2(T;\mathbb F_p)\) is injective.

The integral lattice determinant divisible by \(p\) implies that \(H^1(E;\mathbb F_p)\to H^1(T;\mathbb F_p)\) has rank at most one. The cup form of a torus on degree-one classes is alternating over every field, including \(\mathbb F_2\), as its degree-one generators are reduced integral circle classes with zero self-square. So every cup product of two degree-one classes from \(E\) restricts to zero on \(T\), and by the preceding injection every such cup product vanishes in \(H^2(E;\mathbb F_p)\).

For the actual group \(\Gamma=\pi_1(E)\), there is a classifying CW space \(K(\Gamma,1)\) obtained from a connected CW model of \(E\) by attaching cells of dimensions at least three to kill higher homotopy. The inclusion induces an isomorphism on degree-one cohomology and an injection \(H^2(\Gamma;\mathbb F_p)\to H^2(E;\mathbb F_p)\), by the relative cellular cochain groups in degrees at most two. By cup naturality it follows that the cup product of any two actual homomorphisms \(x,y:\Gamma\to\mathbb F_p\) vanishes in group cohomology, not merely in ordinary exterior cohomology.

Choose the actual independent characters \(x,y\) forming a basis of \(H^1(E;\mathbb F_p)\), so \((x,y):\Gamma\twoheadrightarrow\mathbb F_p^2\). Let \(\mathcal H_p\) be the finite group on triples \((a,b,c)\) with
\[
 (a,b,c)(a',b',c')=(a+a',b+b',c+c'+ab').
\]
The central extension class of its projection onto \(\mathbb F_p^2\) is represented by the explicit inhomogeneous \(2\)-cocycle \(((a,b),(a',b'))\mapsto ab'\), using the section \((a,b)\mapsto(a,b,0)\). Its pullback along \((x,y)\) is exactly the cup cocycle \(x(g)y(h)\). Since the latter vanishes as a group cohomology class, a \(1\)-cochain \(z:\Gamma\to\mathbb F_p\) can be chosen (taking the negative of a coboundary primitive) satisfying
\[
 z(gh)=z(g)+z(h)+x(g)y(h).
\]
Hence the map \(g\mapsto(x(g),y(g),z(g))\) is an actual homomorphism into \(\mathcal H_p\). Its image projects onto \(\mathbb F_p^2\). Two elements projecting to \((1,0),(0,1)\) have commutator \((0,0,1)\) (up to the harmless commutator-convention sign), generating the whole central kernel. Thus the map is surjective: for any triple, first choose an image with the given first two coordinates, then multiply by a suitable central image. This group has order \(p^3\) and that commutator is nonidentity, so it is nonabelian. When \(p=2\), the two lifts \((1,0,0),(0,1,0)\) are involutions with product of order four and generate the group, giving the standard dihedral order-eight presentation. It is an actual finite quotient of the exterior group. The defining inverse-limit pro-\(p\) completion maps onto every finite \(p\)-group quotient, so it cannot be abelian.

Both arguments use only the actual ordinary two-torus-boundary homology and their verified marked index. They do not require hyperbolicity or arbitrary asphericity of the exteriors, and make no assertion of standard-sphere recognition or existence of the hidden row. \(\square\)
