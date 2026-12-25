# A genuine primitive instanton-Floer-simple core has an exact cyclic-gap rank recipe at coprime distances

Let \(X\) be a supplied compact connected orientable irreducible 3-manifold with one incompressible boundary torus and integral \(H_1(X)=\mathbb Z\). Supply a genuine primitive boundary slope \(f\) of positive absolute degree \(p\ge2\), its actual comparison \(L=X(f)\), and the actual dual core \(J\subset L\). Suppose
\[
                              \dim KHI(L,J)=p .
\]
In particular \(H_1(L)=C_p\) and the actual core is primitive. No irreducibility assumption is made on the closed \(L\).

This forces a genuine connected one-boundary preferred surface bundle structure on \(X\). The actual meridional KHI graded Euler polynomial, normalized up to a Laurent unit as
\[
           P(T)=\Delta_X(T)(1+T+\cdots+T^{p-1}),
\]
has, after choosing its overall sign, exactly \(p\) terms of coefficient \(+1\), with their grades \(x_r\) giving one representative of each residue \(r\in\mathbb Z/p\). They are exactly the one-dimensional supported grades of the actual meridional group in the corresponding primitive surface grading, not merely a possible lower bound.

Here is an explicit rank recipe for every actual primitive filling slope \(\xi\) at positive distance \(v=\Delta(\xi,f)\) with \(\gcd(p,v)=1\). Choose the genuine complementary framing \(\lambda_1\) with \(\lambda_1\cdot f=1\) in the conventions below. Write \(\xi=-u f+v\lambda_1\), \(\gcd(u,v)=1\), \(v>0\), with \(q=\partial F\cdot\lambda_1\) for the true preferred surface oriented by \(\partial F\cdot f=p>0\). Put
\[
                D=pv,\qquad w=pu-vq .
\]
Construct the list of \(D\) actual integer labels (all indices may be translated by a common constant)
\[
                              v x_r+p k,\qquad
                          r\in\mathbb Z/p,\quad 0\le k<v .
\]
There is exactly one at each residue \(i\in\mathbb Z/D\); call it \(y_i\). Cycle through the residues by \(i\mapsto i+w\bmod D\), and read the integers
\[
                        \delta_i=\frac{y_{i+w}-y_i-w}{D}.
\]
Delete zero terms in this cyclic list and let \(R_+\) be the number of transitions from strictly positive to strictly negative in the resulting cyclic list. In particular \(R_+=0\) if all nonzero terms have the same sign. Then
\[
                      \boxed{\dim I^\#(X(\xi))=
                           \sum_{i\in\mathbb Z/D} |\delta_i|-2R_+.}
\]
This computes the **unmarked** framed rank of the actual recipient. It is a finite arithmetic calculation from the true preferred Alexander polynomial and the supplied marked slopes. It requires neither that the genuine comparison be a lens space nor that the primitive exterior be Seifert. Distances not coprime to \(p\), the slope \(f\) itself, and second bundle ranks are not asserted by this general recipe.

## 1. Actual meridional grades and the genuine fibre

