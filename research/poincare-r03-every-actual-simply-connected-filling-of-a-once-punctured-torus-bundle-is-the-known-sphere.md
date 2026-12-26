# Every actual simply connected filling of a once-punctured torus bundle is the known sphere

**R594 — a portable genuine genus-one fibre recognition, without a lens surgery assumption.** Supply an actual compact connected oriented once-punctured-torus bundle \(M\to S^1\) with its one boundary torus, and any actual ordinary solid-torus filling \(Q=M(\gamma)\) that is a closed simply connected oriented three-manifold. Then \(Q\) is homeomorphic to the independently known sphere. More precisely the actual bundle exterior is homeomorphic to one of the genuine known-sphere genus-one Hopf-plumbed knot exteriors (the trefoil or figure-eight, allowing mirror/orientation comparison), and the actual filling slope under this comparison must be the true meridian of that known-sphere knot. In particular any actual simply connected closed source with a genus-one fibered knot is the known sphere. No occurrence of a genus-one fibre or reduction of higher-genus fibres is asserted.

## 1. Actual boundary homology and the two integral conjugacy classes

Choose the true compact fibre \(F=T^2-\operatorname{int}D^2\). Its orientation-preserving monodromy can be represented by a diffeomorphism \(f\) fixing a whole boundary collar: isotope its orientation-preserving circle restriction to the identity and extend that isotope through a real fibre collar, then use collar straightening. This makes an actual bundle comparison of the mapping tori, carrying the supplied attaching mark. In these real product boundary coordinates let \(\lambda=\partial F\) and let \(\mu\) be the time section at a fixed boundary point. These give a primitive basis on the actual boundary. Write \(A=f_*\in SL_2(\mathbb Z)\). The Wang sequence, split by this actual section, gives
\[
 H_1(M;\mathbb Z)\cong\mathbb Z\langle\mu\rangle\oplus
              \operatorname{coker}(A-I),\qquad [\lambda]=0.
\]
The latter equality is the actual oriented fibre chain. Thus for a genuine primitive attaching rim \(\gamma=r\mu+s\lambda\), ordinary solid-torus Mayer--Vietoris gives
\[
 H_1(Q;\mathbb Z)\cong (\mathbb Z/r)\oplus\operatorname{coker}(A-I).
\]
In the supplied simply connected \(Q\) this vanishes, and hence \(|r|=1\) and \(\det(A-I)=2-\operatorname{tr}(A)=\pm1\). In particular the actual trace is \(1\) or \(3\).

Here is an elementary integral conjugacy proof with no rational-to-integral orbit inference. For either trace \(u=1,3\) the polynomial \(z^2-uz+1\) is irreducible over \(\mathbb Q\). Choose an actual nonzero rational vector \(v\); \(v,Av\) are independent, as a rational eigenvalue would contradict irreducibility. Regard the rational two-plane as the quadratic field \(K=\mathbb Q[\alpha]\), with \(\alpha\) acting by the actual \(A\) and \(\alpha^2-u\alpha+1=0\). The inverse image \(I\subset K\) of the actual integral lattice \(\mathbb Z^2\) spans \(K\), is finitely generated over \(\mathbb Z\), and is stable under \(\mathbb Z[\alpha]\). Some nonzero integer multiple \(dI\) is therefore a nonzero integral ideal in \(O=\mathbb Z[\alpha]\).

