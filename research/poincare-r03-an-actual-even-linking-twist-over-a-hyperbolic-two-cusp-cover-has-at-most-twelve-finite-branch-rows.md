# An actual even-linking twist over a hyperbolic two-cusp cover has at most twelve finite branch rows

**R571, actual supplied two-cusp drill.** Let \(K\) be an actual knot in an oriented integral homology sphere \(Q\). Supply a genuine unknot \(J\subset Q\setminus K\), with its disk-framed preferred longitude and with \(\operatorname{lk}(J,K)\) even. Let \(W\) be the actual full double branched cover over \(K\), and suppose the actual exterior \(E\) of the two lifted copies of \(J\) in \(W\) is complete finite-volume hyperbolic. For each integer \(q\) perform the genuine disk-framed \(1/q\) surgery on \(J\), viewing \(K_q\) in the unchanged ambient \(Q\) (and \(K_0=K\)). There are at most **twelve** integers \(q\) for which the actual double branched cover of \(K_q\) has finite fundamental group. They lie in one explicit interval in the actual marked cusp shape. If the initial cover has finite group, every such \(q\) satisfies \(|q|\le 11\). No assertion that any nonzero \(q\) occurs, that the drilled exterior is always hyperbolic, or that a finite replacement follows from a finite representation.

## 1. The actual lifts and their common marked shape

The meridional character \(\pi_1(Q\setminus K)\to C_2\) is zero on both actual generators of \(\pi_1(\partial N(J))\): the meridian of \(J\) bounds a disk in \(N(J)\subset Q\setminus K\), and its framed longitude represents \(\operatorname{lk}(J,K)=0\bmod2\). Thus \(N(J)\) has two actual copies upstairs, each mapped by degree one and interchanged by the true deck involution. Call the pulled-back bases \((\mu_\pm,\lambda_\pm)\). For any integer \(q\) the genuine upstairs filled manifold is exactly
\[
 W_q=E(\mu_++q\lambda_+,\ \mu_-+q\lambda_-).
\]
In fact on each of the two actual cusp tori the cover is degree one, and mapping each of the two new marked solid tori homeomorphically to the downstairs solid torus extends the covering and its exchange map. It leaves the branch modeling along \(K\) untouched. Downstairs \(\mu_J+q\lambda_J\) surgery on the genuine disk-framed unknot is supported in a ball neighborhood of its spanning disk: after capping that ball along its sphere one gets the ordinary genus-one gluing \(L(1,q)=S^3\), with meridian intersection one. The genuine ball boundary and its replacement are identified rel boundary by Schoenflies in the **known** \(S^3\) and extension of its boundary map. This returns the same \(Q\) without claiming the new actual \(K_q\) isotopic to \(K\). The extension constructed upstairs is the double branch of \(K_q\) because an actual knot in an integral homology sphere has exactly one connected double meridional covering character.

The deck diffeomorphism of the drilled actual \(E\) gives a cusp-isometry action on the marked slope norms by [Mostow–Prasad rigidity, Prasad, Theorem A](https://repository.ias.ac.in/36364/1/36364.pdf#page=2). Specifically, its isometric representative interchanges the two cusps and carries each pair of slopes to the other pair under the true peripheral markings (conjugacies of peripheral groups do not change their unoriented slopes). It therefore preserves the intrinsic collection of horocusps normalized to have waist exactly one, meaning that the shortest nonzero translation on each horotorus has length one.

For clarity these normalizations are simultaneously valid, including across the two ends. Work in the upper half-space model, and put any one chosen lifted horoball center at \(\infty\), normalizing a shortest parabolic translation at that end to \(z\mapsto z+1\), so its waist-one open horoball is at height \(>1\). For any other lifted center translate it horizontally to \(0\) and use the coordinate change \(z\mapsto-1/z\) at that center. Let \(w\ne0\) be a shortest parabolic translation of its stabilizer in that new coordinate. The corresponding parabolic in the old coordinate has a matrix \(\bigl(\begin{smallmatrix}1&0\\ -w&1\end{smallmatrix}\bigr)\). The [Shimizu–Leutbecher inequality, as stated on the first page of Jørgensen's primary discreteness article](https://www.jstor.org/stable/2373814), gives \(|w|\ge1\). Directly, if its lower-left entry \(c\) has \(0<|c|<1\), the iteration \(B_{n+1}=B_n A B_n^{-1}\), \(A=\bigl(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\bigr)\), gives \(c_{n+1}=-c_n^2\) and \(a_{n+1}=1-a_nc_n\). The \(a_n\) remain bounded and tend to one, so \(B_{n+1}\) tends to \(A\) with \(c_{n+1}\ne0\), contradicting discreteness. The second waist-one horoball is at height \(>|w|\) in its own coordinate, hence has Euclidean diameter \(1/|w|\le1\) in the first coordinate and disjoint interior from the first horoball. Applying this to every pair of distinct lifted centers proves simultaneous disjointness of the open horoballs. A sufficiently small common shrink deals with any tangencies of the boundary tori; strict inequalities larger than six persist. No independently maximal cusp sizes are being combined.

## 2. The exact real interval of candidates

On either normalized torus let \(u,v\) be the real Euclidean lattice vectors of the actual \(\mu,\lambda\). Put
\[
 \eta=-\frac{\langle u,v\rangle}{\|v\|^2},\qquad
 h=\frac{|\det(u,v)|}{\|v\|}>0 .
\]
The genuine two slope lengths are equal by the exchanged isometric cusp markings. If their common length exceeded six, the simultaneous [Lackenby 6-theorem, *Word hyperbolic Dehn surgery*, Theorem 3.1](https://people.maths.ox.ac.uk/lackenby/word8-12.pdf#page=1) would give an **infinite** fundamental group of \(W_q\), without a geometrization assumption on \(W_q\). Consequently every finite row satisfies
\[
 \|u+qv\|^2=h^2+\|v\|^2(q-\eta)^2\le36 .
\]
If \(h>6\) there is no finite row. Otherwise the integers in the interval
\[
 \left[\,\eta-\frac{\sqrt{36-h^2}}{\|v\|},\
         \eta+\frac{\sqrt{36-h^2}}{\|v\|}\,\right]
\]
contain all finite rows. The marked basis has \(h>0\); also \(\|v\|\ge1\) by the simultaneous waist normalization. Thus the interval has diameter strictly less than twelve and contains at most twelve integers. If \(q=0\) is a finite row, every other finite row has \(|q|<12\). The interval is a necessary screen, not a sufficiency criterion for preserving the whole branch group. \(\square\)
