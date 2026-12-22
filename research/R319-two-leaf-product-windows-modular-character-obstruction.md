# Modular misalignment is necessary for paired two-leaf product windows

Keep the exact paired two-leaf product hypotheses, actual markings and core quotient of the [aligned-character representation proof](R318-aligned-two-leaf-product-windows-projective-obstruction.md), §1. In particular each actual side quotient is a free product of two cyclic groups of orders at least two, with genuine unit generators \(X_{H,1},X_{H,2}\), \(D_H=X_{H,1}^{-1}X_{H,2}\), and any \(k\in\pi_1C\) maps to \(D_H^{\chi_H(k)}\). Here \(\chi_H\) is primitive integral and is only orientation-defined up to sign.

**Stronger result.** If for some \(n\ge2\) and \(q\in(\mathbb Z/n)^\times\)
\[
                         \chi_A\equiv q\,\chi_B\pmod n
\]
on the actual \(C\), there is a nontrivial \(\operatorname{PSL}_2(\mathbb C)\) representation of the literal filled manifold group. In particular, if \(M\) is simply connected, the two integral characters are rationally independent and span a **primitive rank-two sublattice** in \(H^1(C;\mathbb Z)\). This does not force such a modular alignment, nor classify their geometric supports.

## 1. Finite product orders with arbitrary diagonal targets, including triangular exceptions

Fix \(\delta=e^{\pi i/n}\), and let \(D=\operatorname{diag}(\delta,\delta^{-1})\). Prescribe the actual matrix targets \(D_A=D,\ D_B=D^q\). In each case they have distinct eigenvalues and represent projective elements of exact order \(n\). With the original cyclic pair orders \(m_1,m_2\), use the earlier matrices
\[
 P=\operatorname{diag}(\lambda,\lambda^{-1}),\quad
 Q=\begin{pmatrix}z&1\\ z(b-z)-1&b-z\end{pmatrix},
 \qquad \lambda=e^{\pi i/m_1},\quad b=2\cos(\pi/m_2),
\]
for \(X_1^{-1},X_2\). Each has its exact projective order. Choose \(z\) to make \(\operatorname{tr}(PQ)\) the prescribed trace (an affine bijection in \(z\)); semisimplicity allows conjugation so \(PQ\) is exactly the prescribed \(D_H\). Do this independently for both sides, and fix those diagonal coordinates.

At these traces the pair need **not** be irreducible, but \(P\) and \(Q\) never commute: they did not commute in the first coordinates because \(\lambda\ne\lambda^{-1}\) and \(Q_{12}=1\). Hence \(P\) does not commute with \(D_H=PQ\). In the diagonal coordinates it has at least one nonzero off-diagonal entry. The same is true of its inverse. If it has exactly one, we may reverse which one while fixing \(D_H\): replace the two cyclic generator matrices \(P,Q\) by \(P^{\mathsf T},Q^{\mathsf T}\), then conjugate both by \(P^{-\mathsf T}\). Indeed
\[
       P^{\mathsf T}Q^{\mathsf T}=(QP)^{\mathsf T}
             =P^{\mathsf T}D_H^{\mathsf T}P^{-\mathsf T},
       \qquad D_H^{\mathsf T}=D_H.
\]
Under this conjugation the new first generator is still \(P^{\mathsf T}\). This is a new valid assignment of the two free-product generators (not an assertion that transpose is a homomorphism); cyclic orders are unchanged. So in either side one may arrange whichever off-diagonal entry is needed in the transverse \(X_1\) or \(X_1^{-1}\). The statement includes \(m_i=2\) and \(n=2\).

## 2. The actual filling and a nonzero bend

The two side representations agree on every actual element of \(\pi_1C\) in the **projective** group, since the old images are \(D^{\chi_A(k)}\) and \(D^{q\chi_B(k)}\). They need not agree as \(\operatorname{SL}_2\) lifts; projective equality is all van Kampen uses. Keep the genuine transverse comparison of the old proof: with \(\eta=\eta_{A,1}\), \(\kappa=\eta_{B,1}\eta^{-1}\in K\), the old \(\tau\) is represented projectively by \(X_{A,1}D_B^{-\chi_B(\kappa)}X_{B,1}^{-1}\). Thus its only extra middle factor is diagonal.

