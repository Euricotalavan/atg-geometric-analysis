# The actual finite-hidden monodromies fill one marked two-cusp parent and have an exact volume limit

Use the same actual genus-three level, actual free reversing deck transformation \(\tau\), and literal exchanged diskbusting curves \(c,d\) of the [varying finite-hidden theorem](poincare-r03-genuine-finite-hidden-pseudo-anosov-maps-have-logarithmically-growing-entropy-and-bounded-mapping-torus-volumes.md). In that construction choose the fixed real pseudo-Anosov \(P\) to be a high enough power that its stable curve-graph length exceeds four. For the resulting actual sequence \(g_n=P h^n\), \(h=T_c^L T_d^{-L}\), and its true bank-good conjugates \(f_n\), there is one fixed actual two-cusped hyperbolic parent \(W^\circ\) such that \(T_{g_n}\) is its genuine paired long-slope filling. In particular,
\[
    0<\operatorname{Vol}(T_{f_n})<\operatorname{Vol}(W^\circ),
    \qquad
    \lim_{n\to\infty}\operatorname{Vol}(T_{f_n})
                                    =\operatorname{Vol}(W^\circ).
\]
The actual deck action on the parent exchanges the two torus ports freely, and the signed fillings descend to a single genuine marked torus filling of its ordinary nonorientable quotient. No claim about a drilled parent for arbitrary pseudo-Anosovs or a finite-\(n\) volume defect is required.

## 1. The exact link and the distinct filling-orbit hypotheses

On the actual reference fibre \(S\), write \(c_1=c,c_2=d\). Their real classes are essential, distinct and disjoint. Let \(\ell_{\mathcal C}(P)>4\), as allowed by the true positive-length pseudo-Anosov predecessor and taking a power. For every nonzero integer \(k\), the triangle inequality and the definition of stable length give
\[
 d_{\mathcal C}(c,P^k c)\ge |k|\ell_{\mathcal C}(P),\qquad
 d_{\mathcal C}(c_i,P^k c_l)\ge |k|\ell_{\mathcal C}(P)-2>2
 \quad(i,l\in\{1,2\}).
\]
In particular the two actual curve orbits under \(P\) are distinct, including all negative iterates, and already \(c_i,Pc_i\) fill \(S\) for each \(i\): a common disjoint essential curve would give distance at most two. Thus the union of the orbits fills in the finite-window sense.

Take the genuine hyperbolic mapping torus \(T_P\) of \(P\) on \(S\). In a fixed fibre slab, choose \(0<t_1<t_2<1\) and the disjoint actual links \(c\times\{t_1\},d\times\{t_2\}\), and remove their tubular interiors. This is exactly the manifold in [Hirose--Kalfagianni--Kin, *Volumes of fibered 2-fold branched covers of 3-manifolds*, Theorem 5 and Claim 1 of its proof, pp.3--5](https://users.math.msu.edu/users/kalfagia/Sakume.pdf#page=3). Their statement explicitly permits a closed fibre, and the actual drilled realization in Claim 1 places the curves on distinct fibres as here. It proves that its interior is hyperbolic with two torus cusps. This uses the theorem's geometric proof of the drilled-parent claim (actual irreducibility, atoroidality by annular decomposition and distinct filling orbits, then Haken hyperbolization), not a claim that any link in a hyperbolic mapping torus has hyperbolic exterior or that a closed result follows from arbitrary group data.

For deck bookkeeping there is an equivalent genuine placement in one fibre: move the two curves along the two disjoint actual product annuli in the fixed slab to the same intermediate level. The moves have disjoint annular collar supports because \(c,d\) are disjoint on \(S\). They send the real original meridians and the fibre push-off longitudes to their like marks. This gives a homeomorphism of the actual marked exteriors, not an identification of links merely up to free homotopy.

## 2. Exact opposite slopes and the genuine volume limit

On each true torus port use the original tube meridian and the actual fibre push-off longitude. The marked twist-filling identity for a fibre curve says that the coefficient \((1,k)\) in this basis restores the tube with \(k\) twists in the cutting fibre annulus; see [Wang--Wu--Zhou, *Pseudo-Anosov maps and simple closed curves on surfaces*, Lemma 2.2, PDF p.4](https://homepage.divms.uiowa.edu/~wu/papers/p30.pdf#page=4) for the simultaneous disjoint-fibre-curves version. Equivalently use the actual two distinct product layers in the proof of Hirose--Kalfagianni--Kin, pp.5--6; carrying them to one level as in §1 does not change either peripheral mark. In the positive-twist coefficient convention we get the two actual slopes
\[
                    \mu_c+nL\lambda_c,\qquad
                    \mu_d-nL\lambda_d .
\]
The signed product is \(h^n\) because the two actual annuli are disjoint. Thus the simultaneous filling gives \(T_{P h^n}\); in the convention which places the twists on the other side of the monodromy this is \(T_{h^n P}\), homeomorphic by conjugation. The two slopes are primitive and their Euclidean lengths tend to infinity on fixed disjoint cusp sections, since their genuine nonzero longitude vectors are fixed and the absolute coefficients \(nL\) diverge.

Use the one-fibre placement to track the actual orientation double: the free action \((x,t)\mapsto(\tau x,t)\) on \(T_P\) is well-defined because \(P\) commutes exactly with \(\tau\). It exchanges the two drilled cores and their real torus ports. On the common fibre choose the \(d\)-longitude to be the transported \(c\)-longitude. Relative to the consistent ambient meridian convention the action transports \(\lambda_c\) to \(\lambda_d\) and \(\mu_c\) to \(-\mu_d\), since it reverses the ambient orientation. It therefore exchanges the two genuine unoriented filling slopes above. Each torus port maps homeomorphically to the one torus port of the actual quotient. The corresponding one-slope filling downstairs lifts to exactly these two fills upstairs. Equivalently the exchanged annuli project to a genuine single annulus downstairs, and the real local twist-filling operation in its orientable product neighborhood lifts to the two opposite annular operations. This uses no quotient hyperbolicity assumption.

By [Thurston, *Geometry and topology of three-manifolds*, Chapter 6, Theorem 6.5.6](https://library.slmath.org/books/gt3m/PDF/6.pdf#page=18) and the paired long-slope limit in the proof of [Hirose--Kalfagianni--Kin, Theorem 5(b), pp.5--6](https://users.math.msu.edu/users/kalfagia/Sakume.pdf#page=6), the volumes of the genuine hyperbolic fillings are strictly below the parent's and converge to it as both actual slope lengths diverge. Conjugating \(g_n\) to the real \(f_n\) preserves the homeomorphism type of its mapping torus and hence its true hyperbolic volume. This proves the exact limit along the specific opposite-exponent ray, not merely an unspecified subsequence of independently varying cusp slopes.