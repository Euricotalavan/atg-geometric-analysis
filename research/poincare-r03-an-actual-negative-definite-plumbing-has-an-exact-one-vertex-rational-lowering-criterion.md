# An actual negative-definite plumbing has an exact one-vertex rational-lowering criterion

Supply an actual connected negative-definite genus-zero plumbing tree \(\Gamma\), normalized to have positive intersection entries on its edges, and fix a true vertex \(v\). Each actual component \(C\) of \(\Gamma-v\) has a unique neighbor \(i_C\) of \(v\). For an effective integral cycle \(z\) in that component define
\[
              \chi_C(z)=-\big(K_C(z)+z^2_C\big)/2,\qquad
              K_C(E_j)=-E_j^2-2 .
\]
The zero cycle is allowed in inequalities that do not ask for strict positivity. In these standard +1 edge coordinates, use [Némethi, §§4.1 and 6.2 (the rationality condition is at physical p.21)](https://msp.org/gt/2005/9-2/gt-v9-n2-p08-p.pdf#page=21): a negative-definite graph is rational exactly if the displayed function is at least one on every nonzero effective integral cycle. The positive edge convention here is also the one explicitly used for the Némethi lattice theory in [Alfieri–Baldwin–Dai–Sivek, §§7.1–7.2, physical pp.29–30](https://arxiv.org/pdf/2010.03800#page=29), as opposed to the oriented surgery-link basis in their §2.

Then lowering only the actual weight of \(v\) by some nonnegative integer makes an actual rational plumbing **if and only if**, for every actual deletion component \(C\),
\[
 \begin{split}
   &C\text{ is rational},\\
   &\chi_C(z)\ge z_{i_C}\quad\text{for every effective integral cycle }z\text{ in }C .
 \end{split}
\]
In particular, if the actual deletion consists entirely of true linear chains with all vertex weights at most minus two, then the supplied \(\Gamma\) is rational or almost rational, with this very \(v\) as lowering vertex. An explicit sufficient new centre weight is \(-B\), where \(B\) is at least the old positive weight magnitude and at least \(2\sum_C d_C\), with \(d_C\) the distance of the attached vertex from the closer virtual zero just beyond an end of its chain (end vertices have distance one). No actual graph or negative definiteness is being inferred for an arbitrary manifold.

## 1. The actual centre calculation

Tree edge signs may be normalized by diagonal sign switches on the oriented sphere bases of actual vertex pieces, preserving the actual plumbing type and assigning the canonical weight convention in these normalized coordinates. Fix those positive edges throughout. After replacing the centre weight by \(-B\), let \(m\ge0\) be its coefficient in an effective integral cycle of the whole actual graph, with \(z_C\) the coefficients in its deletion components. The canonical class evaluates to \(B-2\) at \(v\) and is unchanged on all component vertices. Along the unique actual edge to \(C\) the off-diagonal entries of the symmetric pairing are each \(1\). Thus the exact full expression is
\[
     \chi_{\Gamma_B}(m,(z_C))=
        m+\tfrac B2 m(m-1)+\sum_C\big(\chi_C(z_C)-m(z_C)_{i_C}\big).
\]
Every permitted lowering remains negative definite, since it subtracts a nonnegative multiple of the square of the \(v\)-coordinate.

If a lowering is rational, cycles with \(m=0\) supported in a single component give its rationality. Cycles with \(m=1\), any \(z\) in the specified component and zero in all other components give \(1+\chi_C(z)-z_{i_C}\ge1\); the central coefficient term containing \(B\) is then zero. These are the stated necessary conditions.

Conversely assume the two actual deletion conditions. For \(m=0\) and a nonzero full cycle, rationality of the nonzero component cycles proves positivity. For \(m=1\), the second condition gives \(\chi_{\Gamma_B}\ge1\) without using the centre weight. For all \(m\ge2\) the same actual negative definite component forms give fixed constants \(c_C>0\) and \(a_C\ge0\) such that, writing \(r=\|z\|_2\),
\[
          \chi_C(z)\ge c_Cr^2-a_Cr,\qquad
          \chi_C(z)-m z_{i_C}\ge
                      -\frac{(a_C+m)^2}{4c_C}\ge-D_Cm^2
\]
for \(D_C=(1+a_C/2)^2/(4c_C)\). The first inequality is the least eigenvalue bound for the actual positive-definite \(-Q_C\) and Cauchy for its fixed canonical linear term. The second uses \(z_{i_C}\le r\) and completing the square; the last uses \(m\ge2\). Choose an integer \(B\) no smaller than its old magnitude and \(4\sum_C D_C\). Since \(m(m-1)\ge m^2/2\) in this case, the centre's quadratic term absorbs the entire fixed loss in the actual formula, and the whole \(\chi_{\Gamma_B}\ge m>0\). This proves rationality of the actual lowered graph, including the case of an empty deletion.

## 2. Actual chain deletions

On a genuine chain \(C\) with vertex weights \(-b_j\), \(b_j\ge2\), attach virtual coordinates \(z_0=z_{r+1}=0\). Directly from its actual intersection form and canonical evaluations,
\[
          \chi_C(z)=\tfrac12\sum_{j=0}^{r}(z_{j+1}-z_j)^2
                    +\tfrac12\sum_{j=1}^r(b_j-2)z_j(z_j-1).
\]
The second sum is nonnegative for effective integers, and the first sum dominates half the total variation, since \(u^2\ge|u|\) for each integer difference \(u\). That variation is at least \(2z_i\) for any index \(i\). Thus the required inequalities hold at all actual attachment vertices, and \(z\ne0\) makes \(\chi_C(z)\ge1\) by choosing a positive coordinate. For the stated explicit lowering, Cauchy on the \(d_C\) actual/virtual steps from the nearer zero to the adjacent coordinate gives \(\chi_C(z)\ge z_{i_C}^2/(2d_C)\); hence \(\chi_C(z)-m z_{i_C}\ge-d_Cm^2/2\). The preceding proof now works with \(B\ge2\sum_C d_C\).

As a scoped consequence, an actual irreducible toroidal rank-two homology-order-two manifold cannot have any supplied negative-definite tree of this one-vertex chain-deletion type in either orientation, by the [actual AR torus-rank obstruction](poincare-r03-a-genuine-rank-two-homology-order-two-almost-rational-plumbing-has-the-lens-or-octahedral-model.md). This uses the supplied definite plumbing and preserves the chosen true vertex. No implication from diagram rank alone to the existence of such a plumbing is made.
