# The actual permutation-star preserved cap linking shifts are uniquely reconstructed from each normalized Alexander divisor

**R652 — exact finite integer-shift test in a supplied actual star permutation row.** Fix the original actual lower knot \(K\), one genuine isolated clean nested preserved cap with no closed normalized pairs, its actual star rooted tree, and its genuine companion permutation orbit visiting the entire tree and returning to the root. Let \(v_0=0,\ldots,v_{k-1}\) be the actual forward orbit order (in this row \(k\) is even by the already proved signed tree placement theorem). Abbreviate the genuine initial singleton contact signs and genuine integer linking shifts in that actual order by \(\delta_i=\delta_{v_i}\in\{1,-1\}\) and \(s_i=s_{v_i}\). The signs and \(k\) are fixed; the integer shifts are the quantities to be tested.

With
\[
 C_i=t^{-s_i}(1-t^{\delta_i}),\quad
 U_j=\prod_{i=0}^{j-1} C_i ,
\]
the exact actual normalized local factor is
\[
          F(t)=1-\sum_{j=1}^k U_j(t),\qquad
          F(1)=1,\quad F'(1)=\delta_0,\quad
          F\mid\Delta_K.
\tag{1}
\]
Here Laurent derivatives use the usual integral exponent formula also at negative exponents. For each Laurent associate class of integral divisors of the original fixed \(\Delta_K\), there is a unique representative \(F\) satisfying the displayed two normalizations. That representative is compatible with the precise actual placement polynomial (1) for **at most one** integer shift list \(s_0,\ldots,s_{k-1}\) with these fixed signs. We give an exact reconstruction and final equality check.

Consequently for fixed \(K\), actual \(k\), and actual sign list in this permutation row, there are only finitely many possible integer shift lists meeting this necessary, genuine Alexander factor condition. With the optional same-presentation determinant-three-power sign torsion condition, the finite list may first discard any factor with \(|F(-1)|\ne1\) using the separate actual torsion theorem. This result does not establish realization of any list by geometric tracks, does not bound arbitrary cap occurrences or \(k\), and is not a normalization to a different lower knot.

## 1. The finite exact normalized divisor list

Let \(\Lambda=\mathbb Z[t,t^{-1}]\). The exact ordinary local Alexander computation gives determinant of the genuine matrix \(\operatorname{diag}(1-t^{\delta_i})M-\operatorname{diag}(t^{s_i})\), dividing the actual \(\Delta_K\) integrally. Normalize its rows by the actual units \(-t^{-s_i}\), then use
\(\det(I-UV)=\det(I-VU)\) and the determinant-one actual \(I-P\) on its parent/subtree factor. This gives \(F=\det(I-P-BC)\), with \(F(1)=1\). In the actual permutation star placement the cycles are either the full forward companion cycle or an initial companion segment followed by its genuine parent edge to the root. All share the root, and the weight of each such cycle is minus the product of its companion factors \(C_i\) (matrix permutation sign combined with the edge signs). Thus the exact determinant is (1). Equivalently, without a packing argument, the nonroot row equations of this normalized matrix eliminate its generators as \(x_j=U_jx_0\), leaving the root relation \(F x_0=0\).

Each \(C_i(1)=0\) and \(C_i'(1)=-\delta_i\), so only the product \(U_1=C_0\) contributes to the first derivative, giving \(F'(1)=\delta_0\). This independent normalization is essential to distinguishing a genuine integer shift from a Laurent associate.

