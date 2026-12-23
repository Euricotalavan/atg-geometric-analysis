# The genuine order-five three-hit exterior admits no boundary inversion

Keep the genuine connected four-cuff planar chart with original exterior \(Z\), auxiliary reducing slope \(c\), original filling meridian \(m\) with \(\Delta(c,m)=1\), selected cap \(N_A=L(5,2)\), and genuine infinite opposite \(N_B\) of Seifert type \(S^2(2,3,p)\). Assume the actual coherent or mixed opposite three-hit disk and sector marking. No self-homeomorphism of \(Z\) induces \(-I\) on \(H_1(\partial Z;\mathbb Z)\). In fact every self-homeomorphism of \(Z\) preserving the **oriented** \(m\) slope and the unoriented \(c\) slope induces the trivial outer automorphism of the actual \(c\)-filled group. In particular the actual original knot cannot have a strong inversion. There is no requirement to preserve the physical four-cuff surface.

## 1. Actual filled group and two-factor automorphisms

A boundary homeomorphism preserving \(c\) as an unoriented slope extends across the actual filling solid torus: on the torus choose any linear representative in a true meridian–longitude basis, extend this representative by disk rotation/reflection and a longitudinal disk twist as appropriate, and extend the boundary isotopy on a true collar. In particular the induced automorphism of the actual filled group carries the conjugacy class of the oriented \(m\) to itself or its inverse according to its action on the oriented peripheral class. This is the actual filled core class because \(m\) intersects the filling meridian once, so its slope has longitudinal coefficient \(\pm1\) on the attached solid torus.

The actual capped sphere gives \(G=\pi_1(Z(c))=A*B\) with \(A=C_5=\langle a\rangle\) and \(B=\pi_1(N_B)\). The actual alternating sector reading gives the \(m\)-class in the form
\[
                        a\,\gamma^\epsilon\,a^{2\sigma}\,\eta^\delta,
                  \qquad \sigma,\epsilon,\delta\in\{\pm1\},
\]
choosing its orientation, simultaneous stems, and the actual marked generator \(a\) as in the [coherent](poincare-r03-infinite-order-five-coherent-three-hit-excludes-cone-multiple-of-three.md) and [mixed](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md) actual sector calculations and the [full marked cap presentations](poincare-r03-three-hit-actual-full-seifert-cap-presentations-in-sector-generators.md). The genuine sector generators \(\gamma,\eta\) generate \(B\). The centre of \(B\) is exactly the infinite cyclic genuine regular fibre group: the base is a non-elementary orientation-preserving hyperbolic triangle group with trivial centre (distinct nontrivial elliptic generators have distinct fixed points). In the quotient by this characteristic centre, the two sector generator orders are respectively \(2,3\) in the coherent case and \(p,3\) in the mixed case, with \(p\ge6\). Inverting either generator does not change these unequal orders. In particular the displayed meridian word is cyclically reduced of free-product length four.

Here is a two-factor normalization, useful without any geometric assumption on the action. Every automorphism of \(G\), followed by a suitable inner automorphism, preserves both \(A,B\) individually. Indeed \(A\) is finite and \(B\) is noncyclic with nontrivial centre; thus both are freely indecomposable (a nontrivial free product has trivial centre). By the subgroup theorem for free products, the image of each freely indecomposable noncyclic factor lies inside a conjugate of one of the two factors; the same holds for the finite cyclic \(A\), since finite-order elements of a free product are conjugate into a factor. The infinite image of \(B\) must lie in a conjugate of \(B\). Its containment is equality: apply the same containment to the inverse automorphism and use malnormality of \(B\) in the free product. Explicitly, if \(\phi(B)\subset gBg^{-1}\) and \(\phi^{-1}(B)\subset hBh^{-1}\), then
\[
 B\subset \phi^{-1}(g)hBh^{-1}\phi^{-1}(g)^{-1},
\]
so the outside conjugator lies in \(B\) and both inclusions are equalities. An image of \(A\) inside a conjugate of \(B\) is now impossible by surjectivity: mod the normal closure of \(B\) both images would vanish, whereas the quotient is \(C_5\). Thus the image of \(A\) is conjugate to \(A\) (the order is five).

Normalize \(\phi(A)=A\), and write \(\phi(B)=hBh^{-1}\) choosing \(h\) shortest in \(AhB\). Updating by conjugation in \(A\) and changing \(h\) on the right in \(B\) realize that choice without moving either prescribed type. If \(h\) is nonempty, its reduced first syllable belongs to \(B\) and its last to \(A\). The substitution into any alternating reduced word in \(A\) and \(hBh^{-1}\) of each nontrivial second-factor syllable by \(h b h^{-1}\) is fully reduced: there is no cancellation within those blocks, at their neighbouring nontrivial \(A\) syllables, or at the end blocks when present. Thus a word using the second factor has reduced length at least \(2|h|+1\), and a word using only the first is in \(A\). In particular no nonidentity element of \(B\) is in the generated subgroup. Surjectivity excludes this and gives the simultaneous normalization.

## 2. Exact meridian inversion obstruction

The cyclic conjugacy theorem for free products says that cyclically reduced words of length at least two in the same conjugacy class are cyclic shifts of their syllables, with equality in the corresponding factors. After simultaneous normalization, an automorphism of \(B\) preserves the two unequal orders in the quotient by its centre. Thus the two actual \(B\) slots are distinguishable in each cyclic comparison; one does not have the option of independently rechoosing their stems or interchanging them.

Write \(\phi(a)=a^u\pmod 5\), \(u\) a unit. The inverse of the actual meridian word, cyclically started at the \(A\) syllable immediately before the \(\gamma\) slot, is
\[
                            a^{-2\sigma}\,\gamma^{-\epsilon}\,
                                      a^{-1}\,\eta^{-\delta}.
\]
Comparison with the transformed meridian would require
\[
                             u=-2\sigma,\qquad 2\sigma u=-1
                             \quad(\bmod 5).
\]
But the former gives \(2\sigma u=-4=1\bmod5\), a contradiction. This rules out a boundary \(-I\) homeomorphism. If the oriented meridian is instead preserved, comparison in the same slots requires \(u=1\) and exact equality \(\phi(\gamma^\epsilon)=\gamma^\epsilon,\ \phi(\eta^\delta)=\eta^\delta\). As these are genuine generators, the normalized automorphism of both factors is the identity. Before normalization the automorphism was therefore inner.

A strong inversion of the knot is an orientation-preserving involution of its ambient manifold that preserves the knot and reverses its orientation. It reverses the oriented longitude and the oriented normal meridian on an invariant tubular boundary, hence would induce \(-I\) on the actual \(Z\). The argument excludes it without assuming a standard ambient manifold or a particular action on the marked surface. It does not by itself exclude finite actions with boundary \(+I\), other embeddings or any original manifold recognition.
