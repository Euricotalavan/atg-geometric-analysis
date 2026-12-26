# An actual genus-three finite-cyclic hyperbolic surgery residual cannot have the simple-homotopy type of a known lens

**R599 — genuine simple-homotopy obstruction and a strict toroidal descent consequence.** In the [actual nonlocal finite cyclic surgery fibre residual](poincare-r03-every-actual-nonlocal-finite-su-two-abelian-surgery-over-a-nonstandard-simply-connected-prime-has-a-bounded-hyperbolic-fibre-residual.md) for an actual hypothetical nonstandard simply connected prime source, suppose that the final actual hyperbolic fibred knot has genus three. Its actual finite cyclic recipient \(P_*\) is not simple-homotopy equivalent to any known lens of order \(p=|\pi_1(P_*)|\). In fact its torsion at just one primitive order-\(p\) character cannot be the torsion of any known lens, even allowing every automorphism of \(C_p\), orientation and trivial-unit ambiguity.

Consequently the actual \(P_*\) **cannot** be a genuine known lens connected sum with any simply connected closed orientable three-manifold. In particular, if the original actual nonlocal surgery exterior was toroidal, the final actual hyperbolic fibred knot supplied by marked genus descent has genus at least four. In that case the original actual genus is at least **five** and \(p\ge10\). The already-hyperbolic actual genus-three finite cyclic residual is not excluded; its actual recipient, if such a residual occurs, would have the homotopy type but not the simple-homotopy type of a known lens. No claim that all actual cyclic fundamental group manifolds are geometric known lenses is used.

## 1. Relative actual connected-sum replacement and Whitehead torsion

