# A power relator in two finite cyclic factors, and the supplied-cycle Haken cap

For any integers \(a,b,k\ge2\) and any word \(w\in C_a*C_b\), the quotient \((C_a*C_b)/\langle\!\langle w^k\rangle\!\rangle\) is nontrivial. In the mixed cyclically reduced case it admits a \(\mathrm{PSL}_2(\mathbb C)\) representation in which both original cyclic generators retain their full orders. Here is an explicit trace proof that needs no bound on the cyclic syllable length or assumptions on the arithmetic of \(a,b,k\).

## 1. The arbitrary-length power-relator calculation

First cyclically reduce \(w\); conjugating it, or replacing it by its inverse, does not change the normal closure of \(w^k\). If it is empty or in one factor, the other factor survives by the corresponding retraction. Otherwise cyclically order its syllables as
\[
                    w=\prod_{j=1}^{s} A^{i_j}B^{h_j},
 \qquad
             s\ge1,\quad i_j\not\equiv0\pmod a,\quad h_j\not\equiv0\pmod b .
\]
Here \(A,B\) denote the two marked cyclic generators.

Let \(\lambda=e^{\pi i/a},\ \mu=e^{\pi i/b}\), and for \(t\in\mathbb C\) put
\[
 \begin{gathered}
  \mathcal A=\operatorname{diag}(\lambda,\lambda^{-1}),\qquad
  u=\binom{1}{1-t},\quad v^{T}=(t,1),\quad P=uv^{T},\\
  \mathcal B=\mu^{-1} I+(\mu-\mu^{-1})P.
 \end{gathered}
\]
The actual equality \(v^{T}u=1\) gives \(P^2=P\), a rank-one projector. Thus \(\mathcal B\) has eigenvalues \(\mu,\mu^{-1}\), determinant one, and
\(\mathcal B^h=\mu^{-h}I+(\mu^h-\mu^{-h})P\) for any integer \(h\). The two projective matrices have exact orders \(a,b\): the eigenvalue ratios are primitive \(a\)-th and \(b\)-th roots of unity, respectively. These matrices therefore define a representation of the free product into \(\mathrm{PSL}_2(\mathbb C)\) for every \(t\).

The \(\mathrm{SL}_2(\mathbb C)\) trace of the written product for \(w\) is a nonconstant polynomial in \(t\). Indeed the term obtained by choosing \(P\) at every one of the \(s\) positions has trace contribution
\[
       \prod_{j=1}^{s}(\mu^{h_j}-\mu^{-h_j})\,
       \prod_{j=1}^{s} v^T\mathcal A^{i_j}u
   =\prod_{j=1}^{s}(\mu^{h_j}-\mu^{-h_j})\,
       \prod_{j=1}^{s}\bigl(\lambda^{-i_j}
                          +(\lambda^{i_j}-\lambda^{-i_j})t\bigr).
\]
Its highest coefficient is nonzero by the actual nonzero residues of the syllables. Each expansion term with \(0<r<s\) projectors, read cyclically, instead has \(r\) contractions \(v^T\mathcal A^{m}u\), grouping the intervening diagonal powers (some grouped exponent may be zero); its degree is at most \(r\). With no projector the trace is constant. Thus the displayed degree-\(s\) coefficient cannot cancel.

Choose a complex root of the equation setting that trace equal to \(2\cos(\pi/k)\). At such a parameter the determinant-one word matrix has the two distinct eigenvalues \(e^{\pm\pi i/k}\) (distinct also when \(k=2\)); its \(k\)-th power is \(-I\). Its image in \(\mathrm{PSL}_2(\mathbb C)\) therefore satisfies the added relation \(w^k=1\), while the cyclic generator images still have their exact orders. The resulting quotient cannot be trivial. This calculation is solely a representation-theoretic obstruction for the specified free-product relation.

## 2. Consequence in the genuine supplied-cycle chart

Use the [supplied-cycle extraction](poincare-r03-supplied-four-cuff-scharlemann-cycle-cabling-extraction.md), §§1–4, and its [least-genus-three CGLS supplement](poincare-r03-supplied-four-cuff-cycle-forces-lens-and-noncyclic-caps.md), §§1–2, with every actual marking and the supplied-cycle hypothesis. The latter gives a genuine standard \(N_A^0\), an original lens cap \(N_A\) of order \(k\), and the actual opposite \(N_B\) that is Haken or a connected sum of two nontrivial lens spaces.

If \(N_B\) were the latter actual connected sum, its genuine group would be \(C_a*C_b\) with \(a,b\ge2\). Since \(N_A^0\) has trivial group, the marked original filling comparison of the extraction says precisely
\[
                        \pi_1(N_B)/\langle\!\langle w^k\rangle\!\rangle=1 ,
\]
where \(w\) is the image of the genuine new auxiliary core and the exponent \(k\) is the real extracted winding, at least two. Its syllable length in the *lens-factor* free product need not match its old sector length. Section 1 applies to this unrestricted word and contradicts triviality. Thus the unchanged actual \(N_B\) is an irreducible Haken genus-two manifold. This narrows only the supplied-cycle branch; it neither produces a real Scharlemann cycle nor recognizes the original \(m'\)-fill.
