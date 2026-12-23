# A bilateral diskbusting separator cannot have equal two-meridian and common-kernel widths

Consider the actual closed strongly irreducible Heegaard splitting of an integral homology sphere, with genus at least two and the actual onto joint marking \(\Phi=(u_A,u_B)\) to \(F_A\times F_B\). Suppose its common kernel \(K\) is nontrivial. For an actual essential separating curve \(\alpha\) diskbusting on both sides, let \(m_A,m_B\) be its minimum geometric intersections with the actual respective meridian sets, and let \(m_K\) be its least literal crossing number among transverse representatives of nontrivial common-kernel classes. These are positive even integers. Then
\[
                   m_K\ \ge\ \max(m_A,m_B),\qquad
                   m_A=m_B=m_K\text{ is impossible.}
\]
In particular if \(m_A=m_B\), their common value is at least two below \(m_K\). If a nontrivial common-kernel class crosses \(\alpha\) just four times, there is a genuine original meridian on at least one side meeting \(\alpha\) just twice. No existence of a four-crossing class or an original weak reduction is asserted.

## 1. An actual phase comparison at putative common minimum

The first inequality follows from the [planar weighted lower bound](poincare-r03-actual-separator-cut-graphs-have-ordered-antipodal-connectors-at-common-minimum-width.md), §1. Suppose \(w=m_A=m_B=m_K\). The [two-crossing exclusion](poincare-r03-a-separating-curve-diskbusting-on-both-sides-cannot-be-crossed-twice-by-a-common-kernel-loop.md) gives \(w\ge4\). Use the actual stretched smooth common-kernel systole and cut graphs in the [antipodal connector theorem](poincare-r03-actual-separator-cut-graphs-have-ordered-antipodal-connectors-at-common-minimum-width.md), §§2–3. The curve \(C\) upstairs in \(\Sigma_K\) has \(w\) named successive phases, the open intervals between its genuine separator crossings. Each phase lies in one actual cut piece of \(\Sigma_K\), and its projections lie in the corresponding actual cut pieces of \(\Sigma_A,\Sigma_B\). The projected cut walks in all three graphs are simple \(w\)-cycles.

For an ordered contact denote its source phase by the second parameter visit and its target phase by the first: a label \(g=(a,b)\) means \(C(t)=g C(t')\), with \(t\) target and \(t'\) source. Thus \(g\) sends the actual source piece to the actual target piece, not just their original side types. Both contact ratios are tight. Each active row or column has exactly two entries, so the finite nonempty contact support graph has degree two at all active vertices. The mate in either an actual row or an actual column adds \(w/2\) to each of its two phase labels, by the real four-contour calculation of the cited theorem. In any one connected component of the support, therefore, the edge labels have just two types \((s_0,t_0)\) and \((s_1,t_1)\), source then target, where both pairs of phases differ by \(w/2\). Both types occur once in every row and column of that component. The source and target phase-pairs need not agree, and no assertion that the labels individually preserve either pair is needed.

Write \(S_A,S_B\) for its finite nonempty row and column sets. The two types give two bijections \(\psi_i:S_A\to S_B\), \(i=0,1\). By the actual contact marking, \((a,\psi_i(a))\) sends the old lifted \(s_i\)-piece to the old lifted \(t_i\)-piece. For any two labels \(a,a'\in S_A\), compose the second such map with the inverse of the first. The actual joint deck element
\[
 \left(a^{-1}a',\ \psi_i(a)^{-1}\psi_i(a')\right)
\]
therefore stabilizes the same actual lifted source piece \(s_i\). This uses the same actual target piece for that fixed type, so there is no free choice of relative conjugation or base shift.

The stabilizer of this actual source lift in the joint deck group is the joint image of the corresponding old cut side, with its actual lifting stem. This is the ordinary covering-stabilizer description. Since the old side injects into both handlebodies by the relative Loop Theorem, its two coordinate projections identify it with its respective stabilizers in the planar covers, using the same old lifting stem. In particular the true phase isomorphism sends each first-coordinate difference \(a^{-1}a'\) to exactly the second-coordinate difference displayed above. Put
\[
       T_X=\{x^{-1}x':x,x'\in S_X\},\qquad J_X=\langle T_X\rangle
       \quad(X=A,B).
\]
We obtain genuine isomorphisms \(\Theta_i:J_A\to J_B\) by restricting the two actual source phase isomorphisms. In fact each sends \(T_A\) onto \(T_B\), since each \(\psi_i\) is a bijection. Thus \(J_X\) stabilizes both named antipodal source pieces on side \(X\), and \(\Delta=\Theta_1^{-1}\Theta_0\) permutes the finite generating set \(T_A\). In particular \(\Delta\) has finite order.

## 2. The actual opposite orders force the two phases to agree

Choose one actual half of the \(C\) cut cycle in \(\Sigma_K\) between the source phases \(s_0,s_1\). Its projections are the reference connectors in the two planar covers. By the cited connector theorem the \(J_X\)-orbit of this connector is indexed faithfully by \(J_X\), and the two endpoint rotations on this orbit are opposite. At each endpoint the marked phase isomorphism identifies the real incident seam lines under the same oriented original cut side; it matches the reference seam because both come from this very common-kernel half-cycle. Hence \(\Theta_0\) preserves the phase-\(s_0\) circular orders across the two covers, and \(\Theta_1\) preserves the phase-\(s_1\) orders. Reversing at both covers shows that \(\Theta_1\) also preserves the phase-\(s_0\) orders. Therefore \(\Delta\) preserves the circular order on \(J_A\), fixing the identity address (the very reference connector).

Delete that address. The rest has its linear order induced by the anchored circular order. A finite-order order-preserving permutation of a linearly ordered set fixes every element: a strict increase or decrease would iterate strictly until returning. This includes the cases of a trivial subgroup or no distinct triple. Therefore \(\Theta_0=\Theta_1\).

Fix any \(a_0\in S_A\) and apply that equality to all \(a_0^{-1}a\). It gives \(\psi_1(a)=k\psi_0(a)\) for every \(a\), with the single element \(k=\psi_1(a_0)\psi_0(a_0)^{-1}\). The two maps are onto the same finite nonempty \(S_B\). Thus left multiplication by \(k\) permutes \(S_B\), so some positive power of \(k\) fixes an element of the free group. This makes \(k=1\) by torsion-freeness. But now the same ordered joint deck label occurs in the two different contact phases for every \(a\in S_A\). A smooth common-kernel systole has at most one contact for a nonidentity joint deck label, by the [systole contact argument](poincare-r03-adaptive-smooth-systolic-ratio-controls-the-actual-projected-contact-array.md), §2. This contradiction excludes equal widths.

Finally, if a nontrivial common-kernel class has four crossings, the two-contact exclusion and even crossing parity give \(m_K=4\). Both meridian minima are positive even integers at most four by the first inequality; they cannot both be four by the preceding proof. Thus at least one is two, attained by an actual original meridian.
