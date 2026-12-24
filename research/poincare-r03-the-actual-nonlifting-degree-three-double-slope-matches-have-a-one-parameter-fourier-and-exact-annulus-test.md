# The actual nonlifting degree-three double-slope matches have a one-parameter Fourier and exact annulus test

Keep the genuine three-product switched chart and its actual common double-slope group \(\Omega\). For an \(\Omega\to\operatorname{PGL}_3(k)\) representation over **any field** \(k\), suppose the true marked scalar obstruction to lifting is nontrivial in the [outside universal central extension theorem](poincare-r03-the-actual-common-double-slope-quotient-has-a-marked-universal-central-extension-and-a-clock-shift-obstruction.md). In the resulting actual clock–shift basis, the determinant-one lift over the real outside \(G=\pi_1(Z)\) has a one-parameter normal form for the actual \(b_-\) matrix. Its true \(\kappa\) matrix always has a prescribed eigenvalue \(1\) and two reciprocal eigenvalues. The genuine annular equation on the actual spanning-path matrix \(X\) reduces to an explicit coset of the determinant-one centralizer of \(b_-\). The sufficiency in this test concerns **the single annular matrix equation**; the actual old \(X\)-word and all other genuine old words and relators still have to hold. No realization of a nontrivial projective \(\Omega\) character is inferred.

## 1. The genuine slope relator in the marked Fourier frame

