# The actual deep-anchor meridian filling has a uniform first-order volume deficit

Use the [bilaterally pared-acyl deep-anchor family](poincare-r03-bilaterally-acyl-deep-anchor-powers-have-linear-cusp-and-hyperbolic-volume-growth.md) with its actual one-cuff exterior \(E_n\) and its actual original meridian filling \(M_n\). Let \(L_n\) be the normalized length of that genuine old meridian on the exterior cusp; it is \(\Theta(\sqrt{|n|})\). For large \(|n|\), let \(\ell_n\) be the length of the resulting geodesic in the old \(c\)-knot class. Then
\[
 \operatorname{Vol}(\operatorname{int}E_n)-\operatorname{Vol}(M_n)
    =\frac{\pi^2}{L_n^2}+O(L_n^{-4}),\qquad
 \ell_n=\frac{2\pi}{L_n^2}+O(L_n^{-4}).
\]
The error constants here are universal for sufficiently long normalized slopes. Thus the deficit is positive and \(\Theta(|n|^{-1})\), equals \((\pi/2)\ell_n+O(|n|^{-2})\), and the closed volumes are \(\Theta(|n|)\). No normalization of the outgoing surface-framed slope is being used in place of the old meridian.

## 1. Apply the uniform estimate on the actual varying exteriors

The exterior is orientable and complete hyperbolic of finite volume, its entire boundary consists of the one genuine cusp torus, and the primitive filling class is exactly the old tube meridian. Its \(L_n\) tends to infinity, so the [Hodgson–Kerckhoff, *The shape of hyperbolic Dehn surgery space*, Theorem 5.11, physical PDF p. 54](https://msp.org/gt/2008/12-2/gt-v12-n2-p09-p.pdf#page=54) radial deformation applies, from angle \(0\) at the complete structure to angle \(2\pi\) along this actual meridian. For one genuine slope the total normalized length in their convention is just \(L=L_n\). The actual old filling is the hyperbolic endpoint; uniqueness identifies this metric with the hyperbolic metric of the same marked filling, and the genuine added core is isotopic to the old knot \(c\). This is not an application of a fixed-exterior asymptotic theorem to a varying \(E_n\).

Use their \(x=\alpha^2/L^2\) and visual area \(A\) during the deformation. [Their §5.4, Equation (43), physical PDF pp. 47–48](https://msp.org/gt/2008/12-2/gt-v12-n2-p09-p.pdf#page=48) bounds \(x\) between the two universal functions \(f(z),\widetilde f(z)\), with \(z\in[1/\sqrt3,1]\) and
\[
 A=\frac1{H(z)}
   =3.3957\,\frac{z(1-z^2)}{1+z^2}.
\]
Both \(f,\widetilde f\) are \(3.3957(1-z)\) times exponentials of integrals between \(1\) and \(z\) of the specified rational functions. Both integrands are smooth in a fixed neighborhood of \(1\), so both exponentials are \(1+O(1-z)\). The same linear expansion holds for \(A\). For \(x\) sufficiently small, the positive lower bounding function on the compact subintervals below \(1\) first puts \(z\) near \(1\), and its linear lower bound there gives \(1-z=O(x)\). Hence the sandwich proves
\[
                         A=x+O(x^2)
\]
uniformly on the **entire true cone path** \(0\le x\le (2\pi)^2/L^2\), once \(L\) is large enough. The constants depend only on these universal functions, not on the original exterior or on \(\alpha\).

## 2. Integrate through the true meridian fill

The actual one-core Schläfli formula is [Lemma 5.9 and §5.5, physical PDF pp. 50 and 54–55](https://msp.org/gt/2008/12-2/gt-v12-n2-p09-p.pdf#page=50). In their \(x\)-parametrization the volume drop is
\[
 \int_0^{4\pi^2/L^2}\frac{A(x)}{4x}\,dx
     =\frac{\pi^2}{L^2}+O(L^{-4}).
\]
At the final smooth angle the visual area is \(2\pi\) times the true core length, as in [Theorem 5.12 and Corollary 5.13, physical PDF pp. 55–57](https://msp.org/gt/2008/12-2/gt-v12-n2-p09-p.pdf#page=55). Substituting the endpoint \(x=4\pi^2/L^2\) into \(A=x+O(x^2)\) gives the other expansion. Since \(L_n^2\) is comparable to \(|n|\) by the actual cusp and meridian theorem, the claimed absolute errors and the two volume orders follow. The argument does not assert existence of a further leading constant for \(L_n^2/|n|\).