Let \(L\) be any known oriented lens, let \(H\) be any actual simply connected closed oriented 3-manifold, and take a physical connected sum \(P=L\#H\). Write \(L^\circ=L-\operatorname{int}B_L\) and \(H^\circ=H-\operatorname{int}B_H\) for actual PL punctures. The punctured \(H^\circ\) is simply connected by van Kampen, and its reduced integral homology vanishes by the Mayer–Vietoris sequence for \(H=H^\circ\cup B_H\) and integral Poincaré duality in the supplied \(H\). The map \(H_3(H)\to H_2(\partial B_H)\) is an isomorphism because an oriented fundamental cycle has boundary the actual puncture sphere generator. Therefore \(H^\circ\) is contractible by Hurewicz and the ordinary homology Whitehead theorem for simply connected CW complexes. This does not show that it is a ball.

The actual connected-sum boundary identification \(\partial H^\circ\to\partial L^\circ=\partial B_L\) extends to a continuous map \(h:H^\circ\to B_L\): use the actual collar of \(\partial H^\circ\) and a radial contraction into the ball, taking the remaining compact complement to its centre. Choose finite compatible CW structures and replace the extension by a cellular one relative to the given boundary identification. Both spaces are contractible, so \(h\) is a homotopy equivalence, and the boundary map is a homeomorphism. Glue this map with the physical identity on \(L^\circ\), obtaining the actual CW map
\[
                         f:P=L^\circ\cup H^\circ\longrightarrow L^\circ\cup B_L=L.
\]
The original boundary and its marking on \(L^\circ\) are unchanged. Cohen, *A Course in Simple-Homotopy Theory*, §23 (23.1), printed p.76 ([primary author's book](https://math.uchicago.edu/~shmuel/tom-readings/Cohen%2C%20simple-htpy-thry.pdf#page=44)), applies to these unions of subcomplexes with their three restricted homotopy equivalences. It gives an actual homotopy equivalence \(f\) and its Whitehead torsion as the sum of the two restrictions minus the common boundary restriction, pushed into \(\mathrm{Wh}(\pi_1 L)\). Identity and simplicial boundary identifications have zero torsion, and the other restriction takes values in \(\mathrm{Wh}(1)=0\), since both its domain and target are contractible. Hence \(\tau(f)=0\); \(f\) is an actual simple-homotopy equivalence. There is no ball-recognition hypothesis needed for this argument. Its effect on \(\pi_1\) is exactly the identification from \(L^\circ\).

For pre-Poincaré context, Gadgil, *Cobordisms and Reidemeister torsions of homotopy lens spaces* (2001), introduction, pp.109–110 and §1.4, p.113 ([primary](https://arxiv.org/pdf/math/0005043#page=2)), distinguishes the homotopy type of an actual closed 3-manifold with finite cyclic fundamental group from its simple-homotopy type. His theorem on topological \(s\)-cobordism has a supplied simple-homotopy equivalence hypothesis; it does not identify arbitrary finite-cyclic 3-manifolds as known lenses. Only the homotopy-type conclusion and the simple-homotopy invariance of Reidemeister torsion are relevant here; no \(s\)-cobordism recognition is invoked.

## 2. Exact actual torsion obstruction

For the actual final integral surgery with coefficient \(p>0\) after mirroring the full physical diagram when necessary, use the real meridian generator \(x\) of \(H_1(P_*)=C_p\), and set \(x\mapsto\zeta\) for a primitive \(p\)-th root of unity. The actual homology sphere surgery formula (Turaev–Sakai, as stated by Kadokami–Yamada, *A deformation of the Alexander polynomials of knots yielding lens spaces*, §2.1, Theorem 2.2 and (3.1), pp.78–79, physical pp.4–5 [primary](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EFA1B82DDC1DE6C5E2052CF17768F745/S0004972700038995a.pdf/a-deformation-of-the-alexander-polynomials-of-knots-yielding-lens-spaces.pdf#page=5)) gives the character torsion
\[
           \tau^\zeta(P_*)\doteq\frac{{\cal P}(\zeta)}{(\zeta-1)^2}.
\]
Here \({\cal P}(t)=\det(I-tA)\) is the actual regularized Alexander polynomial, and \(\doteq\) allows only the trivial unit \(\pm\zeta^j\), not arbitrary cyclotomic units. The squared denominator uses the actual integral slope \(p/1\) and its true meridional generator. The same primary passage gives the actual known-lens character torsion \((\zeta^u-1)^{-1}(\zeta^v-1)^{-1}\) after a possible change of primitive generator, where both \(u,v\) are units modulo \(p\). This covers both orientations and every possible group identification. All factors are nonzero, and the preceding unit-resultant theorem ensures also \({\cal P}(\zeta)\ne0\).

Consequently any simple-homotopy equivalence with a known lens would impose, already at this single primitive character,
\[
 {\cal P}(\zeta)(\zeta^u-1)(\zeta^v-1)=s\zeta^j(\zeta-1)^2,\qquad
 u,v\in(\mathbb Z/p)^\times,\quad s=\pm1,\quad 0\le j<p.
 \tag{1}
\]
The [exact genus-three finite-cyclic unit-resultant register](poincare-r03-an-actual-finite-cyclic-fibred-knot-cap-has-a-unit-cyclotomic-resultant-and-exact-lifted-degeneration-register.md) supplies all three remaining necessary rows. There are precisely the following exhaustive tests of (1), performed in \(\mathbb Z[t]/(\Phi_p(t))\), after reducing monomials modulo \(t^p-1\) first. This preliminary reduction is legal because \(\Phi_p\mid t^p-1\). Subtract the right-hand polynomial from the left and divide by the monic \(\Phi_p\); (1) holds if and only if the exact integer remainder is zero.

| \(p\) | coefficients of the actual \({\cal P}\), increasing order | pairs, signs and shifts tested | zero remainders |
| --- | --- | ---: | ---: |
| 7 | \(1,-1,0,1,0,-1,1\) | \(6^2\cdot2\cdot7=504\) | 0 |
| 7 | \(1,0,0,-1,0,0,1\) | \(504\) | 0 |
| 9 | \(1,-1,1,-1,1,-1,1\) | \(6^2\cdot2\cdot9=648\) | 0 |

The complete exact replay [actual-genus-three-finite-cyclic-residual-lens-torsion-replay.js](poincare-r03-actual-genus-three-finite-cyclic-residual-lens-torsion-replay.js) evaluates all 1656 cases. Its only polynomial divisors are the explicit monic cyclotomic polynomials \(\Phi_7=1+t+\cdots+t^6\) and \(\Phi_9=1+t^3+t^6\); there is no numerical root or tolerance. This is strictly stronger than failure to find common exponents across all nontrivial characters, since every choice is already impossible at a primitive character alone.

Hence the actual genus-three recipient is not of known-lens simple-homotopy type. By §1 this excludes also every actual known-lens connected-sum-actual-SC recipient.

## 3. Genuine strict genus-descent consequence

The [marked genus-descent theorem](poincare-r03-an-actual-nonlocal-finite-cyclic-surgery-over-a-nonstandard-simply-connected-prime-descends-to-a-hyperbolic-fibre-with-its-slope-retained.md) supplies a genuine final recipient of the form \(L\#H\), with \(L\) a known lens of order \(p\) and \(H\) an actual closed simply connected factor, whenever the original actual exterior is toroidal and the actual source remains hypothetically nonstandard. It gives \(g_*\le g-1\). The bounded residual already gives \(g_*\ge3\) and the strict integral rank bound \(p\ge2g\). The genus-three case is now excluded by §§1–2, so \(g_*\ge4,\ g\ge5,\ p\ge10\), with the original same signed surgery coefficient retained. If the original exterior was already hyperbolic, there is no such automatic lens-connected-sum premise; the three genus-three algebraic rows are not excluded as finite cyclic groups. This is an actual marked distinction, not a recognition of an arbitrary hypothetical finite cyclic recipient. \(\square\)
