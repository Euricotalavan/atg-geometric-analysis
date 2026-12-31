# An actual simply connected reciprocal surgery on a classical hyperbolic diagonal forces a Chebyshev S-unit and a finite marked core-trace register

**Scope.** Let Z be an actual closed oriented hyperbolic integral homology sphere, G=π₁Z. Let J⊂Z be an actual knot, P its actual exterior, and (μ,λ) its meridian and preferred longitude. Suppose the actual reciprocal filling Q=P(μ+nλ), n a nonzero integer, is simply connected. No recognition of Q is assumed. Then the class g of the genuine J core in G is nontrivial, and for one fixed algebraic matrix model of the actual holonomy of Z, over a fixed number field F with a fixed finite bad-prime set S, the genuine holonomy trace t of g satisfies
\[
F_{|n|}(t)\in\mathcal O_{F,S}^{\times},\qquad
F_0(T)=0,\ F_1(T)=1,\ F_{m+1}(T)=T F_m(T)-F_{m-1}(T).
\]
Here \(F_m(T)=U_{m-1}(T/2)\) for m≥1, the standard monic Chebyshev recurrence. This condition holds for every positive divisor d of |n| as well. In particular, for each fixed integer |n|≥3 there are only finitely many possible traces, hence only finitely many possible free homotopy classes of actual cores of simply connected reciprocal surgeries on this FIXED Z. These claims apply to either actual hyperbolic diagonal of an actual marked mixed solid-torus double; they do not restrict arbitrary embedded isotope types in a fixed free homotopy class.

## 1. The actual common quotient, not an abstract knot-group substitution

The two actual fillings give, with the same actual peripheral words in π₁P,
\[
G=\pi_1P/\langle\!\langle\mu\rangle\!\rangle,\qquad
\pi_1Q=\pi_1P/\langle\!\langle\mu\lambda^n\rangle\!\rangle=1.
\]
The actual longitude λ maps in G to the class g of J, up to conjugacy and orientation. Indeed the meridian is killed by the actual attached solid torus, and the preferred longitude has intersection one with it and maps to a generator of the actual core. Taking the quotient by both actual slope relations gives
\[
G/\langle\!\langle g^n\rangle\!\rangle=1.
\]
In particular g≠1, since G is the infinite nontrivial group of an actual hyperbolic closed manifold. Any representation of G killing g^n is trivial. If d divides |n| then any representation killing g^d also kills g^n and is trivial. This is a *common quotient* assertion; Q is not identified with any arbitrary new quotient of the whole Z. On the genuine mixed bank D(s_k,s_l), the choice Z=D(s_k,s_k) and P=D(s_k,*) makes μ=s_k, λ=b and n=l−k by the real H₁ and cap marks, so the same proof applies to the original actual cap core in the equal diagonal. The other diagonal uses the opposite original surgery.

## 2. A fixed algebraic determinant-one holonomy model

Because Z is closed hyperbolic, it is aspherical and its actual fundamental group is torsionfree, cocompact in PSL₂(C). H²(G;Z/2)=H²(Z;Z/2)=0 from the IHS assumption; hence the central sign obstruction for lifting the actual PSL₂ holonomy to SL₂(C) vanishes. Choose one such actual lift (the ambiguity is Hom(G,Z/2)=0).

All its traces are algebraic numbers, forming a number field: the finite-covolume Kleinian trace-field theorem from rigidity is stated in the primary W. Neumann and A. Reid, *Arithmetic of hyperbolic manifolds*, §2.1, printed p. 276, https://www.math.columbia.edu/department/neumann/preprints/nrarith.pdf . We can make the actual matrix model algebraic directly. Choose a nontrivial loxodromic u in the actual group and diagonalize its matrix. Its two distinct reciprocal eigenvalues are algebraic by its algebraic trace. Choose an element v with both off-diagonal entries nonzero in this basis: otherwise every element is upper or lower triangular, and since the group is non-elementary it is neither entirely upper nor entirely lower triangular; multiplying a strictly upper and a strictly lower element then has both entries nonzero. The diagonal entries of v are determined by tr(v), tr(uv), using the distinct eigenvalues of u. A diagonal conjugation sets one nonzero off-diagonal entry of v to 1, and determinant one determines the other. All these entries are algebraic. For any chosen generator w of G its two diagonal entries similarly follow from tr(w), tr(uw). The two off-diagonal entries then solve the independent linear equations in tr(vw), tr(uvw) after subtracting known diagonal terms; independence follows from both off-diagonals of v being nonzero and distinct eigenvalues of u. Thus the actual geometric lift is conjugate to matrices in SL₂(F) for a single number field F containing the entries of our finite generating set. This is consistent with the classical finite-field reduction construction of Long–Reid, *Simple quotients of hyperbolic 3-manifold groups*, §2, printed p. 878, primary https://math.rice.edu/~ar99/simplequot.pdf . No geometry of unknown Q is used.

Choose a finite set S of nonzero prime ideals of F containing all denominator primes of these finitely many actual generator entries; enlarge S freely if useful. Their inverses have integral-polynomial entries because det=1. The actual representation therefore lies in SL₂(\(\mathcal O_{F,S}\)). For each p outside S reduce modulo p, then projectivize, obtaining a genuine homomorphism
\[
\rho_{\mathfrak p}:G\longrightarrow {\rm PSL}_2(\mathcal O_F/\mathfrak p).
\]
This is not asserted surjective.

