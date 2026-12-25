# The actual wrapped even five-track cut has an off-unit Alexander root and is not Seifert

Supply the genuine nonprimitive even three-return antipodal-annulus planar chart in its [actual wrapped size-five branch](poincare-r03-the-actual-even-three-return-antipodal-annulus-cut-has-one-possible-finite-homology-sphere-filling.md#2-exact-wrapped-heights-and-the-genuine-restoring-obstruction), with \(j=2m\), short true inverse \(5q=3m+\epsilon\), \(m\ge8\) even and \(\epsilon=\pm1\). Let \(S\) be its actual annular cut and put \(L_0=m+\epsilon\), which is odd and at least seven. In the actual primitive class its symmetrically normalized Alexander polynomial is
\[
 \Delta_S(t)=
       \frac{t^{L_0}+t^{-L_0}+t^2+t^{-2}+1}
            {t^2+t+1+t^{-1}+t^{-2}} .
\]
It has a genuine negative real root less than \(-1\). Thus the actual fibre monodromy on integral first homology has spectral radius greater than one, and \(S\) is **not** Seifert fibred. No atoroidality, hyperbolicity, named JSJ torus, or assertion of chart occurrence is made.

## 1. Group the actual track reads between successive marked visits

The [actual marked fibre calculation](poincare-r03-an-actual-nonprimitive-coherent-planar-cut-has-a-marked-fibre-genus-and-a-strict-finite-filling-screen.md#1-the-actual-lens-dual-primitive-fibre-and-alexander-heights) uses its genuine \(x,f\)-handlebody read, with one actual positive \(x\) per retained track and an extra \(f\) *after* \(x\) at the five marked visits. Thus \(R_x(t)=\sum_{i=0}^{j-1}t^{h_i}\), where \(h_i\) is the preceding true primitive degree at that actual \(x\). A normal track contributes \(+5\) to the degree; the extra letter contributes \(-j\). In this genuine wrapped branch the five marked angular addresses in increasing chronological order are
\[
                                0,\ 4q-j,\ q,\ 2q,\ 3q ,
\]
and the heights immediately before their \(x\)-letters are respectively
\[
                          H_i=0,\ 4\epsilon,\ -m+\epsilon,\ 2\epsilon,\ m+3\epsilon .
\]
These are the actual marked addresses already computed from the true successor in the [wrapped height theorem](poincare-r03-the-actual-even-three-return-antipodal-annulus-cut-has-one-possible-finite-homology-sphere-filling.md#2-exact-wrapped-heights-and-the-genuine-restoring-obstruction).

For each true consecutive marked gap of length \(G_i\) (including the last wrap), take the old height terms from *after* the first marked visit through the next marked visit inclusive. Their exponents are \(H_i+5\ell-j\), for \(1\le\ell\le G_i\). This counts each actual track once: the true extra \(f\) is only at the first marked visit, and the last included height is before the next extra letter. Hence \(H_{i+1}=H_i+5G_i-j\), with cyclic indices, and
\[
 (t^5-1)R_x(t)
    =\sum_i\left(t^{H_{i+1}+5}-t^{H_i+5-j}\right)
    =t^{5-j}(t^j-1)\sum_i t^{H_i}.
\]
The true Fox calculation gives
\(\Delta_S(t)(1+t+\cdots+t^{j-1})\doteq R_x(t)\).
Consequently \(\Delta_S(t)\doteq\sum_i t^{H_i}/(1+t+\cdots+t^4)\), where \(\doteq\) means equality up to a Laurent unit. Subtract \(2\epsilon\) from the five numerator heights; they become the symmetric set \(\{0,\pm2,\pm(m+\epsilon)\}\). The corresponding symmetric denominator is \(t^2+t+1+t^{-1}+t^{-2}\), yielding the displayed polynomial with \(\Delta_S(1)=1\). Integrality also follows directly: \(m+\epsilon\equiv\pm1\bmod5\) from \(5q=3m+\epsilon\), so the numerator exponents represent all five residues modulo \(5\), and the denominator divides after a Laurent shift.

For \(t=-e^s\) with \(s\ge0\) the numerator equals
\[
                       -2\cosh(L_0s)+2\cosh(2s)+1.
\]
It is \(1\) at \(s=0\) and tends to \(-\infty\), since \(L_0>2\); its derivative for \(s>0\) is strictly negative for the same reason. The denominator never vanishes there (after multiplication by \(t^2\) it is \((t^5-1)/(t-1)>0\) at these real negative \(t\)). Thus the actual polynomial has a root \(t<-1\), indeed exactly one on that half-line. The genuine primitive surface bundle of \(S\) in the marked fibre theorem identifies its integral Alexander module with the actual first homology of the fibre, with deck action the monodromy or its inverse by orientation. The polynomial is the characteristic determinant of that action, with the two choices related by reciprocity. The off-unit root proves the stated spectral-radius claim.

## 2. An actual Seifert fibre would force finite-order homological monodromy

Suppose the same true \(S\) had a Seifert fibration. The actual regular fibre defines an infinite cyclic subgroup \(\langle h\rangle\): a boundary regular fibre is a nonzero slope in the actual incompressible torus, and every interior ordinary fibre is conjugate to it up to orientation. Transport in the genuine Seifert fibration makes \(\langle h\rangle\) normal, with conjugation taking \(h\) to \(h\) or \(h^{-1}\); this includes the possibility of a nonorientable base. The group of the actual surface bundle is \(K\rtimes\mathbb Z\), with \(K\) the free group of rank \(2g\ge2\) of its connected one-boundary fibre, and let \(\phi\) be the genuine primitive projection.

If \(\phi(h)=0\), the infinite cyclic subgroup lies in \(K\) and is normalized there by all of \(K\). In a free group the normalizer of such a cyclic subgroup is cyclic: in its genuine Cayley tree it preserves the axis of a nontrivial generator, acts there by translations because any reflection fixes a vertex or reverses an edge, and acts faithfully on that axis by freeness of the Cayley action. This would make \(K\) cyclic, contradiction. Thus \(d=\phi(h)\ne0\). Conjugation cannot invert \(h\) since it preserves \(\phi(h)\), so \(h\) is central. Choose an actual bundle generator \(u\) with \(\phi(u)=1\), and write \(h=k u^d\) for \(k\in K\). Its conjugation on \(H_1(K;\mathbb Z)\) is the \(d\)-th power of the actual monodromy action, because conjugation by \(k\) is trivial there. Centrality says that power is the identity. Its eigenvalues must all have modulus one, contrary to §1. Thus the indicated actual cut is not Seifert. This uses its actual fibre and the injected genuine boundary, not any asserted classification of unknown lens exteriors.