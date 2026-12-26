# The actual hyperbolic regular threefold closure has three noncommensurable inertia cores and an exact orbifold centralizer

**R574 — a genuine marked finite-extension obstruction, without an equivariant metric assumption.** Supply an actual connected simple irregular degree-three branched knot covering \(Q\to S^3\) of the independently known sphere, its actual regular degree-six closure \(N\), and suppose this closed \(N\) is supplied hyperbolic. Keep \(W=N/A_3\), the actual double branch of the base knot, and let \(E=\pi_1^{\rm orb}(S^3,K;2)\), \(\Gamma=\pi_1N\), and \(G=\pi_1W\); thus \(\Gamma\triangleleft G\triangleleft E\) with \(E/\Gamma=S_3\) and \(G/\Gamma=A_3\). Orient the three genuine inertia circles \(F_i\) by their degree-one maps to the oriented base knot. Denote their marked nontrivial loop elements in \(\Gamma\), with actual basing paths, by \(x_i\).

Then the three actual unoriented inertia-core cyclic subgroups are pairwise noncommensurable up to conjugacy in \(\Gamma\): no nonzero power from one is conjugate in \(\Gamma\) to a nonzero power from another. For any one marked \(x=x_i\), there is a genuine order-two lift \(t\in E\) of its stabilizing transposition with
\[
 {\rm Comm}_E(\langle x\rangle)
 = C_E(x)
 = \langle x\rangle\times\langle t\rangle,
 \qquad
 {\rm Comm}_G(\langle x\rangle)
 = C_G(x)
 =\langle x\rangle.
\]
Here the commensurator means those conjugations with infinite intersection of the two actual cyclic subgroups. This also characterizes the real branch core in \(W\) as primitive and not conjugate to its inverse, even in the larger \(E\). We do not assume that any of the actual \(S_3\) deck transformations act isometrically on the supplied metric, or that the supplied hyperbolic case always occurs.

## 1. Actual local torsion and the centralizer

