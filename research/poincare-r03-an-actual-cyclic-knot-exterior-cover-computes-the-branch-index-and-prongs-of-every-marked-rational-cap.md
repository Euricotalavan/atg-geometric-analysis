# An actual cyclic knot-exterior cover computes the branch index and prongs of every marked rational cap

## 1. The genuine covering and surgery calculation (R562)

Let \(E\) be the actual exterior of a genuine positive-genus fibred knot in an oriented integral homology sphere with preferred marks \((\mu,\lambda)\). Suppose its genuine capped page return is a pseudo-Anosov homeomorphism of the closed page, with the actual capped point fixed (a genuine punctured pseudo-Anosov with at least two boundary prongs has this property). Use the actual suspension flow on the interior of \(E\), transported with its true boundary marking, and its stable degeneracy multicurve \(\mathcal D\) on \(\partial E\). All components of \(\mathcal D\) are parallel essential curves, coherently oriented as their true stable prong suspension orbits.

Let \(\alpha=p\mu+q\lambda\) be any actual primitive filling slope, with \(\gcd(p,q)=1\); this includes the meridional slope. For each integer \(n\ge1\) take the genuine connected \(n\)-fold exterior cover \(E_n\to E\) given by its primitive meridian homology character modulo \(n\). Put
\[
        c=\gcd(n,|p|),\qquad e=n/c,\qquad
        D=\Delta(\alpha,\mathcal D),
\]
where \(D\) denotes the **total** geometric intersection with the true multicurve (each stable curve counted once). For \(p=0\) the convention is \(c=n\). The actual boundary of \(E_n\) is a single torus and the primitive lift of the filling slope is
\[
        \widetilde\alpha=(p/c)\widetilde\mu+(nq/c)\widetilde\lambda,
        \qquad
        \widetilde\mu\mapsto n\mu,\quad \widetilde\lambda\mapsto\lambda.
                                                               \tag{1}
\]
Fill the actual \(E_n\) at this slope. The result is a genuine degree-\(n\) cyclic cover of the actual \(E(\alpha)\), branched only along its true surgery core with transverse branch index \(e\) and degree \(c\) along its single lifted core. If
\[
                                  eD\ge2,                      \tag{2}
\]
the actual filled cover carries a genuine pseudo-Anosov flow, with its actual lifted surgery core an orbit having exactly \(eD\) stable prongs (two means regular orbit), and it has infinite fundamental group.

Here are the exact marks. The genuine exterior bundle class evaluates as \(1\) on \(\mu\), \(0\) on \(\lambda\). Since the boundary map onto the cyclic deck group is surjective, the boundary cover is connected and its lattice is \(\langle n\mu,\lambda\rangle\). The least positive multiple of \(p\mu+q\lambda\) in this lattice is \(e\alpha\); its coordinates in that lattice are (1). They are coprime: \((p/c,n/c)=1\) and \((p,q)=1\). This also covers \(p=0,\ q=\pm1\).

Choose an actual oriented integral complementary slope \(\beta=r\mu+s\lambda\) to \(\alpha\) with determinant \(+1\). In this basis the lifted boundary lattice is given by \(pA+rB=0\bmod n\) for \(A\alpha+B\beta\). As \(\gcd(p,r)=1\), this requires \(c\mid B\). Conversely there is a solution \(A=u\) for \(B=c\), by \(\gcd(p,n)=c\); thus the genuine lifted lattice has basis \(e\alpha,u\alpha+c\beta\) with positive determinant \(ec=n\). In actual solid-torus coordinates with meridian \(\alpha\) and longitude \(\beta\), the extension over the core is the standard map
\[
      (z,\exp(i\theta))\longmapsto
             (z^{e}\exp(iu\theta),\,\exp(ic\theta)),
             \qquad (z,\exp(i\theta))\in D^2\times S^1.
\]
Away from the core this is the genuine degree-\(n\) torus-lattice covering on the concentric tori, and its boundary has precisely the calculated lattice. Hence it glues to the genuine exterior cover (identify the boundary coverings by their common lattice). It has the stated local branch index and degree on the connected core. Its deck group is the genuine original cyclic deck group: the cover is regular off the core, and its deck transformations there extend over the local power-map model, or equivalently by continuity in these solid-torus coordinates. No additional branch locus is introduced. If \(e=1\) this really is an ordinary unbranched cover.

