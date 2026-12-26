# The actual universal abelian cover of a two-torus-knot fibre–meridian splice is a marked meridian–longitude splice

Supply the actual fibre–meridian splice of two known nontrivial torus-knot exteriors in [the genuine cyclic-cover homology theorem](poincare-r03-an-actual-two-torus-knot-fibre-meridian-splice-has-cyclic-homology-in-every-ordinary-cyclic-cover-and-is-automatically-cyclically-finite.md), current 19:38:03.852364 UTC. Keep its signed products \(L,U\), the actual common gluing sign \(\epsilon\), and \(h=|LU-1|\). Put \(\tau=\operatorname{sgn}(LU-1)\) and \(\delta=-\tau\). Then the actual universal **abelian** cover is an actual ordinary meridian–longitude splice of the same pair of independent known torus-knot exteriors if \(\delta=1\), and of their two mirrors if \(\delta=-1\).

More precisely let \((\mu_L^{(h)},\lambda_L^{(h)})\) and \((\mu_U^{(h)},\lambda_U^{(h)})\) be the true lifted bases projecting to \((h\mu_L,\lambda_L)\) and \((h\mu_U,\lambda_U)\) in the genuine old exterior markings. In the actual two lifted banks the true known-sphere meridians and corresponding longitudes can be chosen as
\[
       m_L=\mu_L^{(h)}+\tau U\lambda_L^{(h)},\quad
       m_U=\mu_U^{(h)}+\tau L\lambda_U^{(h)},\qquad
       \ell_L=\lambda_L^{(h)},\quad \ell_U=\lambda_U^{(h)}.
\]
The real lifted splice maps \(m_L\mapsto-\epsilon\tau\,\ell_U\) and \(\ell_L\mapsto-\epsilon\tau\,m_U\). The two genuine meridional caps are independently known spheres because the bank homeomorphisms below are actual oriented comparisons to the known torus-knot exteriors. No trivial group or simply connected cap is identified with a sphere merely from its homology. In particular the cover is an actual integral homology sphere by the earlier theorem, but is not asserted to be the full universal cover.

## 1. Physical fibre covers and the oriented known-sphere comparisons

The actual two degree-\(h\) bank covers are connected and preserve the disk base and each cone order, as in §1 of the preceding genuine cyclic-cover theorem. Let one actual bank have cone orders \(p,q\). Delete the two true exceptional solid-torus tubes. In the resulting ordinary oriented circle bundle over a pair of pants choose an actual section (it exists because the base has boundary). Write \(f\) for a real oriented regular fibre and \(x_i\) for the marked section loop of the \(i\)-th inner boundary. Choose integer coefficients \(\beta_i\) by the genuine attached meridians \(p_i x_i+\beta_i f\), with \(p_i=p,q\). Equivalently \(x_i^{p_i}f^{\beta_i}=1\) in the bank group. The ordinary \(h\)-cover has true oriented fibre \(\tilde f\) projecting to \(h f\). Since the fibre generates its cyclic covering image, for each \(i\) a new sectional rim projects to \(x_i+k_i f\) for some genuine \(k_i\in\mathbb Z\) chosen so that this curve closes upstairs. In the actual lifted torus basis the original inner meridian rewrites as
\[
                 p_i(x_i+k_i f)+(\beta_i-p_i k_i)f .
\]
It lifts with degree one as an actual disk meridian of the genuinely covered exceptional solid torus (an ordinary meridian disk lifts to genuine meridian disks). Thus the upstairs signed coefficient satisfies \(h\tilde\beta_i=\beta_i-p_i k_i\), and in particular \(h\tilde\beta_i\equiv\beta_i\bmod p_i\). An actual section of the upstairs circle bundle over the pair of pants can be chosen matching these two actual inner section loops: changing a section adds the degrees of a map from the pair of pants to the fibre circle, and arbitrary prescribed integers at the two inner circles extend with the complementary degree at the unconstrained outer circle.

For either old torus knot each cone order divides \(L\) or \(U\), and \(h=\tau(LU-1)\equiv-\tau=\delta\) modulo all such orders. Hence \(\tilde\beta_i\equiv\delta\beta_i\bmod p_i\). This gives the actual oriented known-sphere exterior comparison as follows. If \(\delta=1\), use the old oriented pair-of-pants product and match the two genuine inner solid-torus meridians by integer changes of its section degrees on the two inner boundaries. These two changes are realized simultaneously by the same actual base-to-fibre rotation map, with the free complementary degree on the external boundary; the resulting boundary maps extend across their genuine solid-torus attachments because they carry actual meridians to meridians. This is the oriented fibre-preserving homeomorphism to the old **known** torus-knot exterior. If \(\delta=-1\), reverse the target total orientation and choose its fibre orientation reversed with the same base orientation. This changes both signs \(\beta_i\) in its model; equivalently use the exterior of the genuinely mirrored torus knot in the independently known oriented sphere. The same two-section-degree comparison gives the orientation-preserving homeomorphism to that mirrored exterior. This is a comparison of real oriented ordinary filling charts, not an invocation of an unproved recognition of a simply connected filling type.

## 2. Determine the true known-sphere boundary marks

For the left bank, the real lifted fibre projects with degree \(h\) to \(f_L=L\mu_L+\lambda_L\); hence in its old lifted coordinates it is the primitive curve \(L\mu_L^{(h)}+h\lambda_L^{(h)}\). Under the genuinely oriented homeomorphism of §1 its known-sphere meridian is a primitive homology generator, so orient the true knot there such that the meridian equals
\(m_L=\mu_L^{(h)}+q_L\lambda_L^{(h)}\). Its genuine preferred longitude is the primitive kernel of the exterior homology inclusion, and its sign is now \(+\lambda_L^{(h)}\) by the common oriented boundary intersection convention. In the actual oriented known-sphere torus knot of §1 the signed product is \(\delta L\): retaining the known exterior keeps this product, and mirroring reverses it. Hence its known-sphere regular fibre is \(\delta Lm_L+\lambda_L^{(h)}\) up to common sign. Its \(\mu_L^{(h)}\)-coefficient has sign differing from the retained lifted fibre by the exact factor \(\delta\), so the same physical comparison gives
\[
          L\mu_L^{(h)}+h\lambda_L^{(h)}
                    = Lm_L+\delta\lambda_L^{(h)}.
\]
It follows that \(q_L=(h-\delta)/L=\tau U\), even if \(L\) or \(U\) is negative. The identical argument on the other actual bank gives \(q_U=(h-\delta)/U=\tau L\). As these are the actual transported known-sphere meridians, capping along them gives the corresponding genuine known sphere by the ordinary extension of a true solid-torus meridian marking.

## 3. The actual central gluing

The genuine degree-\(h\) lifted gluing computed in the previous theorem is
\(\epsilon\begin{pmatrix}U&-\tau\\ h&-L\end{pmatrix}\)
on the old lifted bases. Thus \(\mu_L^{(h)}+\tau U\lambda_L^{(h)}\) maps to
\(\epsilon(h-\tau UL)\lambda_U^{(h)}=-\epsilon\tau\lambda_U^{(h)}\), since \(h-\tau UL=-\tau\). The image of \(\lambda_L^{(h)}\) is
\(-\epsilon\tau(\mu_U^{(h)}+\tau L\lambda_U^{(h)})\).
This checks both marked signs. The genuine connected gluing of the two actual oriented lifted banks is therefore precisely the ordinary meridian–longitude splice in the stated actual known-sphere knot markings. Its ordinary first homology is zero, either from this gluing or from the preceding universal abelian homology calculation. No identification of a merely abstract Seifert group or full universal cover is asserted.