Set \(L=X_{A,1}D_B^{-\chi_B(\kappa)}\) and \(N=X_{B,1}^{-1}\) in the chosen matrix lifts. Arrange by §1 that, for example, \(L_{21}N_{12}\ne0\); diagonal multiplication does not erase an off-diagonal entry. Bend the B matrices by \(J_t=\operatorname{diag}(t,t^{-1})\), which preserves all its \(C\)-images. Then
\[
 \operatorname{tr}(LJ_tNJ_t^{-1})=a t^2+b+c t^{-2},
       \quad a=L_{21}N_{12}\ne0,\quad c=L_{12}N_{21}.
\]
If \(c\ne0\), setting this trace to \(1\) gives a quadratic in \(t^2\) whose constant and leading coefficients are nonzero, so a nonzero complex solution exists. If \(c=0\), choose \(1\) or \(-1\) unequal to \(b\) and solve directly for \(t^2\ne0\). Both chosen traces give an element of exact projective order three. Old \(d\) vanishes on the genuine side quotients, so the actual meridian \(d^j\tau^{\pm3}\) vanishes. This gives the actual \(M\)-representation; a marked cyclic generator still has its original order \(\ge2\).

## 3. Integral consequence

Because both characters are primitive, their reductions modulo every prime are nonzero. They are linearly dependent modulo a prime \(p\) exactly when they are congruent up to a unit modulo \(p\). If they are rationally dependent they are already equal up to sign. Otherwise, in any integral basis, a prime divides the gcd of the \(2\times2\) minors of their two-column character matrix exactly when they become dependent modulo that prime. This gcd is the index of their rank-two span in its saturation, by the elementary Smith normal form. Therefore every nontrivial index gives the nontrivial projective representation, and simple connectivity requires index one. This is a genuine arithmetic restriction on the two **actual** horizontal-pocket markings; it does not follow from separate primitiveness of the individual characters.


## 4. Exact limitation of the quotient killing both product windows

Let \(\mathcal Q\) be the quotient of the original actual \(\pi_1M\) killing the normal images of both actual product-window groups \(\pi_1 S_A,\pi_1 S_B\). This is the quotient used throughout this representation argument. If the pair \((\chi_A,\chi_B)\) does **not** surject onto \(\mathbb Z^2\), §3 and the modular argument make \(\mathcal Q\) nontrivial: the representation already kills both window groups, and therefore factors through \(\mathcal Q\).

If the pair **does** surject, take actual \(k_1,k_2\in\pi_1C\) of character coordinates \((1,0)\), \((0,1)\); these exist because \(\pi_1C\to H_1C\) is onto. The true common \(C\)-relations then kill \(D_A,D_B\) separately in \(\mathcal Q\). Each side \(C_{m_1}*C_{m_2}\) with \(D_H=X_1^{-1}X_2\) killed becomes exactly \(C_{\gcd(m_1,m_2)}=C_{r_H}\), since the two generating cyclic letters are identified. Conversely no further common \(C\)-relations remain after these two, as every \(C\)-image was a corresponding power of \(D_H\). The old \(\tau\) becomes \(X_{A,1}X_{B,1}^{-1}\), and the old \(d\) was already killed. Thus in this case \(\mathcal Q\) is **exactly** the [old triangle quotient](R276-actual-winding-three-triangle-quotient-and-cuff-homology.md):
\[
       (C_{r_A}*C_{r_B})/
            \langle\!\langle (X_{A,1}X_{B,1}^{-1})^3\rangle\!\rangle .
\]
In the named residual the separate triangle obstruction already forces one \(r\) to be \(1\) and the other coprime to three. Under those necessary conditions, this quotient killing both windows is trivial **if and only if** the two characters jointly surject onto \(\mathbb Z^2\). Thus genuinely saturated unaligned data cannot be treated by any representation that kills both whole window groups. This is a limitation of that fixed quotient, not of all possible representations of the original manifold group.