The genuine boundary homology map is onto since \(H_1(X,\partial X)=H^2(X)=0\) by integral duality and universal coefficients. Its kernel is a primitive line. A connected representative \(F\) of the primitive relative generator with that one essential preferred boundary exists (for example take a regular value of a circle map dual to the integral generator, in linear position on the true boundary, and discard closed components). Choose its minimum genus. The genus is positive by boundary injectivity. A norm representative may be modified by capping trivial boundary circles, joining adjacent oppositely oriented essential boundary circles by boundary annuli, and discarding closed components because \(H_2(X)=0\); these operations do not increase the negative Euler characteristic. This proves that \(F\) is norm minimizing in its relative class, and hence incompressible, as in the [actual charge-two proof](poincare-r03-an-actual-charge-two-knot-instanton-minimal-outward-branch-is-rationally-fibred.md#1-the-true-cut-its-tautness-and-the-even-degree-extreme-grades). The same genuinely available degree-one filling, giving an integral homology sphere, identifies \(X\) with the exterior of its actual core there. The classical Seifert matrix for the genuine preferred surface in that integral homology sphere gives \(\Delta_X(1)=\pm1\), since the symplectic intersection determinant is unimodular. No known-standard-sphere identification is needed.

Apply [Li--Ye Theorem 1.6, physical p.4](https://arxiv.org/pdf/2101.05169v3#page=4) to the actual rationally null-homologous core \(J\) and \(H_1(X)=\mathbb Z\). In the primitive surface grading, with the true meridian's degree \(p\), its Euler polynomial is \(P(T)\) up to a Laurent unit. Reducing this polynomial modulo \(T^p-1\) gives, after choosing total sign, \(1+T+\cdots+T^{p-1}\), because multiplication by any \(T^i\) permutes this sum and \(\Delta_X(1)=\pm1\). Thus in every residue the signed sum of its grade Euler coefficients is \(+1\). Each residue has total dimension at least one, since each grade dimension is at least the absolute value of its Euler coefficient. The genuine knot-instanton group has total dimension precisely \(p\). Consequently each residue must have exactly one one-dimensional supported grade, of positive normalized Euler sign, and have no other supported grade. In particular \(P\) is the claimed sum, and its one-dimensional lines are the actual meridional grading register.

For the true fibration, take the real two oppositely oriented \(f\)-sutures. The preferred boundary crosses each a total of \(p\) times coherently. In the actual cut along \(F\), exactly as in the charge-two proof, every old suture-complement annulus cuts into rectangles with spanning coherent arcs on its ends. The new positive and negative faces are the two actual copies of \(F\) with adjusted boundary collars and a genuine separating annular suture between them. The number of rectangles is now \(p\), but the same collar attachment works on every one. Both faces remain norm minimizing: a competing surface maps into the original relative class with boundary on the original collar. The cut is irreducible since a ball bounded by an interior sphere in \(X\) cannot contain the removed connected bicollar meeting \(\partial X\). Thus the actual sutured cut is taut. Its \(H_2\) injects into \(H_2(X)=0\) by Mayer--Vietoris along the two copies of the one-boundary surface \(F\).

For odd \(p\) the preferred surface is admissible, since \(p-\chi(F)\) is even. For even \(p\) use the single positive stabilization of its only boundary component, which is admissible and gives the same actual cut (Li--Ye, Theorem 2.30 and Lemma 2.37(1), physical pp.20--21 of the cited paper). In either case its top supported grading is the sutured homology of the true cut and is nonzero by KM Theorem 7.12 on taut balanced sutured manifolds; all supported grades have dimension one by the residue argument. Apply [Ghosh--Li, Theorem 1.2 and Remark 1.3, arXiv:1910.10842v2, physical p.2](https://arxiv.org/pdf/1910.10842v2#page=2) to this rank-one taut sutured cut with \(H_2=0\). It is a genuine product with its two actual marked faces, and restoring their real identification makes \(X\) an actual surface bundle, as asserted. This establishes genuine fibre homology for the following integral module calculation; fibredness has not been deduced from the Alexander coefficient signs alone.

## 2. Genuine rational-to-integer conversion and exact grades at coprime distance

Use the same real meridional-annulus conversion as in the [actual charge-two odd-distance proof, §1](poincare-r03-a-genuine-charge-two-minimal-core-with-irreducible-comparator-has-exact-odd-distance-filling-ranks.md#1-convert-the-actual-rational-core-slope-to-a-true-integer-surgery), now with the true meridional degree \(p\). The framing convention and integer surgery direction are those in [Li--Ye I, §2.2, physical pp.7--8](https://arxiv.org/pdf/2206.10077#page=7): \(\lambda_1\cdot f=1\), integer surgery slope \(-m f+\lambda_1\). Since the preferred boundary is primitive and \(f,\lambda_1\) form a basis, \(\gcd(p,q)=1\). For \(v=1\) the supplied filling is already an actual integral core surgery. For \(v>1\) choose an integer \(m\), put \(q_2=mv-u\), and make the genuine auxiliary lens gluing of order \(v\) from a solid torus \(X_2\) with actual meridian-framing windings \(v,q_2\). The true disk meridian of \(X_2\) is \(v\lambda_2-q_2 f_2\). The true connected-sum knot exterior \(X_\#\) is the meridional-annulus sum identifying \(f=f_2=f_\#\). In its genuine collar pants-product picture the actual sum framing is \(\lambda_\#=\lambda_1+\lambda_2\). Filling its outer port on \(-m f_\#+\lambda_\#\) gives a genuine annular circle product and transports the solid-torus meridian to \(u f-v\lambda_1\), the negative of exactly the supplied \(\xi\). This is the genuine conversion, independent of the closed \(L\)'s irreducibility. The actual common annulus injects in the two irreducible exteriors by its nonzero integral meridional degree, so their sum exterior is irreducible.

The same genuine meridian relation \(pw_1=vw_2\) and \(\gcd(p,v)=1\) give \(H_1(X_\#)=\mathbb Z\), with old degrees multiplied by \(v,p\), respectively. The true meridian and sum-framing degrees are \(pv,\ vq+p q_2\). Hence the genuine integer surgery in the rationally null-homologous knot formula has shift \(w=m p v-(vq+p q_2)=pu-vq\). It satisfies \(\gcd(w,D)=1\), since it is a unit modulo \(p\) by \(\gcd(p,vq)=1\), and modulo \(v\) by \(\gcd(v,pu)=1\). In particular \(w\ne0\).

We compute the graded meridional register of this actual sum exterior **without** requiring a graded connected-sum theorem for its possibly reducible closed knot ambients. Exactly as in the [actual integral cyclic-cover proof for charge two](poincare-r03-the-actual-charge-two-minimal-core-filling-rank-law-needs-no-closed-comparator-irreducibility.md), its true primitive cyclic cover has \(v\) pieces over \(X\), \(p\) contractible pieces over the solid torus, and \(pv\) contractible meridional-annulus lifts. The true incidence graph of these cosets modulo \(v,p,pv\) is \(K_{v,p}\), with cyclic deck permutations. The deck-equivariant integral Mayer--Vietoris sequence is a short exact extension of the \(v\) true fibre homologies (each finite-rank free abelian) by the graph's true \(H_1\) (also finite-rank free abelian). The determinant on the former is \(\Delta_X(T^v)\), since the deck map cycles the \(v\) summands and its \(v\)-th power is the original true bundle action. The graph determinant is \((T^{pv}-1)(T-1)/((T^v-1)(T^p-1))\) by its oriented graph incidence exact sequence, whose 0- and 1-cell permutations are the actual coset cycles. Thus this bona fide integral cyclic-cover module has order
\[
                 \Delta_{X_\#}(T)\doteq
                  \Delta_X(T^v)\frac{(T^{pv}-1)(T-1)}
                                          {(T^v-1)(T^p-1)} .
\]
There is no scalar factor since the finite-rank free abelian deck module has its integral characteristic determinant presentation. The primary Li--Ye Euler identity therefore gives the actual sum meridional Euler polynomial
\[
      \Delta_{X_\#}(T)\frac{T^{pv}-1}{T-1}
                      \doteq P(T^v)(1+T^p+\cdots+T^{p(v-1)}).
\]
Its \(pv\) terms \(v x_r+pk\) are distinct even modulo \(pv\): reduction modulo \(p\) identifies \(r\) because \(v\) is a unit, then division by \(p\) modulo \(v\) identifies \(k\). The genuine ungraded product-annulus Künneth equality [Li--Ye II, §3.1, equation (3.1) and Lemma 3.2](https://arxiv.org/pdf/2209.11018#page=19) gives rank \(pv\), since the auxiliary actual core has rank \(v\). Equality with the total absolute Euler coefficients gives exactly one line at each displayed grade and no others. This same calculation includes \(v=1\) by taking the already available rank-\(p\) meridional register \(P(T)\); no auxiliary surgery is necessary in that case.

## 3. The cyclic-gap calculation in the actual cone

Apply [Li--Ye I, Definitions 3.13, 3.16 and Theorem 3.18, physical pp.29--30](https://arxiv.org/pdf/2206.10077#page=29) to the true integral core surgery register (the true original when \(v=1\), the converted one otherwise). Its true meridian order is \(D\). All lifted differentials preserve residues modulo \(D\), and each residue has exactly one line; hence the differentials vanish by the primary construction in §3.3. Translate any centred half-integer grading lattice by a common amount to use integer indices, as permitted by the affine grading convention of §2.2; this preserves every grade difference and projection cutoff. Consequently each bent \(A(s)\) and \(B^\pm(s)\) has one line representing the unique supported grade \(y_{s\bmod D}\). Its true \(\pi_s^-\) is an isomorphism on that line exactly when \(s\ge y_s\), and its \(\pi_s^+\) exactly when \(s\le y_s\). The isomorphism \(\Xi_m\) sends the positive target at \(s\) to the negative line at \(s+w\), with a nonzero scalar. The actual cone thus has integer target vertices and each source column anchors one vertex or joins two vertices \(s,s+w\) when \(s\) itself is a supported grade.

The shift \(w\) is a unit modulo \(D\), so its residue order is exactly one cycle. For each index \(i\) the difference \(y_{i+w}-y_i-w\) is divisible by \(D\), giving the stated integer \(\delta_i\), with \(\sum_i\delta_i=-w\). A target \(t\equiv i+w\bmod D\) has no column exactly when
\[
                               y_i+w<t<y_{i+w},
\]
since neither its own negative projection nor the positive projection from \(t-w\) is then present. Both endpoints of this strictly open interval are in its residue. Thus the number of isolated missing vertices, in that residue, is \(\max(\delta_i-1,0)\).

For the non-isolated edge components, there is a two-ended column precisely at each support grade \(y_i\). Its ending vertex is another support grade exactly when \(\delta_i=0\), in which case the next edge begins there. Since \(w\ne0\) this actual finite edge graph is a disjoint union of paths, with no loop or scalar-dependent cycle. Maximal chains of zero transitions in the cyclic support order therefore give its edge paths; the transitions between chains are the nonzero \(\delta_i\)'s. There is at least one such transition, because their sum is \(-w\ne0\). At the first target \(y_i\) of an edge path the potential separate positive anchor from \(y_i-w\) is present exactly if \(y_i-w<y_{i-w}\), which is \(\delta_{i-w}<0\) (equality would instead be an earlier edge). At the last ending target \(y_j+w\) the potential separate negative anchor is present exactly if \(y_j+w>y_{j+w}\), which is \(\delta_j<0\). Along the interior of a path the two incident columns are both edges, and there is no third column. Thus an entire edge path is unanchored exactly when the two nonzero transitions bracketing it are both positive. This includes a single support chain connecting almost the whole residue order, whose two ends may be bracketed by the same sole nonzero transition. Nonzero scalar edge coefficients on a path yield cokernel dimension one without an anchor and zero with an anchor, by eliminating leaves.

Let \(P_+\) be the number of strictly positive terms after deleting all zeros. In that compressed cyclic list the number of positive-to-positive transitions is exactly \(P_+-R_+\): each positive term's successor is either positive or negative, and this includes the single-entry cyclic case and the all-positive case. So the total target cokernel is
\[
               \sum_i\max(\delta_i-1,0)+(P_+-R_+)
                    =\sum_i\max(\delta_i,0)-R_+.
\]
This does not presume both signs occur; all-positive nonzero terms are possible only for \(w<0\) by their sum and all-negative only for \(w>0\).

Cancel the infinite identity tails as in the earlier exact charge-two calculation: for sufficiently large \(N\), keep source indices \([-N,N]\) and target indices \([-N+w,N]\). At the low end every omitted source maps isomorphically only to its translated omitted target \(s+w\), at the high end only to its same-index omitted target \(s\); no retained source touches an omitted target. The finite source dimension minus target dimension is \(w\). The true mapping-cone rank is therefore
\[
     w+2\sum_i\max(\delta_i,0)-2R_+
           =\sum_i|\delta_i|-2R_+,
\]
using \(\sum_i\delta_i=-w\). This is exactly the rank of the actual marked surgery \(X(\xi)\) by its true integral conversion and orientation duality. The calculation makes no claims about unknown isomorphism scalars beyond their nonvanishing on one-dimensional lines, and never substitutes an abstract polynomial for the genuine actual graded rank register without the rank and Euler equality in Section 2.