# The actual simple-threefold boundary lifting group is faithfully detected by its singleton-marked class after forgetting all ramified marks

**R717 exact relative-kernel reduction.** Supply an actual connected simple-threefold branched surface cover \(p:F\to S^2\) with \(N\ge6\) actual simple branch values, all ramified preimages \(R\) and singleton preimages \(J\) genuinely marked on the upper surface. Let \(L_p\) denote the actual liftable lower marked mapping class group, and let \(C_p\) denote its actual compatible upper full-\((R,J)\)-marked mapping class image. Then the genuine forgetting homomorphism
\[
 C_p\longrightarrow \operatorname{Mod}(F,J)
\]
is injective. In particular there is no nontrivial actual fully marked compatible class ordinary isotopic to identity with the J marks stationary after forgetting R. The conclusion concerns actual relative mapping classes, not just absolute trajectory homology and not the two-bank product with ordinary marked extension gauges. It sharply reduces any stationary-singleton constructive strategy: a same-source move fixing the actual singleton knot must employ genuine pair-bank comparisons or other geometry, not an arbitrary nontrivial element of that literal boundary kernel. No such pair-bank intersection is characterized here.

The hypothesis \(N\ge6\) is explicit. In the actual bridge notation \(N=2g+4\), this includes all positive-genus supplied covers. We make no use of the Euclidean four-cone sphere case. The two-strand lower bridge sphere case has upper genus zero and is separate from any nonstandard simply connected source splitting. No use of the Poincare conjecture.

## 1. The true orbifold covering

Give the known lower sphere an oriented cone orbifold structure with a cone point of order two at each actual branch value. Give the actual upper surface the cone structure of order two at each actual singleton point \(J\), no cone (order one) at each ramified point \(R\). The underlying spaces and marked positions are exactly those of the given cover. The local form at a singleton is genuine degree one with the same cone group; the actual ramified local degree-two chart is the quotient disk by its order-two rotation. Thus the supplied map is an actual unbranched connected degree-three **orbifold** covering, not just a map of topological punctured surfaces with proposed group homomorphism. In particular the true orbifold group
\[
G=\pi_1^{\rm orb}(S^2;\,(2,\ldots,2)),\qquad
H=\pi_1^{\rm orb}(F;\ J\text{ order }2)
\]
identifies \(H\) by the actual covering with the genuine index-three subgroup of \(G\) given by the stabilizer of a chosen sheet of the actual ordinary monodromy. One may check this directly by starting with the ordinary punctured sphere and actual ordinary punctured cover, killing the squares of the actual lower meridians; each genuine ordinary upper meridian on a ramified branch chart projects to one such square and becomes trivial, while each genuine singleton meridian projects once to the lower meridian and its square is killed. These are exactly the prescribed local orbifold covering relations. No accidental removal of a genuine singleton mark occurs.

The lower Euler characteristic is \(2-N/2<0\). By the classical orientable cone-orbifold uniformization it is a closed hyperbolic orbifold; the true universal orbifold cover is the hyperbolic plane, with actual discrete orientation-preserving deck group G. The actual transitive simple-threefold surface monodromy is full \(S_3\) because it contains transpositions, so the genuine connected regular sixfold boundary cover corresponds to the normal core \(H_0=\bigcap_{g\in G}gHg^{-1}\) of index six. All actual local nontrivial cone groups inject into the permutation group \(S_3\), so this genuine orbifold cover has no cone points. It is a compact closed orientable hyperbolic surface of Euler characteristic \(6(2-N/2)<0\). Thus \(H_0\) is a non-elementary cocompact torsionfree Fuchsian subgroup, in particular contains two hyperbolic elements with distinct axes. Their individual centralizers in orientation-preserving hyperbolic plane isometries consist of translations along their respective axes, so the centralizer of their pair is trivial. Hence
\[
 C_G(H_0)=1.
\tag{1}
\]
This argument avoids a false unique-root assumption about elliptic cone meridians.

For the classical cone-orbifold mapping class and uniformization input use the primary Farb–Mosher, *Convex cocompact subgroups of mapping class groups*, Geometry & Topology 6 (2002), 91–152, §7 final cone orbifold discussion, printed pp148–149, https://msp.org/gt/2002/6-1/gt-v6-n1-p05-p.pdf. Their actual text states the identification of mapping class group of the surface with cone-point weight roster marked, the negative-Euler hyperbolic uniformization of its universal orbifold cover, and the orbifold Dehn–Nielsen–Baer–Epstein identification with the outer automorphism group. I reopened those exact printed-page assertions (publisher text lines1784–1791). We need only injectivity of the latter for this compact orientable hyperbolic all-order-two sphere. We explicitly do NOT identify the once-generic-point marked mapping class group of an orbifold with the based automorphism group; the same primary text immediately cautions against that incorrect identification.