The [actual covering and regular closure](poincare-r03-a-genuine-simple-threefold-cover-of-the-known-sphere-over-a-nonstandard-prime-homology-sphere-cannot-have-a-local-pseudobranch.md) supply the manifold covering of the knot orbifold, not just an extension presented by generators. Its true universal orbifold cover is the ordinary universal cover of \(N\), hence contractible. The deck group \(E\) acts properly on it with every actual point stabilizer either identity or one of the genuine order-two inertia groups. By the classical mod-three Smith fixed-set theorem [Edmonds, Theorem 3.3.1, printed p.274, physical p.5](https://topology.nipissingu.ca/tp/reprints/v40/tp40023.pdf#page=5), a finite cyclic group of order three acting on this contractible manifold would have a fixed point. Consequently \(E\) has no element of order three. This step refers to the actual branched covering action; there is no assumption that a general finite extension of a hyperbolic group has this property.

The [actual signed annulus and primitive inertia theorem, §§2–3](poincare-r03-an-actual-simple-threefold-cover-with-hyperbolic-regular-closure-forces-at-least-four-pseudobranch-disk-contacts.md) supplies \(x\ne1\), infinite order and primitive in \(\Gamma\). At the chosen actual point of its fixed circle, lift the stabilizing transposition to the true universal cover fixing a point over it. Its lift \(t\) has order two, and it centralizes \(x\): the transposition fixes this whole actual circle pointwise, so the lift fixing the chosen basepoint induces the based automorphism fixing its generator. Both are elements of \(E\) under its actual universal-cover action.

For any integer \(n\ne0\), put \(C=C_E(x^n)\). Since the actual manifold group is a torsion-free discrete cocompact hyperbolic lattice, the centralizer of the loxodromic \(x^n\) in \(\Gamma\) is infinite cyclic, and primitivity of \(x\) makes it exactly \(\langle x\rangle\). Thus \(C\cap\Gamma=\langle x\rangle\). Also every element of \(C\) centralizes \(x\): conjugation by it takes \(x\) into \(\Gamma\); its \(n\)-th power is \(x^n\), hence it lies in the just-computed cyclic centralizer and equals \(x\). This proves \(C_E(x^n)=C_E(x)\).

Write \(A=\langle x\rangle\), central in \(C\), and let \(r=[C:A]\le6\). Here is an elementary torsion test for this specific extension. Choose one representative \(u_j\) for each of the actual \(r\) cosets. For \(c\in C\) write
\[
        c u_j = u_{\sigma_c(j)}x^{k_j(c)},\qquad
        \ell(c)=\sum_{j=1}^r k_j(c).
\]
The integer exponents are uniquely defined and the permutation multiplication shows \(\ell\) is a homomorphism, with \(\ell(x)=r\ne0\). Its kernel meets \(A\) trivially and therefore injects into the finite quotient \(C/A\). In particular \(\ker\ell\) is finite, and every torsion element of \(C\) lies in it.

The image of \(C\) in the actual \(S_3\) contains the stabilizing transposition \(\bar t\). If it were any larger subgroup, it would be all of \(S_3\). Choose \(c\in C\) whose image conjugates \(\bar t\) to a different transposition. Then \(t'=ctc^{-1}\) and \(t\) are involutions in the finite subgroup \(\ker\ell\), so \(tt'\) has finite order; its image in \(S_3\) has order three. Its finite order is therefore divisible by three, and a power would give an element of order three in \(E\), already excluded by actual Smith. Thus the image is precisely \(\langle\bar t\rangle\). Every element of \(C\) is accordingly a power of \(x\) or such a power times \(t\). The factors commute, their intersection is trivial, and
\[
 C_E(x^n)=\langle x\rangle\times\langle t\rangle\quad(n\ne0).
\]

## 2. The actual commensurator and the three lifted marks

Suppose \(h x^n h^{-1}=x^m\) for \(n,m\ne0\), \(h\in E\). Normality of the real subgroup \(\Gamma\) puts \(y=hxh^{-1}\in\Gamma\); \(y\) centralizes its own power \(x^m\) and so lies in \(\langle x\rangle\). The actual automorphism of \(\Gamma\) induced by \(h\) preserves primitivity, so \(y=x\) or \(x^{-1}\). In the latter case \(hth^{-1}\) centralizes \(x\), since \(t\) centralizes \(x\). By §1 its image must be \(\bar t\): it is a transposition, not the identity. Thus \(\bar h\) centralizes \(\bar t\) in \(S_3\), hence lies in \(\langle\bar t\rangle\). Multiplying \(h\) by \(t\), if necessary, gives an element of \(\Gamma\) which conjugates \(x\) to \(x^{-1}\). A genuine torsion-free hyperbolic lattice cannot contain such an element: the unique loxodromic axis would be preserved but reversed, producing a fixed point on the line. The inverse case is therefore impossible, and the commensurator equals the asserted centralizer. Its intersection with \(G\) is exactly \(\langle x\rangle\), since \(A_3\cap\langle\bar t\rangle=1\).

The actual order-three deck rotation cyclically sends the oriented circles \(F_i\) to \(F_{i+1}\). Consequently any actual based loop element \(x_j\) for a different circle is \(z x_i z^{-1}\) for an element \(z\in E\) whose image is a nonidentity three-cycle, after adjusting its basing by an element of \(\Gamma\). If \(h\in\Gamma\) conjugated a nonzero power of \(x_j\) to a nonzero power of \(x_i\), then \(hz\) would lie in the just-computed commensurator, yet its image would be a nonidentity three-cycle rather than identity or \(\bar t\), a contradiction. This proves the claimed pairwise noncommensurability of the real marked loops. In the actual \(W=N/A_3\), the three circles cover a single branch circle degree one (the \(A_3\) action is free and permutes the three). Hence its actual generator is the image of \(x\in G\). If it were a proper power in \(G\), its root would centralize \(x\) and belong to \(\langle x\rangle\), which is impossible. All conclusions follow with the true basing and local group data. \(\square\)