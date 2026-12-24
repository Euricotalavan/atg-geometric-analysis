# Fixed native core drills can go arbitrarily deep with all old core homotopy and bounded marked data unchanged

## 1. The deep motion can be Torelli and trivial on the filled bank group

Keep one fixed strong genus-\(g\ge2\) actual splitting \(M=A\cup_\Sigma B\), of distance at least two. Keep the given finite genuine disk packet and genuine core tubes in \(B\), as in the [fixed-original deep drill theorem](poincare-r03-one-fixed-strong-splitting-has-arbitrarily-deep-actual-native-core-drills.md). That transport may be chosen by one homeomorphism \(h:B\to B\) fixing an actual basepoint on \(\Sigma\) and inducing the identity on both \(H_1(\Sigma;\mathbb Z)\) and the **based** \(\pi_1(B)\). All original oriented core conjugacy classes are then preserved both in \(B\) and in the unchanged \(M\).

Choose the annular anchor \(c\) of the deep drill argument to bound a genuine **separating** disk of \(B\); it is still diskbusting for \(A\). Choose actual filling meridians \(x,y\) in \(B\) by [Hempel, Theorem 2.6 and Figure 2, PDF pp. 9–10](https://arxiv.org/pdf/math/9712220#page=9). For \(I=i(x,y)>0\), [Thurston's original two-twist representation, Theorem 7, printed p. 429](https://www.ams.org/bull/1988-19-02/S0273-0979-1988-15685-6/S0273-0979-1988-15685-6.pdf#page=13) sends the two twist generators to the classes of
\[
             U=\begin{pmatrix}1&I\\0&1\end{pmatrix},
 \qquad     V=\begin{pmatrix}1&0\\-I&1\end{pmatrix}.
\]
For \(\phi=[T_x,T_y]\) the commutator lift has trace \(2+I^4>2\), by multiplying these two unipotents and their inverses. Thus \(\phi\) is pseudo-Anosov. The transvections of \(T_x,T_y\) on \(H_1\Sigma\) commute, because their twisting classes lie in the isotropic meridian kernel of \(B\). It follows that \(\phi\) acts trivially on that homology, as does \(T_c\). The three twists extend as actual disk twists in \(B\). Choose the basepoint off their three narrow boundary annuli and fix it in the extensions. For a based boundary loop a disk twist inserts traversals of meridians trivial in \(B\); since \(\pi_1\Sigma\to\pi_1 B\) is onto, each acts as the identity on the based \(\pi_1 B\) as well.

Use the same deep construction \(h=T_c^n\phi^k\), first taking \(k\) large so the whole moved finite packet is far from \(c\), and then taking \(n\) large so its entire annular projection is far from the fixed \(A\)-disk shadow. Both steps still work when the two powers are restricted to multiples of any fixed positive integer. Actual transported tubes and paths are the images under this one homeomorphism, with no modification of the attachment to \(A\).

## 2. Exact retained cusp framing and finite assignments on the exteriors

Write \(C\) for the actual original drilled bank and \(C_h=h(C)\), \(X_h=A\cup_\Sigma C_h\). Use \(h^{-1}:C_h\to C\) to retain the actual tube labels, based accesses and torus slopes. In this identification
\[
 H_1(X_h)=H_1(C)\big/\operatorname{im}\left(
    (h^{-1}|_\Sigma)_*\,\ker(H_1(\Sigma)\to H_1(A))\right)
         =H_1(X_{\mathrm{id}}).
\]
The first quotient follows from Mayer–Vietoris and the actual boundary surjectivity to \(A\). It is the identity comparison on the images of the actual old torus classes in \(H_1(C)\), not merely an abstract homology isomorphism.

If the fixed original \(M\) is an integral homology sphere and the actual cusp tubes are the drilled core link, this comparison preserves the entire signed old linking and preferred framing register. For each oriented component its transported meridian is still the real meridian of its actual tube. The transported old preferred longitude still becomes zero when the other core tubes are filled meridionally, since the homology quotient by their real meridians is unchanged. It still runs once in the actual core direction, so is exactly the preferred longitude, not one that differs by a meridian shear. Its signed coefficients in the remaining true meridian coordinate basis of the fully drilled exterior give the same pairwise linking values as before. This uses the usual longitude linking computation in the original homology sphere, with all actual tori retained.

There is a simultaneous finite-group strengthening. Fix \(N\ge1\) and take both powers to be multiples of \(Q=\operatorname{lcm}(1,\ldots,N^{2g})\). For every group \(H\) of order at most \(N\), there are at most \(N^{2g}\) based maps \(\pi_1\Sigma\to H\), since the closed genus-\(g\) group has \(2g\) standard generators. Precomposition by either actual based homeomorphism \(T_c\) or \(\phi\) permutes these maps; both chosen powers act identically on that finite set. Write \(j:\pi_1\Sigma\to G=\pi_1(C)\) for the true inclusion. In the retained \(C\)-marking, van Kampen presents \(\pi_1(X_h)\) by quotienting \(G\) by the normal closure of \(j((h^{-1})_*(u))\) for the original based \(A\)-meridians \(u\). For every candidate based assignment \(\theta:G\to H\) its restriction \(\theta j\) is fixed by \((h^{-1})_*\). Consequently exactly the same candidates factor through \(X_h\) as through \(X_{\mathrm{id}}\). Adding any specified further marked cusp slopes keeps this equality of assignments, since the same peripheral words in \(G\) are killed. These are literal finite-target assignments on the old marked group of the physical drilled bank, not an isomorphism of the exterior fundamental groups.

In genus two with the actual two-core presentation the retained deep drills can still be chosen hyperbolic and pairwise distinct even without markings, by the fixed-original drill theorem. All have the same original restoration \(M\) and the above homotopy, homology and bounded finite-target data. No isotopy of the embedded core link in \(M\), or equality of geometric cusp lengths, is asserted.
