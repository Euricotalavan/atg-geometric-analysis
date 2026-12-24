# Every actual homology-sphere cap of zero surgery on a simply connected original is simply connected

Let M be an oriented integral homology three-sphere, c an actual knot, and Z its preferred-zero surgery. Suppose a genuine separating sphere gives Z=Y#Q where Y is an integral homology sphere. If π₁(M)=1, then π₁(Y)=1. More generally, if π₁(M) is finite, every actual prime factor of Y has finite fundamental group and the product of those group orders divides |π₁(M)|. In the simply connected case there is no inference yet that Y is a standard sphere.

## 1. The true two-slope quotient and one unimodular equation

On the same actual knot exterior E take its genuine meridian μ and preferred longitude λ. They are distance one. With basepoint accesses fixed, the true new core J of Z=E(λ) is the image of μ up to conjugacy and inversion. Thus the common quotient obtained by adding both genuine slopes is
```
π₁(M)/<< image of λ >> = π₁(E)/<< μ,λ >> = π₁(Z)/<< J >> .
```
The genuine van Kampen decomposition is π₁(Z)=π₁(Y)*π₁(Q). The core J generates H₁(Z)=Z (the old meridian survives the true longitude filling). Since H₁(Y)=0, projecting to H₁(Q)=Z gives ±1. In particular for any actual factor group G of the true prime connected sum of Y, project π₁(Z) onto G*⟨t⟩ by killing the other Y factors and using the abelianization of Q. The image w of the real word J has t-exponent ±1; replace w by its inverse if necessary. The actual quotient displayed above therefore surjects onto
```
H_G = (G*⟨t⟩)/<< w >> .
```
Thus H_G is a quotient of the actual π₁(M). This uses only the old cusp and genuine sphere accesses; no arc position or chosen group representative for a synthetic surgery is used.

## 2. Rule out each infinite prime and retain the finite orders

Use the actual Kneser–Milnor prime decomposition of Y and van Kampen. Each prime factor is again an integral homology sphere, so is irreducible: an embedded sphere separates by integral H₂=0, and primeness then makes one capped side a standard sphere with a ball complement. See [prime decomposition, Hatcher §1.1, Proposition 1.4 and Theorem 1.5](https://pi.math.cornell.edu/~hatcher/3M/3M.pdf#page=6). A prime with infinite group is aspherical by the orientable Sphere Theorem, [Hatcher §3.1, Corollary 3.9(a)](https://pi.math.cornell.edu/~hatcher/3M/3M.pdf#page=52). Its group G is therefore torsion-free: otherwise a subgroup of prime order would have a three-dimensional K(C_p,1) from the corresponding cover, contrary to its nonzero integral cohomology in arbitrarily high even degrees (the cyclic periodic resolution). This does not use a classification or irreducibility of the universal covering manifold.

For a torsion-free G with exponent-one w, Klyachko's unimodular relative Freiheitssatz states that the natural G→H_G is injective. See the [original 1993 theorem](https://doi.org/10.1080/00927879308824692) and the author's [precise restatement before Theorem 2, PDF 1](https://arxiv.org/pdf/math/0510582#page=1). The hypothesis is on the actual coefficient group G and the exponent sum of this one extra generator; we do not use a multivariable version. An infinite prime group would make H_G infinite, contradicting finiteness of the original group.

For all remaining finite prime factors G_i, use their faithful regular unitary representations into separate U(|G_i|) coordinates of the compact connected Lie group L=∏_i U(|G_i|). This gives a fixed map of π₁(Y) into L whose image is the product of the indicated finite groups: each old factor acts in its own coordinate. Extend onto π₁(Z) by abelianizing π₁(Q) and sending its generator to a variable U∈L. The actual J evaluation is a product of fixed coefficients and powers of U, with sum of exponents ±1. Joining each fixed coefficient to the identity in L homotopes this map to identity or inversion. These are diffeomorphisms of the closed connected oriented Lie group, hence have degree ±1, making the evaluation onto. Choose a solution killing J. The resulting map of the genuine common quotient induces a representation of π₁(M) whose image contains the product ∏_i G_i. Its order divides |π₁(M)| in the finite branch. At order one all actual prime groups of Y are trivial, and van Kampen gives π₁(Y)=1. No identification of any simply connected cap has been substituted for this algebraic conclusion.
