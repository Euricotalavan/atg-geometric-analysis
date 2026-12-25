# The actual rank-one graded zero filling ranks read the bent dimensions and a centred zero-projection interval

Supply a genuine positively oriented integral homology-sphere ambient of framed instanton rank one and a genuine positive-genus knot \(K\) with irreducible compact exterior. Keep its actual preferred framing and minimal Seifert surface, genus \(g\). In either physical orientation keep the genuine signed bent system \(H(A_s)\), its dimensions \(b_s\), and the two actual homological projections \(\pi_s^\pm\) to the corresponding one-dimensional signed targets, with integer middle grades \(-(g-1)\le s\le g-1\). A grade is of type \(O\) if both projections are zero. Write \(a=2g-1\) and \(S_\epsilon=\sum_{|s|\le g-1}b_s\), where \(\epsilon\in\{-1,1\}\) records the physical restoring surgery sign that uses this signed bent system for its positive-magnitude cone.

Use the [actual signed rank-one surgery parameters](poincare-r03-the-actual-rank-one-instanton-surgery-ranks-have-one-signed-integral-break-and-an-exact-reciprocal-law.md), denoting them by \(r_0,\nu\), so the genuine nonzero-slope rank is \(q r_0+|p-q\nu|\). Denote the two genuine total zero ranks by \(z^{(0)}=\dim I^\#(Y_0(K),0)\) and \(z^{(\mu)}=\dim I^\#(Y_0(K),\mu)\). Either is orientation-independent. In the signed actual closure convention let \(z_s^{(w)}\) be the genuine capped-surface zero rank in class \(s\), for \(w=0,\mu\). Then
\[
\begin{array}{ll}
\nu\ne0:&
  z_s^{(w)}=b_s-1+2\,\mathbf1_{\{\pi_s^+=\pi_s^-=0\}},
  \quad w=0,\mu;\\[2mm]
\nu=0:&
  z_s^{(w)}=b_s-1+(z^{(w)}-r_0)\,\mathbf1_{\{s=0\}},
  \quad w=0,\mu .
\end{array}                                                     \tag{1}
\]
All displayed grades are genuine middle grades; outside them the actual zero group vanishes. If \(\nu=0\), each \(z^{(w)}-r_0\) is zero or two, with at most one of the two bundle choices contributing two. No normalization of the zero-slope projection sum, and no natural isomorphism between the two bundle versions, is asserted.

Furthermore, \(\nu\ne0\) forces \(\nu\) odd. In the one physical orientation with \(\epsilon\nu>0\), all and only the integral grades
\[
                      |s|\le (|\nu|-1)/2                      \tag{2}
\]
are the actual \(O\) grades; if \(\epsilon\nu\le0\), there are none. This is a necessary statement about the actual graded rank and true projection zero pattern, not a realization criterion for arbitrary formal patterns.

## 1. The true local correction term in the exact zero triangles

Use the [actual graded twisted-zero rank comparison, §§1–2](poincare-r03-actual-twisted-preferred-zero-filling-has-a-graded-bent-rank-bound-and-a-rank-one-surface-bundle-fibre-test.md). Its exact three closure triangles on each fixed grade can also be used for the actual untwisted zero group: in its genuine longitude-surgery complement take the ordinary auxiliary marking without the extra \(\rho\). The middle-term extra meridian has zero marking class there, as proved for the same actual unit-twist closure. The zero closure therefore has only the auxiliary marking and no interior \(\mu\). The very same actual auxiliary closure-excision comparison identifies \(I^\#(-Y_0(K),0;s)\) with its genuine capped-\(F\) grade. The contact comparison [Li–Ye I, Proposition 4.1 and its two-bundle conclusion, physical pp.33–36](https://arxiv.org/pdf/2206.10077#page=33) supplies nonzero coefficients for the two true bypass maps in *each* case. Their first map \(A=A^{(w)}\) on this grade has the form
\[
                     A=c_+\psi^\mu_{+,-1}+c_-\psi^\mu_{-,-1}
\]
with possibly different coefficients for the two bundles.

For a sufficiently large \(k\), retain the genuine grade spaces of the previous comparison:
\[
\begin{array}{ll}
 M=(\Gamma_\mu,s),&N=(\Gamma_{-1},s),\\
 W=(\Gamma_{k-1},s-k/2)\oplus(\Gamma_{k-1},s+k/2),&
 U=(\Gamma_{(2k-1)/2},s),\quad V=(\Gamma_{2k-1},s).
\end{array}
\]
Denote the two other actual exact triangles by
\[
 M\xrightarrow{f}W\xrightarrow{h'}U\xrightarrow{\ell'}M,\qquad
 N\xrightarrow{g_0}W\xrightarrow{h}V\xrightarrow{\ell}N.
\]
These are [Li–Ye I, Propositions 3.6 and 3.9](https://arxiv.org/pdf/2206.10077#page=26). Here \(\dim U=b_s,\dim V=1\) for large \(k\), by the genuine stable middle grade identifications. Fix the maps \(f,g_0,h',h,\ell',\ell\) with the scalar conventions in their §3.2. The two same-sign compositions vanish, and the two mixed compositions give the first map \(f\) up to an invertible diagonal rescaling as proved in the previous comparison. Thus \(\ker(g_0 A)=\ker f=\operatorname{im}\ell'\).

Straight dimension arithmetic in the three actual triangles strengthens the prior inequality to
\[
 z_s^{(w)}-(b_s-1)=
 2\left(\dim\ker g_0-\dim(\ker g_0\cap\operatorname{im}A)\right).
\]
Indeed the earlier three identities give the difference as
\(2(\dim N-\operatorname{rank}A-\operatorname{rank}g_0+\operatorname{rank}(g_0 A))\), and subtracting the restricted rank on \(\operatorname{im}A\) gives the displayed kernel dimensions. Put
\[
  \delta_s^{(w)}=\dim(\ker g_0/(\ker g_0\cap\operatorname{im}A)).
\]
Exactness gives \(\ker g_0=\operatorname{im}\ell\) and \(\ker g_0\cap\operatorname{im}A=A(\ker(g_0 A))=\operatorname{im}(A\ell')\). Since \(V\) is one-dimensional, \(\delta_s^{(w)}\in\{0,1\}\).

Now use the actual projection maps at \(m=0\). The two components \(\pi_{0,k}^\pm\) of Li–Ye I, §3.1, on the indicated grade are maps \(U\to V\). Their Proposition 3.19 and Remark 3.20, physical pp.30–31, identify these two component maps separately with the genuine homological \(\pi_s^\pm\) after a common source identification and the corresponding two target identifications. Importantly Proposition 3.19 is stated for arbitrary fixed integers \(m,s\) in its grade range, without the nonzero coefficient restriction of Theorem 3.18 itself. Here \(p=1,q=0,m=0\), and the genuine grading shifts give both target grades \(s\). The range includes all our middle grades. Thus the individual zero maps and independence of the two functionals are read from the exact same two genuine bent projections. No normalization of their sum has been used.

The explicit second commutative square in §3.2, physical pp.27–28 of Li–Ye I, gives
\[
                       (\pi_{0,k}^++\pi_{0,k}^-)\,h'=h
\]
in its chosen scalar normalization (any involved nonzero individual rescalings are harmless when both maps are zero). Their Proposition 3.12 supplies the two separate up-to-scalar third squares
\[
            \ell\pi_{0,k}^\pm\doteq
                      \psi^\mu_{\pm,-1}\ell'.
\]
These apply with \(m=0\) as stated, and each side preserves the indicated actual grade. In particular \(A\ell'=\ell(d_+\pi_{0,k}^++d_-\pi_{0,k}^-)\) for two nonzero scalars \(d_\pm\), allowing zero component maps in this equality.

If the actual grade is \(O\), the second square gives \(h=0\), so \(\ell\) is injective on the actual line \(V\). The two separate third squares give \(A\ell'=0\). Therefore \(\delta_s^{(w)}=1\) for *both* actual zero bundle choices. If exactly one projection is nonzero or if the two projections are linearly independent, then \(\delta_s^{(w)}=0\): either \(\ell=0\) so the correction is zero, or \(\ell\) is injective and the indicated weighted sum of one nonzero or two independent functionals is nonzero and surjects onto \(V\). Only the grades with two nonzero dependent projections could contribute an additional correction. In any case we have the actual identity and lower bound
\[
        z_s^{(w)}=b_s-1+2\delta_s^{(w)},\qquad
        \delta_s^{(w)}\ge\mathbf1_{\{O\}}.                     \tag{3}
\]
This argument uses the separate actual commutative squares rather than a normalized zero-slope octahedron. It applies separately to each bundle version.

## 2. Exact total rank forces the corrections

The actual capped genus-\(g\) surface represents a generator of \(H_2(Y_0(K);\mathbb Z)\), so the general framed adjunction bound [Baldwin–Sivek, Theorem 2.25, physical p.17](https://arxiv.org/pdf/1910.13374#page=17) gives support only in the middle grades in both actual bundle versions. Thus summing (3) yields
\[
        \sum_{|s|\le g-1}\delta_s^{(w)}
                      =\frac{z^{(w)}-(S_\epsilon-a)}2 .       \tag{4}
\]

By the [genuine signed cone and break identity](poincare-r03-the-actual-signed-instanton-break-is-exactly-the-zero-projection-grade-count-in-one-physical-orientation.md) the actual middle excess and actual number of \(O\) grades are
\[
       S_\epsilon-a=r_0-\epsilon\nu,\qquad
       \#O=\max(0,\epsilon\nu).
\]
The [genuine signed surgery rank theorem, §3](poincare-r03-the-actual-rank-one-instanton-surgery-ranks-have-one-signed-integral-break-and-an-exact-reciprocal-law.md#3-signed-integer-shape-with-both-actual-zero-bundles) gives \(z^{(0)}=z^{(\mu)}=r_0+|\nu|\) if \(\nu\ne0\); if \(\nu=0\) both zero ranks lie in \(\{r_0,r_0+2\}\), with at most one larger. In the nonzero case (4) is exactly \(\max(0,\epsilon\nu)=\#O\). Since each actual \(O\) already contributes one by §1, no other grade contributes. This proves the first case of (1). In the zero case there are no \(O\) grades; (4) is zero or one depending on the actual zero choice. To locate its possible single correction we next use only grade-dimension symmetry, not a symmetry of the projection maps themselves.

## 3. Genuine grade symmetry and the centred interval

The dimensions of \(U=(\Gamma_{(2k-1)/2},s)\) are symmetric under \(s\mapsto-s\) in the same physical orientation, for large \(k\). Here is a marked closure argument. This actual suture has two parallel oppositely oriented components of slope \(-(2k-1)\mu+2\lambda\). Give the boundary torus its actual linear marking with these parallel representatives and the actual longitude representative of \(\partial F\). Translation along the longitude by \(1/(2(2k-1))\) of its oriented period switches their two transverse positions: the transverse coordinate to the suture changes by one half. Choose equal-spaced parallel representatives by collar isotopy first, and extend this translation to the actual exterior by a tapered collar isotopy preserving the longitude-product boundary collar of \(F\) setwise and preserving the orientation of \(F\). Thus there is a genuine diffeomorphism of the marked exterior taking the sutured pair \((\Gamma,F)\) to \((-\Gamma,F)\) with the actual \(F\) orientation unchanged.

For the reversed sutures one may also take the same underlying oriented closure with the distinguished surface orientation reversed and the same oriented closed extension of \(F\). Indeed reverse the two auxiliary interval ends and the auxiliary-surface orientation together; this leaves the underlying oriented three-manifold and the auxiliary attached surface extension as oriented by the unchanged \(F\), but exchanges the positive and negative suture regions and reverses the distinguished surface. The marking curves have the same mod-two bundle class. Here the number of boundary intersection pairs is the odd integer \(2k-1\), so the grading is realized by the actual adapted extension without a stabilization shift, in the conventions of [Li–Ye I, §2.2, physical p.8](https://arxiv.org/pdf/2206.10077#page=8). On the ordinary relative \(\mathbb Z/8\)-graded instanton group of either closure, choose an overall grading origin and multiply each degree-\(j\) piece by \(i^j\) (the choice of origin only changes a constant scalar). The surface operators have degree \(-2\) and the point operator degree \(-4\), by [Baldwin–Sivek, §2.2, physical pp.10–11](https://arxiv.org/pdf/1910.13374#page=10). This invertible linear map negates the surface operators and preserves the point operator under conjugation. Consequently it identifies the top distinguished-\(R\), \(\mu(\mathrm{pt})=2\), generalized \(2s\)-surface eigenspace with the top distinguished-\((-R)\), \(\mu(\mathrm{pt})=2\), generalized \(-2s\)-surface eigenspace for the very same closed extension of \(F\). Composing with the genuine marked suture-switch diffeomorphism and the graded closure identifications proves the asserted \(U\)-dimension symmetry. Since \(b_s=\dim U\) for sufficiently large \(k\), this gives \(b_s=b_{-s}\).

The actual \(z_s^{(w)}=z_{-s}^{(w)}\) in each separate bundle version by the symmetry of the two capped-surface grades in Baldwin–Sivek, Theorem 2.25. Equation (3) now implies \(\delta_s^{(w)}=\delta_{-s}^{(w)}\). When \(\nu=0\) and its sum is one, this forces exactly the central integer grade \(s=0\). If the sum is zero there is no correction. This proves the second case of (1).

When \(\nu\ne0\), the actual \(O\) pattern is the same as the symmetric correction pattern by §2. The [actual projection interval theorem](poincare-r03-the-actual-rank-one-bent-projection-zero-grades-form-one-interval-and-their-other-one-sided-types-are-ordered.md) gives one consecutive nonempty interval of these integral grades whenever their number is positive. Such an interval invariant under \(s\mapsto-s\) has odd length and consists of exactly the centred set (2). In the physical orientation with \(\epsilon\nu>0\) its length is \(|\nu|\), proving nonzero \(\nu\) odd. In the other orientation its length is zero. This needs neither exchange of the two ordered signed projection maps under the suture symmetry nor any proposed realization of the resulting sequence.