# A fixed actual disk-ramified parent has a uniform one-core partial filling grid distinguished by degree and twist

Supply a closed oriented integral homology sphere \(Q\), an actual ordered oriented two-component link \(B\cup J\subset Q\) with hyperbolic exterior \(E\), a genuine disk bounded by \(B\), and signed linking number \(\ell=\operatorname{lk}(B,J)\ne0\). On the actual \(B\)-cusp of the complete \(E\), let \(u,v\) be the Euclidean translation vectors of its true meridian and preferred longitude on any one horotorus, and set
\[
 a=\frac{\langle u,v\rangle}{\|v\|^2},\qquad
 h=\frac{|\det(u,v)|}{\|v\|}>0,\qquad A=|\det(u,v)|.
\]

For each integer \(k\), make the actual local reciprocal disk twist of \(B\), and denote the resulting \(B\)-core by \(B_k\). Let \(X_{e,k}\) be the actual cyclic degree-\(e\) full branch over \(B_k\), with the entire preimage of the changed \(J\) drilled out. Uniformly for all integer \(k\) and all sufficiently large degrees \(e\), the actual \(X_{e,k}\) is complete finite-volume hyperbolic, has \(\gcd(e,\ell)\) cusps, and the \(B_k\)-branch core is uniquely its shortest primitive closed geodesic up to isotopy. Among these late degrees:

* An orientation-preserving homeomorphism \(X_{e,k}\to X_{e',k'}\) exists exactly when \(e=e'\) and \(k=k'\).
* An orientation-reversing homeomorphism requires \(e=e'\) and \(k+k'=-2a\). For a fixed late \(e\) it exists for such a pair if and only if the actual unfilled degree-\(e\) ordinary cover admits a negative isometry preserving its distinguished \(B\)-cusp. In particular, if \(-2a\notin\mathbb Z\), the whole grid is unoriented-injective and chiral. Without that condition the subgrid \(k>-a\) is always unoriented-injective and chiral.

## 1. Actual partial cap and its uniform core estimate

Use the [actual local disk-twist marking](poincare-r03-an-actual-local-unit-ramification-twist-can-always-make-the-true-preferred-cusp-basis-nonorthogonal.md), or directly the local framed unknot gluing: the \(B_k\)-meridian in \(E\) is \(\mu_B+k\lambda_B\), its longitude is \(\lambda_B\), and the other actual meridian remains \(\mu_J\). Since \(\lambda_B=\ell\mu_J\) in \(H_1(E)\), the ambient \(C_e\) character 1 on \(\mu_{B,k}\), 0 on \(\mu_J\) is the very same connected actual ordinary degree-\(e\) cover \(M_e\to E\) for all \(k\). There is one genuine \(B\)-cusp with lattice \(\langle e\mu_B,\lambda_B\rangle\). Filling it at \(s_{e,k}=e(\mu_B+k\lambda_B)\), primitive upstairs since its coordinates are \((1,ek)\), gives the full cyclic branch model on that solid torus (normal degree \(e\), longitudinal degree one). It leaves every \(J\)-cusp unfilled. The character of \(\lambda_J\) is \(\ell\bmod e\), hence there are \(\gcd(e,\ell)\) actual \(J\)-cusps. These are unaffected as *marked topological* cusps by the \(B\)-filling, not asserted to keep their Euclidean metrics.

The pulled-back complete horotorus on the \(B\)-cusp of \(M_e\) has area \(eA\), so the normalized length \(L=L(s_{e,k})\) satisfies
\[
 L^2=\frac{\|e(u+kv)\|^2}{eA}\ \ge\ \frac{e h^2}{A}
 \quad\text{for every integer }k.
\]
Also \(\operatorname{sys}(M_e)\ge\operatorname{sys}(E)>0\), since each closed geodesic projects locally isometrically to a closed geodesic, possibly an iterate. Thus choose \(e\) large enough that
\[
 e h^2/A\ \ge\
 \max\{10.1^2,\ 58+2\pi/\operatorname{sys}(E)\}.
\]

Here the **partial** filling scope of the [Futer–Purcell–Schleimer estimate](https://users.monash.edu.au/~jpurcell/papers/EffectiveBilipschitz.pdf#page=49) follows from the actual proof of Theorem 7.28. Its first step, Theorem 5.17 (printed p.30), explicitly starts with empty **or toroidal** boundary and uses the normalized lengths of the meridians of the actual given core link only. Thus filled cores become geodesic, with the stated tube radius and length estimate by Lemma 6.10. In the second step a competing short primitive geodesic is disjoint from the core by the same short-geodesic theorem; FPS Theorem 7.19 (printed p.46) explicitly requires only complete **finite volume** of the filled metric. The remaining comparison in the proof of 7.28 is Lemma 7.14 and the same scalar constants, giving a competing geodesic in the complete \(M_e\) of length less than \(\operatorname{sysmin}(L)\). Lemma 7.26 bounds this by \(2\pi/(L^2-58)\le\operatorname{sys}(E)\le\operatorname{sys}(M_e)\), a contradiction. Consequently the proof goes through without choosing any slope on the still-open \(J\)-cusps and the unique filled core is indeed the unique shortest primitive geodesic.

## 2. Intrinsic comparison and the actual orientation obstruction

Replace a proposed homeomorphism by its same-sign Mostow–Prasad isometry. This sends the unique shortest geodesic to its counterpart. Drill the two actual core representatives, using the marked normal-torus identifications induced by their isotopies. The resulting homeomorphism of actual complete exteriors preserves the distinguished drilled cusp, sends its real filled meridian slope to the other, and does not need to respect the \(J\)-cusp labels. Mostow–Prasad now identifies a same-sign isometry \(M_e\to M_{e'}\) for their **own** complete metrics before filling. Since \(\operatorname{vol}(M_e)=e\operatorname{vol}(E)\) for the fixed \(E\), this forces \(e=e'\).

On the distinguished \(B\)-cusp of this common \(M_e\), enlarge the uniform degree threshold also to impose \(eh>\|v\|\). Every vector \(xeu+yv\) with nonzero integer \(x\) has length at least \(eh\); among the remaining lattice vectors exactly \(\pm v\) are shortest. An isometry of the complete \(M_e\) preserving that cusp acts by a Euclidean isometry on its flat lattice: an intermediate change of horosphere only changes overall scale, and on a self-cusp the lattice covolume forces the similarity scale to be one. Thus the linear map takes \(v\) to \(\pm v\). In the positive case it is \(I\) or \(-I\), fixing all unoriented \(B\)-slopes. In the negative case, up to multiplication by \(-I\), its linear map is reflection in \(\mathbb Rv\); it sends \(u\) to \(2av-u\). The image of the unoriented slope \(e(u+kv)\) is then \(e(u+(-2a-k)v)\). This proves the stated necessities and the positive distinctness. For negative sufficiency where the arithmetic relation holds, take the stipulated actual negative isometry of the drilled \(M_e\), choose corresponding cusp cross-sections, and extend its torus map across the \(B\)-solid tori since it sends the actual meridional slopes to one another. This gives a negative homeomorphism of the partial caps. There is no implication that the cusp lattice reflection alone is realized by an isometry of \(M_e\). \(\square\)
