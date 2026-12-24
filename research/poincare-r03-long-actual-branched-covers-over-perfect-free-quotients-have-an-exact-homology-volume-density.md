# Long actual branched covers over perfect free quotients have an exact homology-volume density

Let a genuine \(r\)-component link exterior \(E\), \(r\ge2\), have a complete finite-volume hyperbolic interior and the [actual meridian-split perfect quotient](poincare-r03-actual-branched-covers-over-a-marked-perfect-free-quotient-have-exact-free-homology.md) onto the \(r\)-petal free group. Such examples include the [actual hyperbolic unlink imitations](poincare-r03-actual-hyperbolic-unlink-imitations-realize-marked-perfect-free-quotients-and-exact-cover-homology.md). Choose fixed disjoint cusp horotori; let \(l_i>0\) be the Euclidean geodesic length of each genuine labelled meridian. For the actual regular full branched cover \(M_G\) through any finite labelled quotient \(G\), with every order \(m_i\ge2\), write \(L=\min_i m_i l_i\). Then \(M_G\) is hyperbolic if \(L>6\). If \(L>2\pi\), its volume satisfies
\[
 \left(1-\left(\frac{2\pi}{L}\right)^2\right)^{3/2}
 \operatorname{Vol}(E)
 \ \le\ \frac{\operatorname{Vol}(M_G)}{|G|}
 \ <\ \operatorname{Vol}(E).
\]
In particular along any such family with \(\min_i m_i\to\infty\), \(\operatorname{Vol}(M_G)/|G|\to\operatorname{Vol}(E)\) and
\[
 \frac{b_1(M_G)}{\operatorname{Vol}(M_G)}\ \longrightarrow\
 \frac{r-1}{\operatorname{Vol}(E)} .
\]
This is geometry of actual restored **covers**, without a hyperbolicity or recognition claim about the original closed \(M\).

## 1. Genuine lifted cusp slopes and pre-geometrization hyperbolicity

The lifted hyperbolic metric on \(E_G\) has volume \(|G|\operatorname{Vol}(E)\), and the full lifted fixed cusp neighborhoods remain disjoint. At every genuine \(i\)-th lifted torus the filling slope is the primitive lift of \(m_i\mu_i\), by the old marked-cover proof; on the lifted flat torus its translation vector is precisely \(m_i\) times the base meridian translation vector. No maximalization or Euclidean finger move is made. Thus the minimum actual length for the full set of simultaneous fillings is exactly \(L\).

For \(L>6\), [Lackenby, *Word hyperbolic Dehn surgery*, Theorem 3.1, physical PDF p. 2 statement and §3 proof](https://people.maths.ox.ac.uk/lackenby/word8-12.pdf#page=2) gives a closed orientable irreducible atoroidal non-Seifert manifold. Its actual computed first Betti number is \(1+|G|(r-1-\sum_i1/m_i)\ge1\) since \(r\ge2\) and all orders are at least two. It is Haken: represent a nonzero oriented second homology class dual to an integral first cohomology class by embedded oriented closed surfaces, compress along actual disks until incompressible, and discard spheres by irreducibility. The process preserves the class, terminates since each compression decreases the sum of \(2g-1\) over positive-genus components and leaves at least one positive-genus incompressible component (the Loop Theorem identifies disk and group incompressibility). [Thurston’s Haken hyperbolization, in McMullen, *Riemann surfaces and the geometrization of 3-manifolds*, Theorem 3.1, physical PDF p. 7](https://people.math.harvard.edu/~ctm/papers/home/text/papers/rs/rs.pdf#page=7) then gives the hyperbolic metric by the Haken theorem. The hyperbolicity step does not use recognition of non-Haken closed manifolds or a general Poincaré theorem.

## 2. Exact homology together with uniform degree-normalized volume bounds

With that genuine hyperbolic metric available, apply [Futer–Kalfagianni–Purcell, *Dehn filling, volume, and the Jones polynomial*, Theorem 1.1, physical PDF p. 2](https://users.monash.edu/~jpurcell/papers/futer-kalfagianni-purcell.pdf#page=2) to the single simultaneous actual fill on all lifted horotori when \(L>2\pi\). Its lower bound applies to \(E_G\) with its lifted, not necessarily maximal, disjoint neighborhoods, and [Thurston, *Geometry and Topology of 3-Manifolds*, Theorem 6.5.6](https://library.slmath.org/nonmsri/gt3m/PDF/Thurston-gt3m.pdf#page=151) gives the strict upper bound because the actual nonempty filling changes the cusped manifold to a closed one. Divide by the genuine covering degree \(|G|\). The resulting degree-normalized deficit is at most \(6\pi^2\operatorname{Vol}(E)/L^2\), using \(1-(1-t)^{3/2}\le3t/2\) for \(0\le t\le1\). Along the given families \(L\to\infty\); moreover \(|G|\ge\max_i m_i\), and the exact homology formula gives \(b_1(M_G)/|G|=|G|^{-1}+r-1-\sum_i1/m_i\to r-1\). These two normalized limits give the claimed density. Both the true diagonal cyclic quotients and the true product quotients of the \(r\) old meridians give such families; no claim is made for arbitrary covers of the original manifold.