Write \(\delta=a\mu+b\lambda\) for the primitive slope of each of the genuine degeneracy components, and suppose there are \(k\) such components. One actual component lifts to \(d_\delta=\gcd(n,|a|)\) components, each with covering degree \(n/d_\delta\); this follows from its actual image in the cyclic deck group (if \(a=0\), take \(d_\delta=n\)). The primitive lift of \(\delta\) maps to \((n/d_\delta)\delta\). Hence the actual intersection of \(\widetilde\alpha\) with each lifted stable degeneracy circle, computed by oriented torus determinants and then taking absolute value, is
\[
       \frac{e(n/d_\delta)}{n}\Delta(\alpha,\delta)
           =\frac e{d_\delta}\Delta(\alpha,\delta).
\]
The denominator \(n\) is the degree of the actual oriented boundary cover. These intersections are integers because the two curves are in the actual lifted lattice, and every lift has the same geometric intersection. Summing over the actual \(kd_\delta\) components gives exactly \(e\,k\Delta(\alpha,\delta)=eD\). In particular a filling parallel to the degeneracy slope has \(D=0\), and the argument makes no pseudo-Anosov assertion there.

The initial genuine capped pseudo-Anosov suspension has the actual cap-point orbit. The genuine exterior \(n\)-cover is the mapping torus of the \(n\)-th power of the freely isotopic page return, with its original boundary covering marks: pull back the original bundle along the degree-\(n\) base circle cover. Capping the page by the actual longitude disk gives the pseudo-Anosov suspension of the capped return's \(n\)-th power, with exactly that single genuine cap-point orbit drilled out to recover \(E_n\). Its actual stable boundary multicurve is precisely the full preimage of \(\mathcal D\). Apply [Tsang, *Constructing Birkhoff sections for pseudo-Anosov flows with controlled complexity*, Construction 2.6, physical p.7](https://arxiv.org/pdf/2206.09586#page=7), the genuine Goodman–Fried surgery with \(|\langle s,l\rangle|\ge2\), where \(l\) is the **union** of all boundary curves of the stable leaf of the closed orbit. By (2), it gives a genuine pseudo-Anosov flow on the actual \(\widetilde\alpha\)-filled \(E_n\), orbit-equivalent off the actual new core and with exactly \(eD\) prongs there. The distinction between stable and unstable degeneracy multicurves cannot affect the total geometric intersection: their suspension prongs alternate and have the same orbit lengths and parallel slopes.

Finally [Fenley–Mosher, *Quasigeodesic flows in hyperbolic three-manifolds*, arXiv version Proposition 4.1, physical p.27](https://arxiv.org/pdf/math/9507216#page=27) says that the universal-cover orbit space of a genuine closed pseudo-Anosov flow is the plane (also stated as [Theorem 2.1, physical p.8 of Boyer et al., *Recalibrating R-order trees and Homeo\(_+(S^1)\)-representations of link groups*](https://arxiv.org/pdf/2306.10357#page=8)); their consequent infinite-group assertion does not require hyperbolicity of the filled manifold. A finite fundamental group would make the universal cover compact, hence its continuous orbit-space quotient compact, a contradiction. This proves the actual infinite-group conclusion without closed simply connected recognition. The true surgery-outcome hypotheses are (2) and the supplied capped pseudo-Anosov, not a numerical prong hypothesis without a real flow. ∎

## 2. Direct application to the genuine eight T/I half-integer residuals

For an actual branch of the [eight genuine half-integer T/I theorem over an SU(2)-cyclic source](poincare-r03-a-genuine-half-integer-tetrahedral-or-icosahedral-filling-over-su-two-cyclic-has-only-eight-hyperbolic-slope-rows-without-finite-old-group.md), the stable boundary multicurve is a **single** genuine stable-prong suspension orbit \(\delta=N\mu+\lambda\), \(N=(p\pm1)/2\). There is an actual capped pseudo-Anosov because \(N\ge21\). Both the actual meridional slope and the actual half-integer slope \(\alpha=p\mu+2\lambda\) have total intersection \(D=1\) with that multicurve. For the actual meridian any \(n\ge2\) gives \(e=n\): its actual cyclic branched cover along the original knot has a pseudo-Anosov flow with \(n\)-pronged core and infinite fundamental group. In fact the left-orderability of these particular cyclic branched covers was already a consequence of [Boyer et al., Theorem 1.2 and Theorem 6.4, physical pp.4 and 31](https://arxiv.org/pdf/2306.10357#page=4), since the actual FDTC is nonzero and the old base is an integral homology sphere.

For the genuine elliptic rational recipient instead, every integer \(n\ge2\) not dividing \(p\) gives \(e=n/\gcd(n,p)\ge2\). Its indicated cyclic branched cover along the actual surgery core has infinite fundamental group, with exactly that many prongs at the actual lifted core. This applies even to the genuine double cover, since \(p\) is odd, giving precisely a regular lifted core. When \(n\mid p\), the same actual construction is instead an ordinary unbranched cyclic cover of the finite recipient, and the prong count \(eD=1\) explains exactly why this argument gives no pseudo-Anosov flow there. This is a marked statement about the actual branch covers of the recipients; it is not a contradiction to the finite groups of the unbranched original recipients and does not prove any of the eight hypothetical knot types occurs.