Use the unique honest lift on \(G\) normalized by making the actual second relation \(s\) equal to \(I\) in the cited theorem, and retain \(q=\pm1,\ \tau\in\{1,3\}\) from the [true two-port elimination](poincare-r03-the-actual-common-double-slope-quotient-eliminates-both-inside-return-and-sleeve-in-the-two-old-book-generators.md). Write \(A,B,K,X\) for the matrices of the actual \(a,b_-,\kappa,x\), where \(x\) is the real annular spanning path in the outside page. Set \(V=B^{-1}AB,\ W=BAB^{-1}\). The actual \(s=I\) equation and the [genuine based outside annular identity](poincare-r03-every-nontrivial-honest-original-match-in-the-actual-three-product-branch-has-nonabelian-inside-and-a-perfect-outside-image.md#2-the-actual-band-co-core-closures-are-an-annular-conjugacy-pair) give
\[
           K=A^{q\tau}W^{-q}V^{-q},\qquad XBX^{-1}=BK^{-1}.
\]
This uses the actual annular relation \(\kappa=x b^{-1}x^{-1}b\) in the same frame, not a comparison based only on the slopes' homology.

Let \(\zeta\ne1\) be the primitive cube root \(r=[a,b^{-1}ab]\) evaluates to. The field contains \(\zeta\) and has characteristic other than three. Use the true clock and shift \(A e_i=\zeta^i e_i,\ V e_i=e_{i+1}\), with indices in \(\mathbb Z/3\). Set \(c=\zeta-\zeta^2\) and
\[
                         F_{ij}=\zeta^{ij}/c\qquad(i,j\in\mathbb Z/3).
\]
Here \(c^2=-3\), and the Vandermonde determinant of \((\zeta^{ij})\) is \((\zeta-1)(\zeta^2-1)(\zeta^2-\zeta)=c^3\). Thus \(F\) has determinant one over this same field, without choosing a positive square root or adjoining any other element. One has \(F^{-1}AF=V\) by comparing columns of \(AF\) and \(FV\), and \(F^2=-P_0\), where \(P_0 e_j=e_{-j}\), by summing geometric series. It follows that \(FAF^{-1}=V^{-1}\). Since \(B^{-1}AB=V\), \(BF^{-1}\) commutes with the same regular clock \(A\), and is a determinant-one diagonal matrix \(D=\operatorname{diag}(D_i)\). Therefore
\[
 B=DF,\qquad W=D V^{-1}D^{-1},\qquad
                 K_i=\zeta^{q\tau i}\frac{D_i}{D_{i-q}}.
\]
This last expression is the \(i\)-th diagonal entry of the true \(K\): the two shift factors \(V^q,V^{-q}\) cancel after weighting the diagonal, preserving the order in the true slope word.

## 2. Exact trace elimination and the remaining annular coset

Taking the ordinary trace in the honest equation \(XBX^{-1}=BK^{-1}\) and reindexing \(i=j+q\) on its right gives
\[
       0=\sum_{j\in\mathbb Z/3}
             \zeta^{j^2}\bigl(1-\zeta^{q(2-\tau)j+1-\tau}\bigr)D_j .
\]
The denominator \(c\ne0\) in the common trace was cleared. For \(\tau=1\) the nonzero coefficients are at \(j=q,-q\), and \(1-\zeta^{-1}=-\zeta^{-1}(1-\zeta)\) gives \(D_{-q}=\zeta D_q\). For \(\tau=3\) the nonzero coefficients are at \(j=0,-q\), and the same identity gives \(D_0=D_{-q}\). These equivalences are valid even in characteristic two; every canceled factor is nonzero whenever the nonlifting case exists. Using \(\prod_iD_i=1\), the **single** remaining parameter \(d\in k^\times\) is therefore as follows:
\[
\begin{array}{c|ccc|ccc}
 &D_0&D_q&D_{-q}&K_0&K_q&K_{-q}\\ \hline
 \tau=1&\zeta^{-1} d^{-2}&d&\zeta d&
                \zeta d^{-3}&\zeta^2d^3&1\\
 \tau=3&d&d^{-2}&d&1&d^{-3}&d^3 .
\end{array}
\]
In particular \(\overline K=1\) projectively forces **\(K=I\) honestly**. In the \(\tau=1\) case it requires \(d^3=\zeta\), so over a field without a primitive ninth root there are no such nonlifting representations with the extra real slope \(\kappa\) killed. In \(\tau=3\) it requires \(d^3=1\). In each case, among these normalized matrices at projective \(\kappa=1\), the possible \(B\)'s are a single projective marked value if the indicated scalar equation has a solution: multiplying \(d\) by a cube root multiplies all three \(D_i\) by that root. These are necessary conditions in the actual global representation, not an existence claim.

In fact the remaining annulus conjugacy needs no distinct-eigenvalue hypothesis on \(B\). Put \(u=q\) for \(\tau=1\), and \(u=0\) for \(\tau=3\), as elements of \(\mathbb Z/3\). Let \(P_u e_j=e_{u-j}\), a reflection, and define
\[
                  X_0=-D\,\operatorname{diag}(\zeta^{ui})\,P_u\,D^{-1}.
\]
Its determinant is one: the reflection and \(-I\) have determinant \(-1\) each, and the diagonal matrix has determinant one. An entrywise calculation gives
\[
               X_0 B X_0^{-1}=BK^{-1}
 \quad\Longleftrightarrow\quad
 \frac{D_{u-j}}{D_{j-q}}
         =\zeta^{-q\tau j-u^2+2uj}\quad(j\in\mathbb Z/3).
\]
Indeed the reflection changes the exponent \(ij\) in \(F\) to \((u-i)(u-j)=ij-u(i+j)+u^2\); the specified diagonal factors leave on column \(j\) the multiplier \(\zeta^{u^2-2uj}D_{u-j}/D_j\). This is the required \(K_j^{-1}\) precisely in the displayed test. For \(\tau=1\), substituting \(u=q\) reduces that test with \(j=q+k\) to \(D_{-k}/D_k=\zeta^{qk}\), exactly the already checked ratio. For \(\tau=3,u=0\), it reduces to \(D_{-j}=D_{j-q}\), again the already checked ratio. Thus the trace requirement is sufficient for this full **annulus equation**, not just for equality of the characteristic polynomials. Its full set of determinant-one solutions is
\[
                         X_0\,C_{\operatorname{SL}_3(k)}(B),
\]
since the quotient between any two conjugators centralizes \(B\). This describes a genuinely marked necessary slice for the actual \(X\), also when \(B\) has repeated eigenvalues or is not semisimple over the field. It does not authorize freely replacing the old \(X\)-word by any element of the coset or claim that this slice has a nontrivial actual Ω point.