## 2. Actual compatibility and finite-index faithfulness

Let \(f\) be an actual compatible upper pure (or color-preserving marked) map with true lower map \(\phi\), so \(p f=\phi p\). Suppose its forgetting-R mapping class in the surface marked only with J is identity. View \(f\) as an orbifold homeomorphism with the actual singleton cone roster. The given ordinary surface isotope relative J induces the identity outer automorphism of \(H\): a homeomorphism relative the cone points preserves the cone-meridian-square normal subgroup on the punctured surface, hence its genuine induced orbifold outer class is the one obtained by quotienting this ordinary punctured-surface induced map. The isotope relative J gives identity outer even before imposing those squares. We do not require that this specific isotope itself projects through \(p\).

Choose an actual basepoint in the upper regular region and any true path to its image to define the induced automorphism on H. Project that path to the lower orbifold to give an actual representative \(\alpha\in\operatorname{Aut}(G)\) of the lower outer class, preserving the actual subgroup H; compatibility of the actual lifts makes \(\alpha|_H\) the indicated representative of the induced upper H action. Since the latter is inner, compose \(\alpha\) with the appropriate inverse inner automorphism by an element of H. This changes no lower outer class and makes
\[
                         \alpha|_H=1 .
\tag{2}
\]
It therefore fixes \(H_0\subset H\) pointwise. For every \(g\in G\) and every \(h\in H_0\), normality gives \(ghg^{-1}\in H_0\), and hence
\[
 \alpha(g)h\alpha(g)^{-1}
   =\alpha(ghg^{-1})=ghg^{-1}.
\]
Thus \(g^{-1}\alpha(g)\in C_G(H_0)\), which is trivial by (1). Consequently \(\alpha=1\) on all G. This exact finite-index centralizer calculation uses the real orbit normal core and actual orbifold cover. It works in the presence of the order-two cone meridians.

The lower outer class is therefore trivial. By the actual cone-orbifold Dehn–Nielsen–Baer–Epstein injectivity stated in the primary source above, the lower homeomorphism \(\phi\) has identity mapping class relative the actual branch set. Choose an ordinary lower isotope rel all branch values to identity. It lifts through the actual ordinary deleted-point cover starting at \(f\), and extends uniquely across the genuine singleton and degree-two ramified local branch charts by completion. Along this lifted isotope every marked preimage stays stationary (the lower branch values stay fixed, and continuous paths of their finitely many preimages are constant). The final map is a deck transformation of the actual connected simple-threefold cover. Its deck group is trivial: on the regular sheet fiber it must centralize the actual transitive full \(S_3\) action, whose centralizer in \(S_3\) is trivial. Thus the final map is identity. This proves the full actual \((R,J)\)-marked class of \(f\) was identity.

The liftable lower mapping class group maps unambiguously to the actual compatible marked image, because lower isotopies lift uniquely and the actual deck group is trivial. Applying the proved statement to a genuine difference of two actual compatible lifts shows their singleton-marked classes agree only when the full classes agree (and their lower classes agree). In particular forgetting R is faithful on the actual compatible group, not only its ordinary-trivial subgroup.

## 3. Scope for same-source construction

The theorem does not exclude genuine same-source modifications preserving J by *comparison* with ordinary bank extensions. An actual compatible gluing whose singleton-marked class is in the product of the two actual ordinary J-arc extension groups could still become stationary relative to the literal physical J knot after that actual pair-of-banks comparison. We have not proved such comparison classes exist with any desired effect on R, nor that that double coset is large or small. What is ruled out is a nontrivial element of the actual compatible boundary subgroup having a literal identity class immediately after forgetting the ramified marks. This distinction is essential in choosing constructive moves; previous relative-ramified kernel words do not supply a symmetric relative-singleton kernel. No claim of source recognition, unsigned contact reduction, or arbitrary matched placements. QED.

**Status:** exact author proof, independent hostile review requested of the genuine orbifold marking and covering-index identifications, classical source hypotheses, finite-index centralizer and actual isotope lift.