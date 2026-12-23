# Actual complementary pages bound all positive seams of the general four-holed parent

Use the supplied actual near four-holed compressible pocket and far opposite bank of the [general fixed-parent theorem, §§1–3](poincare-r03-a-general-actual-compressible-four-holed-near-pocket-has-a-fixed-atoroidal-parent.md), including its residual cyclic criterion for simplicity. Thus the fixed compact \(N\) has an actual genus-two boundary \(S\), two actual inward annuli \(P_1,P_2\) there, and real proper complementary pages \(W_j\) from the original genus-\(g\) level. Give \(N\) its compact hyperbolic metric with totally geodesic \(S\). Write \(\gamma_i\) for the core of the actual \(P_i\), and \(\ell(c)\) for the translation length of an original \(B\)-cuff in the cover of the closed hyperbolic double corresponding to the unchanged actual \(\pi_1 B\). Then
\[
  \sum_{c\in \partial Y}\ell(c)
       =2\bigl(\ell_S(\gamma_1)+\ell_S(\gamma_2)\bigr)
       \ \le\ \frac{4\pi(g-2)}{\sinh U_2},
  \qquad U_2=\tfrac18\log 3 .
\]
Unlike the corresponding product-pocket estimate, this uses only the actual complementary pages, which can have multiple rims; no residual product block or ideal-cusp geometry in \(N\) is assumed.

## 1. Apply the collar inequality to every actual complementary page

As proved in §2 of that parent theorem, each real \(W_j\) is properly embedded, \(\pi_1\)-injective and homotopically boundary-incompressible in this actual \(N\). The last fact uses each individual old rim line in the universal lift of \(W_j\): the embedded boundary tree allows only one such line on a given actual \(\partial N\) lift. It therefore excludes homotopy into \(S\) of every proper essential arc even if the two downstairs rims are parallel on \(S\).

In the geodesic-boundary metric take the inward \(S\)-collar of width \(U_2\), half the bound \(\frac14\log(1-4/\chi(S))\) used in [Lackenby §2, PDF p. 6](https://msp.org/gt/2002/6-2/gt-v6-n2-p10-p.pdf#page=6). [Claims 4–6, PDF pp. 6–7](https://msp.org/gt/2002/6-2/gt-v6-n2-p10-p.pdf#page=6) give a least-area realization of each \(W_j\) in its marked relative homotopy class, with geodesic boundary and curvature at most \(-1\). Their collar argument applies to each whole realized page: a first intrinsic collision of normal collars provides an essential source arc in the ambient collar, contradicting the verified homotopical boundary incompressibility. The source collars can count different boundary components winding on the same downstairs geodesic, because an intrinsic collision would still be a genuine essential source arc. The argument does not assert injectivity of these homotoped collars into the ambient manifold or pairwise disjointness among the different realized pages. Normal Jacobi comparison and Gauss–Bonnet give
\[
 \sinh U_2\cdot \sum_{d\in\partial W_j}\ell_S([d])
           \ \le\ 2\pi|\chi(W_j)| .
\]
The sum is with each actual old source rim counted once. All the \(W_j\) have negative Euler characteristic, and their union together with \(Y\) is the original level glued on circles, so \(\sum_j|\chi(W_j)|=2g-4\).

## 2. Return the positive lengths to the true original B marking

Each \(\gamma_i\) is simple and essential in \(S\), since cutting the two actual annular cores leaves the connected \(Y\) after collars. Its geometric length is that of its marked geodesic on \(S\). Each of its two old cuff ends is transported by the actual \(P_i\) to this core traversed once, with its possibly reversed orientation. These are the corresponding original old \(B\)-cuff classes under the genuine vertex inclusion \(B\hookrightarrow N\) on fundamental groups. Translation lengths in the totally geodesic \(S\), the double, and the actual cover of the double for \(\pi_1 B\) agree for these marked conjugacy classes, since all use the same hyperbolic isometry for a chosen lift up to conjugacy, and these elements are nontrivial loxodromics. There is no identification of the two rim markings inside \(B\). Summing the source bounds yields precisely the claimed estimate.