In the trace-one case \(O=\mathbb Z[(1+\sqrt{-3})/2]\). In the trace-three case \(O=\mathbb Z[(1+\sqrt5)/2]\), since one may take \(\alpha=(3+\sqrt5)/2\) and subtract \(1\), or use its conjugate. Both displayed orders are norm-Euclidean: in the basis \(1,\beta\), round both rational coefficients of any element of \(K\) to nearest integers. The error \(a+b\beta\) satisfies \(|a|,|b|\le1/2\); its absolute norm is \(|a^2+ab+b^2|\le3/4<1\) in the trace-one case, and \(|a^2+ab-b^2|\le3/4<1\) in the trace-three case. Apply this rounding to a quotient to give Euclidean division in the absolute integral norm. Thus every nonzero ideal is principal. Consequently \(I=wO\) for some \(w\in K^\times\). The images of \(w,w\alpha\) are an actual integral basis of the original lattice, and the matrix of \(A\) is
\[
 \begin{pmatrix}0&-1\\1&u\end{pmatrix}.
\]
So there is one \(GL_2(\mathbb Z)\)-conjugacy class for each trace; determinant-negative conjugacies correspond to actual orientation-reversing fibre comparisons, allowed when identifying the underlying sphere.

## 2. Genuine known-sphere model bundles and the exact boundary shear

