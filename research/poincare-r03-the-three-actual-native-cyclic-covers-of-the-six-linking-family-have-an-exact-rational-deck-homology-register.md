# The three actual native cyclic covers of the six-linking family have an exact rational deck homology register

**R581 — true ordinary covers of explicit marked two-core exteriors.** For \(j\ge0\), take \(X_j\), the actual two-core exterior of the known-sphere simple-threefold source over \(K(60j+21,36j+13)\), with the positive independent true \(B,J\) meridians of [the affine theorem](poincare-r03-infinitely-many-actual-normalized-six-linking-two-bridge-covers-have-no-fibred-directions.md). In its actual primitive characters write
\[
  \phi_B=(1,0),\qquad \phi_J=(0,1),\qquad \phi_K=(2,1).
\]
The last is the exact pullback of the positive base knot meridional character: a true ramified meridian projects twice and a true pseudobranch meridian once. Let \(X_{j,m}^{\phi}\) be the genuine connected ordinary cyclic degree-\(m\) cover of \(X_j\) from \(\phi\bmod m\), and put \(d=\gcd(m,6)\). For \(j\ge1\), all three actual native covers have rational first homology
\[
   H_1(X_{j,m}^{\phi};\mathbb Q)
      \ \cong_{\mathbb Q[C_m]}\
   \mathbb Q^{\,2}\ \oplus\
   \bigoplus_{\substack{b\mid d\\ b>1}}\mathbb Q(\zeta_b),
   \qquad b_1(X_{j,m}^{\phi})=1+d .
\]
The generator of \(C_m\) acts trivially on the first summand and by multiplication by a primitive \(b\)-th root on each stated summand. The \(j=0\) comparison has the same formula, with one additional \(\mathbb Q(\zeta_{14})\) only for \(\phi_J\) and \(14\mid m\); this increases \(b_1\) by six. In particular, **if \(j\ge2\) and \(\gcd(m,6)=1\), none of these three actual degree-\(m\) exteriors fibres in any primitive integral direction**, including directions not initially stipulated to descend. This does not claim a result for arbitrary finite covers, nor for a branch or a meridional cap of these exteriors.

## 1. Exact cyclotomic computation and one doubled-root guard

Let \(z\) be the native cyclic Laurent variable for the selected character and \(S_6(z)=1+z+\dots+z^5\). The true normalized bivariate polynomial \(\Delta(t,s)\) in the affine theorem has the following exact specializations:
\[
 \Delta(z,1)=-z^{-3}S_6(z),\qquad
 \Delta(1,z)=-z^{-6}S_6(z)(J_0(z)+jJ_1(z)),\qquad
 \Delta(z^2,z)=-z^{-6}S_6(z)(K_0(z)+jK_1(z)).
\]
Their coefficient vectors in increasing degree are
\[
\begin{array}{c|l}
 J_0&(1,-1,1,-1,1,-1,1)\\
 J_1&(1,-3,4,-4,4,-3,1)\\
 K_0&(1,-5,9,-5,1)\\
 K_1&(3,-15,24,-15,3).
\end{array}
\]
The [literal specialization and cyclotomic replay](poincare-r03-actual-six-linking-native-cyclic-deck-homology-replay.js) collects the known thirty affine terms in the three actual characters, and checks the factors coefficient by coefficient. It then divides each pair of polynomials \(A,B\) by all cyclotomic polynomials \(\Phi_b\) with \(\deg\Phi_b\le\deg(A)\le6\). This is a finite exact test: prime factorization gives \(\varphi(b)^2\ge b/2\), since \(\varphi(p^a)^2/p^a=p^{a-2}(p-1)^2\ge1\) for every prime power except \(2\), whose factor is \(1/2\). Thus one needs \(b\le72\). Compute the integer polynomial remainders \(R_A,R_B\); if \(R_B\ne0\), any candidate integer \(j\) is the unique quotient \(-R_{A,i}/R_{B,i}\) from a nonzero coordinate of \(R_B\), and all other coordinates must vanish at that quotient. If \(R_B=0\), the replay checks \(R_A\ne0\). The resulting sole nonnegative integral exceptions are the \(J\) specialization \((b,j)=(6,1),(14,0)\), and there are none in the \(K\) specialization. At \(j=0\), \(J_0(z)=(z^7+1)/(z+1)=\Phi_{14}(z)\), with simple roots disjoint from those of \(S_6\).