The fixed original Alexander polynomial is primitive and nonzero with \(\Delta_K(1)=\pm1\). The Laurent ring is a UFD; factor a fixed Laurent associate of this polynomial into finitely many nonunit irreducibles, with repetition. Since every divisor evaluates at \(1\) to \(+1\) or \(-1\), first choose the sign of any divisor representative \(f\) so \(f(1)=1\). There is now a unique Laurent power translate
\[
                         F=t^{\delta_0-f'(1)} f
\tag{2}
\]
having the required derivative and value at one. Indeed multiplication by \(t^h\) changes the derivative at one by exactly \(h\). Formula (2) is independent of the initial Laurent representative. Thus there is a finite exact list of possible normalized polynomials \(F\), one for each factor associate class (including the unit class), without assuming monicity, irreducibility, determinant-three, or fixed genus of \(K\). Taking \(\Delta_K\) itself modulo units is included among the candidates.

## 2. Reconstruction of the actual shift list

For an actual compatible list define its true Laurent tails
\[
 H_i=1+C_i+C_iC_{i+1}+\cdots+C_i\cdots C_{k-1},
             \quad 1\le i<k,\qquad H_k=1.
\tag{3}
\]
They satisfy \(H_i=1+C_i H_{i+1}\), \(H_i(1)=1\), and \(H_i'(1)=-\delta_i\) for \(i<k\). The first equation in (1) reads \(1-F=C_0 H_1\). Therefore start with the prescribed candidate from (2) and calculate the exact Laurent polynomial
\[
          G_1=\frac{1-F}{1-t^{\delta_0}},\qquad
          s_0=-\delta_1-G_1'(1),\qquad
          H_1=t^{s_0}G_1 .
\tag{4}
\]
The quotient exists in the integral Laurent domain: its numerator vanishes at \(1\), hence is divisible by \(1-t\), and \(1-t^{\delta_0}\) is a Laurent unit times \(1-t\). The value \(G_1(1)=1\) follows either by differentiating numerator and denominator at their simple zeros, or by comparing their coefficients modulo \((t-1)^2\); use the exact derivative normalization \(F'(1)=\delta_0\). Hence the selected shift in (4) is an integer and is the only one for which \(H_1'(1)=-\delta_1\). This forced rule comes from the actual tail and is not a choice of an arbitrary frame shift.

For \(1\le i<k\), suppose the candidate \(H_i\) has already been constructed with \(H_i(1)=1\) and \(H_i'(1)=-\delta_i\). Calculate
\[
            G_{i+1}=\frac{H_i-1}{1-t^{\delta_i}} .
\tag{5}
\]
Again the integral Laurent quotient exists and \(G_{i+1}(1)=1\). Set
\[
 \begin{array}{ll}
 s_i=-\delta_{i+1}-G_{i+1}'(1),&
                 1\le i<k-1,\\
 s_{k-1}=-G_k'(1),&i=k-1,
 \end{array}
 \qquad H_{i+1}=t^{s_i}G_{i+1}.
\tag{6}
\]
At each nonfinal step this is the unique integer translate with derivative \(-\delta_{i+1}\) at one; at the final step it is the unique translate of possible \(G_k\) with derivative zero. The modulus condition at that last step is **not sufficient**. Retain this candidate list if and only if the full resulting Laurent polynomial satisfies the exact final equality
\[
                                 H_k=1.
\tag{7}
\]
Thus the procedure never confuses a Taylor-jet comparison with an equality of full Laurent polynomials.

Every actual shift list must give exactly (4)–(6), since its genuine tails (3) satisfy all these recursions and derivatives. Conversely if an output meets (7), the integral identities (4),(5),(6) give \(1-F=C_0H_1\) and \(H_i=1+C_iH_{i+1}\) for the output shifts. Starting with \(H_k=1\) and reading them backwards proves that the constructed tails have exactly the complete product expansions (3); substitution gives the entire equation (1), not merely an equality at one. This proves both uniqueness and sufficiency for the **arithmetic factor equality** with the prescribed placement, not existence of a geometric cap realizing those shifts.

As a useful first explicit constraint, comparing the second coefficients in (4) yields
\[
 s_0=-\delta_1-\frac{F''(1)}{2\delta_0}
                    +\frac{\delta_0-1}{2}.
\tag{8}
\]
Every ordinary Laurent integer polynomial has even second derivative at one, so this is an integer identity, consistent with the full recursive rule. Other shifts are obtained from the actual full reconstructed tails rather than from a bounded number of original derivatives alone.

If the selected candidate is the unit class then \(F=t^{\delta_0}\). The recursion gives \(G_1=1\), \(s_0=-\delta_1\), \(H_1=t^{-\delta_1}\); successively \(G_{i+1}=t^{-\delta_i}\), so it gives the explicit unit shifts
\[
 s_0=-\delta_1,\quad
 s_i=\delta_i-\delta_{i+1}\ (1\le i<k-1),\quad
 s_{k-1}=\delta_{k-1}.
\]
The final equality holds. This recovers the earlier special unit arithmetic directly, without relying on any unverified unit-factor geometric normalization.

For fixed \(k\) there are finitely many fixed sign lists even if one wants to run this arithmetic check before specifying the actual signs. This does not imply finiteness uniformly in \(k\). The optional determinant-three-power restriction is the independent actual same-source ordinary-double torsion theorem, which under its own hypotheses implies local \(|F(-1)|=1\); when invoked, its earlier proof and true marking hypotheses are required. The reconstruction itself uses no such restriction.

**Exact antecedents.** Actual ordinary Alexander factor and shifts: `poincare-r03-the-actual-isolated-clean-nested-preserved-cap-has-a-marked-local-alexander-module-whose-determinant-divides-the-original-lower-knot-polynomial.md` (@19:58:50.109950Z). Actual star full orbit/parity placement theorem: `poincare-r03-the-actual-isolated-preserved-cap-tree-has-an-exact-signed-cycle-packing-determinant-and-star-placement-roster.md` (@19:29:47.900531Z). Optional additional same-presentation sign determinant restriction only: `poincare-r03-the-actual-star-preserved-cap-sign-torsion-is-cyclic-and-a-determinant-three-ordinary-double-forces-a-second-unit-determinant.md` (@19:42:23.011585Z). All recursive reconstruction and the normalized divisor test are independently proved above.
