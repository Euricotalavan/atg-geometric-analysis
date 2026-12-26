# An actual fibration of the two-unlink rotation quotient recognizes the source if one good primary monodromy is unipotent

**R592 — conditional geometric recognition from a genuine fibration, not existence of a fibre direction.** Supply the actual two-unlink pullback over the independently known sphere with actual simply connected intermediate \(Q\) and ordinary rotation quotient \(W\) as in the [actual primitive cyclic-direction theorem](poincare-r03-every-actual-primitive-cyclic-direction-of-the-two-unlink-rotation-quotient-has-an-exact-primary-tower-and-augmentation-alexander-register.md). Suppose there is a genuine fibration of the actual \(W\) over the circle with connected closed surface fibre \(F\) and actual return map \(m:F\to F\). If the true monodromy on \(H_1(F;\mathbb F_p)\) is unipotent at **one** good prime \(p\) of the [exact cofinite-primary criterion](poincare-r03-the-actual-two-unlink-ordinary-rotation-quotient-has-the-same-integral-nilpotent-residual-quotient-at-all-but-finitely-many-primes.md), then the actual \(Q\) is the known sphere. In fact the fibre must be a torus, its actual integral homological return has trace two, and \(\pi_1W\) is nilpotent of class at most two. The same conclusion holds under the supplied genus-one fibre hypothesis alone.

More generally, for any actual such fibration of \(W\), its genuine integral homological monodromy satisfies
\[
     \det(tI-m_*|_{H_1(F;\mathbb Z)})=(t-1)^2 R(t),
            \qquad R(1)\ne 0 ,
\tag{1}
\]
where \(R\in\mathbb Z[t]\) and no good prime divides \(R(1)\). If the actual simply connected \(Q\) were nonstandard, its supplied fibre would therefore have genus at least two and its actual homological monodromy could not be unipotent at any good prime. We do not assert that every actual \(W\) is fibred, or that general fibre monodromy has this unipotence property.

## 1. Actual cyclic monodromy and its primary restriction

The actual \(W\) is orientable, so its closed fibre is oriented using its ordinary oriented base circle and total orientation, and the true return preserves that orientation. In particular the integral first homology of the fibre is free of rank \(2g\), with \(g\) its genus. The genuine fibration induces the actual primitive integral character \(\chi:\pi_1W\to\mathbb Z\), because the fibre is connected. Its actual ordinary \(p^j\)-cyclic layer is precisely the genuine mapping torus of the \(p^j\)-fold return \(m^{p^j}\); this follows by pulling back the actual bundle along that circle covering and using its true return charts. The ordinary bundle Wang sequence over \(\mathbb F_p\) gives
\[
 \beta_1(W_{\chi,j};\mathbb F_p)
       =1+\dim_{\mathbb F_p}\ker(m_*^{p^j}-I\mid H_1(F;\mathbb F_p)).
\tag{2}
\]
Indeed on the ordinary connected fibre \(H_0\) the return is identity, giving one additional dimension, while on finite-dimensional \(H_1\) the kernel and cokernel dimensions of the return difference agree. This is an actual cyclic bundle calculation, not an abstract assertion of fibering from a character.

For every good prime the actual tower theorem gives that left side exactly three for all \(j\ge1\). If \(m_*\) is unipotent modulo one such prime, its some \(p^j\)-th power is identity: write \(m_*=I+B\) with \(B\) nilpotent over that field, and use \((I+B)^{p^j}=I+B^{p^j}\). For sufficiently large \(j\), (2) now gives \(3=1+2g\), so \(g=1\).

For any supplied fibre genus \(g\), the genuine infinite cyclic cover in this particular character is the actual fibre-times-line space; its first homology with the true cyclic deck action is the finite vector space \(H_1(F;\mathbb F_p)\) with action of the true return (or its inverse under opposite base convention). Thus its augmentation primary length in the primitive-direction theorem is exactly the multiplicity of the eigenvalue one of the homological return, for every good prime. Inversion would give the same multiplicity. It is exactly two, by that theorem. The monodromy matrix is integral, so its monic characteristic polynomial has an integral factorization \((t-1)^a R(t)\) with \(a\ge0\) and \(R(1)\ne0\), by repeatedly dividing by the monic polynomial \(t-1\). At every prime not dividing \(R(1)\), the reduction has multiplicity exactly \(a\) at one. Since the good-prime set is cofinite, at least one such prime is good, proving \(a=2\). At any good prime the known multiplicity remains two, so none can divide \(R(1)\). This proves (1).

## 2. Actual genus-one recognition and the retained scope

For the genus-one fibre the true orientation-preserving integral homological return is a matrix \(M\in\mathrm{SL}_2(\mathbb Z)\). By (1) its characteristic polynomial is exactly \((t-1)^2\), since its degree is two; equivalently its trace is exactly two and its determinant is one. Alternatively, each good prime by (2) already forces \(M^{p^j}=I\) modulo that prime for \(j\ge1\), hence its trace is two modulo every good prime and therefore exactly two as an integer. This uses cofinitely many good primes, not just one residue of its trace.

The actual group of this torus bundle is the genuine semidirect product \(\mathbb Z^2\rtimes_M\mathbb Z\), by its real fibre inclusion and return chart (the homotopy exact sequence of the actual bundle gives the injective fibre group and the extension by \(\mathbb Z\), split by a chosen loop of character one). The actual action on the fibre group is the integral homology return because the fibre group itself is abelian. Cayley-Hamilton gives \((M-I)^2=0\). In the actual semidirect product all commutators lie in \((M-I)\mathbb Z^2\) inside the abelian fibre subgroup, and that image is fixed pointwise by \(M\) because \((M-I)^2=0\). It is therefore central, so the actual ordinary group is nilpotent of class at most two. The [pre-Poincare actual virtually nilpotent rotation-quotient recognition theorem](poincare-r03-an-actual-two-unlink-pullback-with-virtually-nilpotent-ordinary-rotation-quotient-recognizes-its-simply-connected-source.md) applies to this *actual* group and supplied simply connected intermediate, recognizing \(Q\) as the independently known sphere.

Thus the unipotent primary return criterion, and in particular a supplied torus fibre, are genuine sufficient recognition conditions. In the remaining hypothetical nonstandard row with a supplied fibration, its genus must be at least two and its monodromy modulus cannot be unipotent at any good prime, as asserted. This proves no general existence of such fibrations or unipotent returns. \(\square\)