For actual models start with the disk open book of the independently known sphere and positively stabilize once, giving an ordinary positive Hopf annular page. Next stabilize along an actual spanning interval of that annulus, with either sign. The resulting page is the real once-punctured torus, and the new and old core curves \(a,b\) intersect once. These stabilizations preserve the underlying known sphere, with monodromy \(T_aT_b\) or \(T_aT_b^{-1}\), by the actual Murasugi/Hopf construction in [Etnyre, *Lectures on open book decompositions and contact structures*, Definition 2.19 and Corollary 2.21, printed and physical page 8](https://etnyre.math.gatech.edu/preprints/papers/oblec.pdf#page=8). Exercise 2.23 there gives the genus-one knot models; their identification as the Hopf-plumbed trefoil/figure-eight types also appears in [Baker--Johnson--Klodginski, *Tunnel number one, genus-one fibered knots*, §1, printed and physical page 1](https://intlpress.com/site/pub/files/_fulltext/journals/cag/2009/0017/0001/CAG-2009-0017-0001-a001.pdf#page=1), citing González-Acuña's 1970 known-sphere theorem. The actual model boundary curves \(\lambda_0,\mu_0\) are its page boundary and true ordinary binding meridian. In a suitable symplectic basis the two twists act as
\[
 T_a=\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad
 T_b=\begin{pmatrix}1&0\\-1&1\end{pmatrix};
\]
the model traces are respectively \(1\) and \(3\). Both model mapping tori are actual exteriors \(M_0\) of a knot \(C_0\) in the independently known sphere, with the selected physical meridional filling giving that sphere.

By §1 the actual \(A\) and appropriate model matrix are conjugate in \(GL_2(\mathbb Z)\). Every such matrix is represented by an actual surface diffeomorphism of the once-holed torus: realize the integral linear automorphism of the capped torus fixing its marked cap point, blow that point up to a boundary circle, and identify the original holed surface by the ordinary fibre collar. Conjugate the supplied true monodromy by this map. We explain why equality of the capped matrices gives a genuine bundle comparison, not just a group isomorphism.

The elementary torus mapping class theorem identifies its diffeomorphism isotopy classes with their integral homology matrices. To get its marked point version take an ordinary torus isotope \(h_t\) between the two capped maps, both fixing the marked cap point \(0\), and replace it in fixed group coordinates by \(h_t(x)-h_t(0)\). This isotope fixes the cap point throughout and has the same endpoints. Extend the two boundary-fixed monodromies across their caps by the identity before using this theorem, after rechoosing collar-fixed representatives if needed. Blowing up the marked point gives a genuine isotope on the compact once-holed torus preserving its boundary setwise, though not necessarily pointwise. Explicitly, the blow-up map of a diffeomorphism fixing the origin, written in polar coordinates, extends at \(r=0\) by its normalized derivative on tangent directions; the extension works smoothly throughout the compact isotope. The actual holed surface is identified with this blow-up by expanding the cap's punctured collar; both endpoint maps are the identity on that collar. Thus equality of matrices gives a genuine boundary-setwise isotope between the actual fibre maps.

Equivalently, in the group of maps fixing the boundary pointwise, their difference can be only a power of the actual full boundary Dehn twist. Indeed the boundary path of the preceding setwise isotope for two boundary-fixed endpoints is a loop in the orientation-preserving circle diffeomorphism group. Lift its angle maps to increasing maps of \(\mathbb R\) with \(h_t(x+1)=h_t(x)+1\), starting at the identity. At the end the lift is \(x+j\) for an integer \(j\). Extend its inverse lifts through a true collar by a cutoff angle displacement (a convex interpolation of increasing lifts is increasing at every collar height); the final collar map is precisely a full boundary twist of exponent \(\pm j\). Composing the isotope with this actual collar correction makes it boundary-pointwise. This verifies the possible boundary twist without assuming it extends across the old solid-torus filling.

The boundary-setwise isotope already constructs a genuine bundle homeomorphism between the original \(M\) and the selected known-sphere exterior \(M_0\): if \(g_t\) joins the identity to \(f_0^{-1}f\), the map \((x,t)\mapsto(g_t(x),t)\) between the actual mapping-torus cylinders respects their physical seams \((x,1)\sim(f(x),0)\) and \((y,1)\sim(f_0(y),0)\), since \(f_0g_1=f\). Include the genuine fibre conjugacy first. This homeomorphism carries the page rim to \(\pm\lambda_0\), and because it covers the time circle with degree one it carries the boundary time section to \(\mu_0+j'\lambda_0\) for some integer \(j'\). Consequently the supplied actual filling on \(M\) is under this comparison the genuine slope \(\mu_0+n\lambda_0\) up to sign, for an integer \(n\), by \(|r|=1\). There is no assumption that a boundary twist fixes that filling mark.

## 3. The nonzero shear cannot yield a simply connected actual cap

The model Alexander polynomials come from the action on homology of their true infinite cyclic fibre covers:
\[
 \Delta_{C_0}(t)=
 \begin{cases}
 t-1+t^{-1}, &u=1,\\
 -t+3-t^{-1},&u=3,
 \end{cases}
\]
normalized by \(\Delta(1)=1\). Indeed \(t^{-1}\det(tI-A_0)=t-u+t^{-1}\), and only the sign in the second row is needed for normalization. Thus both genuine model knots are nontrivial and \(\Delta''_{C_0}(1)/2=+1\) or \(-1\), respectively.

If \(n\ne0\), the ordinary comparison in §2 identifies the actual \(Q\) with true \(1/n\) surgery on the selected independently known-sphere knot, up to possible orientation reversal. Casson's integral homology sphere surgery formula gives
\[
 \lambda_{\rm Casson}(S^3_{1/n}(C_0))=
       n\,\Delta''_{C_0}(1)/2=\pm n .
\]
This very nonzero-derivative Property-P consequence from Casson is recorded explicitly in the second-page remarks of [Kronheimer--Mrowka, *Witten's conjecture and Property P*](https://people.math.harvard.edu/~kronheim/wittenp.pdf#page=2). The rational surgery formula with \(p=1\) is also the \(S^3_{1/n}(U)=S^3\) specialization of the [actual Casson--Walker formula used in the same-signed rational lens recognition](poincare-r03-an-actual-simply-connected-source-with-a-same-signed-rational-unknot-lens-surgery-is-the-known-sphere.md), with the usual integral Casson normalization. The actual simply connected \(Q\) has Casson invariant zero, since there are no irreducible \(SU(2)\)-representations and its trivial representation is isolated and nondegenerate (first homology vanishes). This contradicts every \(n\ne0\), also after orientation reversal. This argument uses neither a recognition of unknown homotopy spheres by geometrization nor existence of a second lens filling.

Hence the actual mark \(n\) is zero. The genuine ordinary filling is now the true meridional restoration of a knot in the independently known sphere, so \(Q\) is that very known sphere up to homeomorphism. Taking \(M\) to be the exterior of an actually supplied genus-one fibered knot proves the derivative. No claim is made that an arbitrary simply connected source supplies a genus-one fibration. \(\square\)