## 3. At every good prime the projective reduction is nontrivial

This additional fact uses the actual IHS guard. G is perfect. Work in the complete discrete valuation ring \(\mathcal O_{\mathfrak p}\) at a good prime and its actual finite residue field of characteristic p. If the entire lifted image were scalar upon reduction, its projective image would lie in the kernel of
\[
{\rm PGL}_2(\mathcal O_{\mathfrak p})\longrightarrow {\rm PGL}_2(k_{\mathfrak p}).
\]
This kernel has the descending projective congruence filtration: representatives whose reductions modulo \(\mathfrak p^r\) are invertible scalar matrices. Every initial finite congruence quotient of the kernel is a finite p-group. Indeed after multiplying a representative by the inverse of a unit scalar, it has the form \(I+\varpi^r X\) at level r; the successive quotient is a quotient of the additive matrix group over the residue field, by \( (I+\varpi^r X)(I+\varpi^rY)\equiv I+\varpi^r(X+Y)\pmod{\varpi^{r+1}}\). The intersection over all levels consists precisely of scalar projective classes, since the off-diagonal entries vanish and diagonal difference vanishes in all powers of the maximal ideal. A perfect group has trivial image in every finite p-group, as every such group is solvable. Thus its projective image in the kernel itself would be trivial. This contradicts the faithful nontrivial actual hyperbolic holonomy. This argument also covers residue characteristic two. Therefore \(\rho_{\mathfrak p}\) is nontrivial at EVERY good prime, without any assumption about the reduction of a particular core element.

## 4. The integral matrix recurrence and exact S-unit condition

Let A be the actual lifted matrix of g and t=tr A∈\(\mathcal O_{F,S}\). Cayley–Hamilton in determinant one gives inductively
\[
A^m=F_m(t) A-F_{m-1}(t)I\qquad(m\ge 1).
\]
Since g is nontrivial in an actual torsionfree closed hyperbolic group, A has distinct eigenvalues λ,λ⁻¹ with |λ|>1 after choice; thus \(F_m(t)=(\lambda^m-\lambda^{-m})/(\lambda-\lambda^{-1})\ne0\). If any good prime divides \(F_d(t)\) for a divisor d≥1 of |n|, the displayed matrix reduces to a scalar. Its determinant remains one so that scalar is invertible. Hence the actual projective reduction kills g^d and g^n; it then factors through the trivial common quotient in §1. But §3 proves this same reduction is nontrivial. Contradiction. Therefore \(F_d(t)\) has valuation zero at every prime outside S, as asserted. This conclusion does not claim that all such S-unit traces are realized by actual surgeries. For example if 2 divides n then t itself is an S-unit; if 3 divides n then t²−1 is an S-unit; if 4 divides n then t(t²−2) is an S-unit and hence both t and t²−2 are units (all factors are S-integral). In particular these are actual signed holonomy obstructions on the marked core, not just abelianization.

## 5. Finiteness of actual trace possibilities at fixed |n|≥3

Fix m=|n|≥3. The monic integer polynomial F_m has degree m−1 and m−1 distinct roots \(2\cos(j\pi/m)\) for 1≤j≤m−1: substitute T=z+z⁻¹ into the above recurrence, and use the distinct real numbers for z=e^{ijπ/m}. Let L/F be one fixed number field splitting this polynomial. Enlarge the finite bad-prime set to S' in L containing primes over S and primes dividing one nonzero difference of two distinct chosen roots α,β. For a genuine allowed trace t, t is S'-integral, all roots are algebraic integers, and the product \(F_m(t)=\prod_j(t-\alpha_j)\) is an S'-unit. Each factor is S'-integral, so the absence of a positive valuation of the product outside S' implies each factor is an S'-unit. Hence
\[
x=(t-\alpha)/(\beta-\alpha),\qquad y=(\beta-t)/(\beta-\alpha)
\]
are S'-units and x+y=1. The Siegel–Mahler S-unit equation theorem gives finitely many such pairs. For an accessible primary research author's statement and quantitative theorem, J.-H. Evertse, *On equations in S-units and the Thue-Mahler equation*, Invent. Math. 75 (1984), 561–584, DOI 10.1007/BF01388644; his own exposition Theorem 4.1.1 in https://www.math.leidenuniv.nl/~evertsejh/dio2011-diophantineCh4.pdf pp. 1–2 states the finiteness theorem for any finitely generated multiplicative subgroup of a number field. Thus finitely many t are possible. 

A loxodromic determinant-one trace determines its pair of eigenvalues and hence its translation length \(2\log|\lambda|\) in the actual hyperbolic metric. Therefore the finitely many allowed traces give a length bound in the fixed closed hyperbolic Z. In a compact hyperbolic manifold the finitely many conjugacy classes of group elements of translation length bounded by a given constant may be seen directly: choose representatives with axis meeting a fixed compact fundamental domain, so their displacement of a fixed point is at most the bound plus twice that domain's diameter. Proper discontinuity leaves only finitely many group elements with bounded displacement. Thus the actual allowed cores have only finitely many free homotopy classes in Z. We do not infer finitely many isotopy classes of knots in any one such class, or any general forcing of a hyperbolic classical diagonal.

All sections are independent of modern three-dimensional Poincaré recognition. No paid API or public changes.