At \(j=1\) in the \(J\) direction, the extra \(\Phi_6\) factor is at a root already present in \(S_6\). Its Betti contribution is not inferred from polynomial multiplicity. At the true primitive sixth root \(\zeta\), put \(t=1,s=\zeta\) in the genuine standard-tree Fox matrix and delete the actual \(J\) column; its boundary coefficient is \(\zeta-1\ne0\). The same replay computes its surviving rows in the genuine \(U,V,K\) columns from the actual four-\(P\), four-\(Q\) Schubert word:
\[
 \begin{pmatrix}
     2&-2\zeta&0\\
     -1+2\zeta&1-2\zeta&0\\
     2-2\zeta&2\zeta&0
 \end{pmatrix}.
\]
Its first two rows and columns give minor \(-2-2\zeta\ne0\) using \(\zeta^2=\zeta-1\), so its rank is exactly two at either primitive sixth root.

## 2. Genuine ordinary eigenspaces and all-direction nonfibering

The cellular complex of the actual ordinary cyclic cover in degrees \(0,1,2\) is the genuine Fox presentation complex with the given finite Laurent character; a presentation complex suffices for first homology of the actual subgroup. Over \(\mathbb C\) it splits into the evaluations at the \(m\)-th roots of unity. At \(z=1\) the homology is the transfer-invariant \(H_1(X_j;\mathbb C)=\mathbb C^2\). At a nontrivial \(m\)-th root \(\zeta\), one of the true four degree-one boundary coefficients is nonzero: use \(U\) in direction \(B\), and the actual \(J\) in the other two directions. Deleting that column is the coordinate identification of the kernel of the degree-one boundary with the other three coordinates. The surviving square matrix has determinant, up to sign and Laurent unit, equal to the omitted boundary coefficient times the specialized \(\Delta\), by the cofactor identity of the actual affine theorem. Thus the first homology is zero when \(\Delta(\zeta)\ne0\). At a simple zero of the specialized \(\Delta\) the rank is exactly two: rank at most one would kill all \(2\times2\) minors, and hence kill the derivative of the determinant at that root. At the one possible repeated root on this register the exact matrix in §1 gives the same rank two. Each true contributing nontrivial eigenvalue therefore has multiplicity one. The simple roots of \(S_6\) are exactly the nontrivial sixth roots of unity. Grouping the exact eigenvalues in the rational simple modules of \(\mathbb Q[C_m]\) gives the displayed register, including its additional \(j=0,\phi_J\) case.

Finally fix \(j\ge2\) and \(\gcd(m,6)=1\). Every rational first cohomology class of this actual cover is deck-fixed by the register. Transfer identifies this invariant space with the pullback of \(H^1(X_j;\mathbb Q)\). If a primitive integral class of the cover fibred, it would therefore be a nonzero rational multiple of the pullback of a primitive integral base class. The actual kernel of that base class meets the cover subgroup in the actual cover fibre kernel, with finite index; the kernel upstairs is finitely generated, so the actual base kernel is finitely generated. The genuine two-core exterior \(X_j\) is compact, orientable, irreducible (indeed its interior is the actual ordinary finite cover of the hyperbolic base knot exterior). The character is nontrivial and its kernel is a surface group up to this finite index, so the [actual Stallings fibration theorem, Theorem 2, printed p.95/physical p.1](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=1) applies. It would give a true primitive fibred direction on \(X_j\), which the affine theorem already excludes. This proves the announced ordinary-cover obstruction with no assumption that a hypothetical integral fibre class literally pulled back integrally. \(\square\)
