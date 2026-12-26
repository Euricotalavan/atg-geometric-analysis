# Every actual nonmeridional filling of a disk-ramified one-cusped cover is hyperbolic in all large coprime degrees

## 1. One fixed two-cusp parent

Let \(B\sqcup J\) be an actual ordered two-component link in a closed oriented integral homology sphere \(Q\), with genuine disk-bounding \(B\), nonzero \(L=\operatorname{lk}_Q(B,J)\), and actual complete finite-volume hyperbolic exterior \(E\). Fix this actual parent and both genuine meridian–preferred-longitude markings. For each \(e\ge2\) with \(\gcd(e,L)=1\), let \(q_e:Z_e\to Q\) be the actual full cyclic branch over \(B\), and \(X_e=Z_e\setminus\operatorname{int}\nu q_e^{-1}(J)\). There is \(e_0\) depending only on this fixed actual parent and its markings such that for every \(e\ge e_0\) coprime to \(L\):

* \(X_e\) has one cusp and complete finite-volume hyperbolic interior.
* Every nonmeridional ordinary Dehn filling of \(X_e\), with no denominator or numerator restriction, is a **closed hyperbolic manifold**.
* The actual meridional filling is \(Z_e=\#^eQ\). If \(Q\) is simply connected, this genuine meridian is therefore both the only finite-group filling slope and the only nonhyperbolic filling slope. If \(Q\) is additionally irreducible and nonstandard, that genuine cap is reducible.

In particular one may use any one fixed sufficiently late genuine parent from [the actual normalized odd-degree family](poincare-r03-an-actual-normalized-threefold-source-has-hyperbolic-one-cusped-ramified-exteriors-in-every-odd-cyclic-degree-at-once.md), with its \(|L|\in\{2,4,8\}\), and take every sufficiently large odd \(e\). No uniform bound over changing parents, no assertion that the actual filled source \(Q\) must occur in a particular class, and no closed Poincaré or geometrization theorem is used.

## 2. The true two fillings and their degree labels

On the actual exterior \(E\), the full cyclic covering character sends \(\mu_B\) to \(1\) and \(\mu_J\) to \(0\) modulo \(e\). On the actual \(J\) torus it sends \(\lambda_J\) to \(L\), so there is a single lifted torus with covering lattice precisely \(\langle\mu_J,e\lambda_J\rangle\). The primitive lifts of these basis vectors are the actual meridian and preferred longitude of \(q_e^{-1}(J)\). Indeed the meridian is transverse degree one by the real branch charts along \(J\), which is not in the branch locus. The lift projecting to \(e\lambda_J\) is null homologous in the filled-\(B\) exterior because the continuous actual map to \(Q\setminus\operatorname{int}\nu J\) induces an isomorphism of first integral homology (it sends positive meridian to positive meridian, and both filled ambient spaces are integral homology spheres). The assertion \(Z_e=\#^e Q\) is the true disk-bounding branch cap: the enclosing \(B\)-ball lifts to the standard sphere minus \(e\) balls, to which are attached the \(e\) actual copies of punctured \(Q\).

Write the true primitive filling slope upstairs as \(\beta=p\mu_{e}+q\lambda_{e}\), with \(\gcd(p,q)=1\). Its actual image on the fixed \(J\) cusp is the integral vector \(p\mu_J+eq\lambda_J\). Put \(d=\gcd(|p|,e)\) and \(\alpha=(p/d)\mu_J+(eq/d)\lambda_J\). (This includes \(p=0,q=\pm1\), with \(d=e\).) Then \(\alpha\) is genuinely primitive and the upper peripheral lattice intersects \(\langle\alpha\rangle\) in exactly \(\langle d\alpha\rangle\). Consequently the ordinary upper \(\beta\) filling is a smooth finite orbifold cover of the fixed parent with generalized filling vectors
\[
                       e\mu_B,\qquad p\mu_J+eq\lambda_J.
\]
The lower orbifold has the actual old \(B\) meridional core of order \(e\), and the actual \(\alpha\)-filled \(J\) core of order \(d\) (order one means smooth). To verify the true cap compatibility, the old cyclic character kills both vectors. On the \(B\) local group it has exact order \(e\). On the \(J\) local group its image on \(\alpha\) is \((eq/d)L\bmod e\), of exact order \(d\) because \(q\) and \(L\) are both coprime to \(d\). Thus there is no upper orbifold isotropy, and the actual peripheral lattice modulo its genuine primitive meridian yields the connected upper ordinary solid torus. Equivalently the first return to the upper peripheral lattice from the downstairs true meridian is \(d\alpha\), exactly \(\beta\) under the actual cover. This constructs the topological cover, not merely a permissible numerical cone label. Leaving the \(J\) cusp complete instead gives exactly the actual partial orbifold with upper cover \(X_e\).

## 3. A single generalized long-filling neighbourhood works for all \(p,q\)

Use the [published Thurston generalized Dehn filling Theorem B.1.1 and its preceding coefficient interpretation, in Boileau–Porti Astérisque 272, pp. 179–180, physical pp. 186–187](https://numdam.org/item/AST_2001__272__R1_0.pdf#page=186). The theorem gives a **product neighbourhood** of \((\infty,\infty)\) for the fixed true complete manifold \(E\). A nonprimitive integral coefficient \(k\alpha\) along a genuine primitive slope fills its actual solid torus with core angle \(2\pi/k\); thus it gives the exact cyclic orbifold here. Coefficient \(\infty\) retains the complete cusp. No limit over a varying parent is needed.

Choose disjoint embedded horotori on this one fixed \(E\). Write \(\ell_B(\mu_B)>0\) for the first meridian length, and \(h_J>0\) for the Euclidean length of the component of the genuine second longitude transverse to the real line spanned by its meridian. Independently of \(p\) and without any angle assumptions on the markings,
\[
     \big\|e\mu_B\big\|=e\ell_B(\mu_B),\qquad
     \big\|p\mu_J+eq\lambda_J\big\|\ge e|q|h_J .
\]
Every nonmeridional \(\beta\) has \(q\ne0\). Hence for all sufficiently large \(e\), the exact pairs of generalized vectors for **all** such \(p,q\) are simultaneously in the fixed filling neighbourhood. The partial pair \((e\mu_B,\infty)\) is there as well. The theorem supplies complete finite-volume geometry on the partial orbifold and closed hyperbolic geometry on every nonmeridionally fully filled orbifold. Pull back those actual metrics through the smooth finite covers in §2. This proves both hyperbolicity statements and does not use closed hyperbolization on the old meridional row. That row is literally \(Z_e\), and if its group is trivial it cannot itself carry a closed hyperbolic structure; the exact finite-group and nonhyperbolic claims follow. \(\square\)
