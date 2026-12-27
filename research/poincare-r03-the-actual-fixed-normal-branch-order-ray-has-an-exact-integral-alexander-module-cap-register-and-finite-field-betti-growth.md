# The actual fixed normal branch-order ray has an exact integral Alexander-module cap register and finite-field Betti growth

**R651 — actual marked global branch tower homology, not the local ribbon-cap companion matrix.** Retain one fixed \(m,L\) and the actual normal regular branch-order ray of the [exact order/constant axis/affine genus theorem](poincare-r03-the-actual-normal-regular-minimum-sphere-towers-admit-exact-branch-index-rays-with-constant-axis-counts-affine-genus-and-linear-volume.md), exact @19:50:00.066071Z. In its notation let \(n_0\) be any positive multiple of \(r_0\) sufficiently large for the actual \(Z_{n_0}\) to be hyperbolic. This choice avoids assuming any small-order filling is geometric. Throughout this proof use the **same** descendants \(Z_{kn_0}\) of this actual \(Z_{n_0}\), for all positive integers \(k\). Their genuine normal ordinary exteriors are \(X_{kn_0}\to X_{n_0}\), each has the same number \(c\) of actual marked axis tori, and the covering has degree \(k\), longitudinal degree one and transverse branching order \(k\) after completion on every one of the marked axes. All source and original lower markings remain fixed as in that theorem.

Write \(E=X_{n_0}\), \(G_E=C_{n_0}\), and use the actual surjective character
\[
             \psi=\chi/n_0:G_E\longrightarrow\mathbb Z.
\tag{1}
\]
The exact no-shear lattice and the genuine ordered cusp filling data show that every **positive actual meridian** \(\nu_i\) of its \(c\) corresponding closed branch axes has \(\psi(\nu_i)=1\), and the indicated peripheral complementary longitude generator has \(\psi=0\). (It is this supplied longitudinal marking, not an asserted preferred zero-framing for an arbitrary multi-knot link in the closed layer.) Fix actual based accesses to the \(c\) peripheral groups, and denote these based meridians by \(\nu_1,\ldots,\nu_c\). Let \(N=\ker\psi\), \(\Lambda=\mathbb Z[t,t^{-1}]\), and let
\[
 A=H_1(E_\infty;\mathbb Z)=N^{\rm ab},\qquad
 u_i=[\nu_i\nu_1^{-1}]\in A\quad(2\le i\le c),
\tag{2}
\]
where \(E_\infty\to E\) is the genuine infinite cyclic cover for (1) and \(t\) acts on \(N^{\rm ab}\) by conjugation by \(\nu_1\). This specifies the action convention without an inverse ambiguity. As a module \(A\) is finitely generated over \(\Lambda\), by a finite CW structure for the compact ordinary exterior \(E\) and the corresponding cellular chain complex of finite-rank free \(\Lambda\)-modules on \(E_\infty\) (and the fact that \(\Lambda\) is Noetherian).

Put \(T_k(t)=1+t+\cdots+t^{k-1}\). Then the actual **integral** filled homology, including all torsion, is
\[
 H_1(Z_{kn_0};\mathbb Z)\ \cong\
 \frac{A}{(t^k-1)A+\sum_{i=2}^c \Lambda T_k(t)u_i}.
\tag{3}
\]
For \(k\mid k'\) the actual map \(Z_{k'n_0}\to Z_{kn_0}\) induces on (3) the natural quotient map, in particular a surjection. Equation (3) uses only the true marked meridional caps; it does not replace their character by an arbitrary generator.

Over any field \(F\), write the finitely generated \(F[t,t^{-1}]\)-module \(A_F=A\otimes_\mathbb Z F\) in any invariant-factor form
\[
 A_F\cong F[t,t^{-1}]^{s_F}\oplus
       \bigoplus_{j=1}^{h_F}F[t,t^{-1}]/(f_{F,j})
\tag{4}
\]
with nonzero, nonunit Laurent-polynomial invariant factors. Regard factors up to multiplication by a unit, and use ordinary polynomial representatives without zero roots for degrees and gcd. Let \(q_F(k)\) be the rank of the actual cap classes \(T_k u_i\) in \(A_F/(t^k-1)A_F\). Then
\[
 b_1(Z_{kn_0};F)=s_F k+
       \sum_j\deg\gcd(f_{F,j},t^k-1)-q_F(k).
\tag{5}
\]
In characteristic zero this simplifies to the exact ramification-degree law
\[
 b_1(Z_{kn_0};\mathbb Q)
    =b_1(Z_{n_0};\mathbb Q)+s_{\mathbb Q}(k-1)
      +\sum_{\substack{d\mid k\\d>1}}\varphi(d)e_d ,
 \qquad
 e_d=\#\{j:\Phi_d(t)\mid f_{\mathbb Q,j}(t)\}.
\tag{6}
\]
Here \(\Phi_d\) is the rational cyclotomic polynomial and \(\varphi\) Euler's totient; only finitely many \(e_d\) are nonzero. Equivalently rational \(b_1\) is affine-linear in \(k\) plus a bounded periodic correction, and has positive linear slope if and only if \(s_{\mathbb Q}>0\). We do **not** prove that the actual rank \(s_{\mathbb Q}\) is positive. The previous coherent free quotient implies \(b_1\ge2m\) independently of that rank.

In characteristic \(p>0\) write \(k=e a\) with \(e=p^v\), \(p\nmid a\). For each irreducible polynomial \(\pi\) in \(F[t]\) other than \(t\), use \(\operatorname{ord}_\pi(f)\) for its multiplicity. Then
\[
 b_1(Z_{kn_0};F)=s_F k+
 \sum_j\sum_{\pi\mid t^a-1}\deg(\pi)\,
                  \min(e,\operatorname{ord}_\pi f_{F,j})-q_F(e).
\tag{7}
\]
The correction has a concrete row-rank meaning. In one chosen decomposition (4), form the coordinate vectors of the actual \(u_i\) at \(t=1\) on all \(s_F\) free coordinates and on exactly those torsion coordinates with \(\operatorname{ord}_{t-1}(f_{F,j})\ge e\). The rank of these vectors over \(F\) is \(q_F(e)\). Residues are well-defined on these surviving torsion coordinates, since their annihilating polynomial vanishes at \(1\). In particular the correction is independent of \(a\) and eventually is the rank of just the actual free-coordinate residues. For the pure \(p\)-power subsequence \(k=p^v\) the eventual exact form is \(s_F p^v\) plus a constant. These positive-characteristic formulas are statements about field homology dimensions; no inference of integral torsion orders from them is made.

## 1. Genuine character and integral filling module

The previous theorem identifies the actual normal subgroups, so
\[
 \pi_1(X_{kn_0})=\ker(\psi\bmod k)\subset G_E
\tag{8}
\]
with the actual covering based at a fixed lift. Indeed intersect \(G_E=C_{n_0}\) with \(\ker(\chi\bmod kn_0)\) to get \(C_{kn_0}\). The true order and no-shear calculation there shows at each marked cusp the least positive meridian in this cover is \(\nu_i^k\), and its image in \(\ker(\psi\bmod k)\) has \(\psi=k\). There is exactly one cusp above each original \(E\) cusp because its actual positive meridian maps to a generator modulo \(k\). Thus the \(\nu_i^k\), accessed by lifts of the chosen based cusp paths, are exactly all \(c\) actual filling meridians into \(Z_{kn_0}\), up to conjugacy and orientation (which we have fixed by the positive source). This is the literal branched completion from (8), not a hypothetical surgery along a multiple of the actual lifted primitive meridian.

Since \(\psi(\nu_1)=1\), the actual \(G_E\) splits as the semidirect product \(N\rtimes\langle\nu_1\rangle\). Explicitly an element \(g\in G_E\) is \(g\nu_1^{-\psi(g)}\cdot\nu_1^{\psi(g)}\) with the first factor uniquely in \(N\). Hence the subgroup (8) splits as \(N\rtimes\langle\nu_1^k\rangle\). Upon abelianization, conjugation by this last generator becomes trivial, which precisely imposes \(t^k a=a\) on \(A=N^{\rm ab}\). The exponent map \(\psi/k\) gives the other free summand. Thus the **integer** abelianization is
\[
       H_1(X_{kn_0};\mathbb Z)\cong A/(t^k-1)A\ \oplus\ \mathbb Z[\nu_1^k].
\tag{9}
\]
For each \(i\ge2\), write \(h_i=\nu_i\nu_1^{-1}\in N\). The genuine group identity
\[
 \nu_i^k\nu_1^{-k}
    =h_i(\nu_1h_i\nu_1^{-1})\cdots
                    (\nu_1^{k-1}h_i\nu_1^{-(k-1)})
\]
follows by expanding \((h_i\nu_1)^k\). Its image in the first summand of (9) is \(T_k(t)u_i\). Dehn filling along all actual primitive meridian slopes imposes their normal closures in the ordinary group, by van Kampen on the corresponding filled solid tori. The relation for \(i=1\) kills precisely the displayed \(\mathbb Z\) summand, and each remaining relation is \(T_k u_i\) in the surviving module. Note that \( (t-1)T_k=t^k-1\); hence modulo \((t^k-1)A\) the \(\mathbb Z\)-span of these cap classes is exactly their \(\Lambda\)-span, as \(t\) acts as the identity on each. This proves (3), including integral torsion, with no assumption of either a homology sphere or a null-homologous individual branch core in the closed base \(Z_{n_0}\).

These based accesses are legitimate actual markings. A change in a based meridian \(\nu_i\) by conjugation represents the same filling normal closure; indeed relative to the fixed \(\nu_1\), for conjugation by \(g=a\nu_1^j\) with \(a\in N\) its new \(u_i\) in \(A\) is \(t^j u_i+(1-t)[a]\). Multiplying by \(T_k\) gives exactly the same class modulo \((t^k-1)A\), because \(t\) acts trivially on \(T_k u_i\) there. Choosing another splitting meridian gives a naturally equivalent quotient through the actual abelianization calculation (9); (3) is asserted for the displayed genuine choice.

If \(k'=qk\), then \(t^{k'}-1\) is a multiple of \(t^k-1\), and
\[
        T_{k'}=T_k(1+t^k+\cdots+t^{(q-1)k})
                    \equiv q T_k\pmod{t^k-1}.
\]
So the numerator identity on \(A\) induces the natural quotient from (3) at \(k'\) to (3) at \(k\). The actual ordinary subgroup inclusion in (8) is identity on \(N\), and sends \(\nu_1^{k'}\) to \((\nu_1^k)^q\); after filling both displayed \(\mathbb Z\) summands are killed. Thus this very quotient is the actual induced map on integral homology of the genuine branched map. This proves the claimed surjectivity, not an unrelated transfer for an unbranched closed cover.

## 2. Field structure and rational periodic terms

By the universal coefficient theorem for actual connected spaces, \(H_1(-;F)=H_1(-;\mathbb Z)\otimes_\mathbb Z F\) since \(H_0\) is free. Tensor the presentation (3), using right exactness of tensor; its resulting quotient is exactly the same presentation with \(A_F\). The coefficient action now factors through \(R_F=F[t,t^{-1}]\). This ring is a principal ideal domain (localization of the polynomial PID \(F[t]\)); the structure theorem gives (4). In the quotient by \(t^k-1\), every free coordinate contributes the \(k\)-dimensional vector space \(R_F/(t^k-1)\), and a torsion coordinate contributes \(R_F/(\gcd(f_{F,j},t^k-1))\) of dimension its gcd degree. The further cap classes lie in the \(t\)-fixed part of this vector space, so their \(R_F\)-span is their \(F\)-span. Subtract its dimension \(q_F(k)\); this proves (5).

In characteristic zero the polynomial \(t^k-1\) is squarefree. Its factor \(t-1\) contributes \(A_\mathbb Q/(t-1)A_\mathbb Q\) in the primary decomposition of \(A_\mathbb Q/(t^k-1)A_\mathbb Q\). All other primary components are annihilated by \(T_k\), and on the \(t-1\) component multiplication by \(T_k\) is multiplication by \(T_k(1)=k\ne0\). Thus \(q_\mathbb Q(k)\) equals the rank of the fixed residue classes \(u_i\) in \(A_\mathbb Q/(t-1)A_\mathbb Q\), exactly \(q_\mathbb Q(1)\). The contribution of the \(t-1\) primary quotient after this correction is precisely \(b_1(Z_{n_0};\mathbb Q)\) by (3) at \(k=1\). The free coordinates in the other primary components contribute \(s_\mathbb Q(k-1)\). The rational factorization
\[
                  t^k-1=\prod_{d\mid k}\Phi_d(t)
\]
has distinct irreducible factors, so a torsion coordinate \(f_{\mathbb Q,j}\) contributes \(\sum_{d\mid k,d>1,\ \Phi_d\mid f_{\mathbb Q,j}}\deg\Phi_d\) on these other summands. Since \(\deg\Phi_d=\varphi(d)\), summing gives (6). Finitely many torsion invariant factors have finitely many cyclotomic divisors; multiplicities do not change this formula. The correction in (6) is bounded and periodic, with a period any common multiple of the finitely many \(d>1\) for which \(e_d>0\) (period one if there are none). In particular rational first Betti number grows unboundedly along this exact degree ray if and only if \(s_\mathbb Q>0\). There is no inference regarding this module rank just from the actual hyperbolic exterior, the geometric genus law, or the fixed free quotient of its closed layers.

## 3. Exact repeated-root cap rank in positive characteristic

Let \(F\) be a field of characteristic \(p>0\), \(k=ea\) as stated, \(e=p^v\). In \(R_F\) the actual identities
\[
 t^k-1=(t^a-1)^e,\qquad
 T_k(t)=(t-1)^{e-1}
         \left(\frac{t^a-1}{t-1}\right)^e
\tag{10}
\]
hold by Frobenius, with \((t^a-1)/(t-1)\) a polynomial taking the nonzero value \(a\) at \(1\). Since \(p\nmid a\), the polynomial \(t^a-1\) is squarefree even if \(F\) is not algebraically closed: its derivative is \(a t^{a-1}\), coprime to it. Therefore the degree of each gcd in (5) is exactly the inner sum of (7). This uses irreducible factors over the chosen field \(F\) and does not require them to be linear.

In the primary decomposition of \(A_F/(t^k-1)A_F\), formula (10) shows \(T_k\) annihilates every component other than the \((t-1)\)-primary component (its other irreducible factors occur to full exponent \(e\)). On a free coordinate this remaining component is \(R_F/(t-1)^e\). On a torsion coordinate it is \(R_F/(t-1)^{\min(e,v_j)}\), with \(v_j=\operatorname{ord}_{t-1}f_{F,j}\) (absent if \(v_j=0\)). Multiplication by \(T_k\) kills those with \(v_j<e\) because it includes \((t-1)^{e-1}\). On every free coordinate and each torsion coordinate with \(v_j\ge e\) it sends the actual coordinate \(u_i\) to
\[
       a^e(t-1)^{e-1}\,u_i(1)\quad\bmod (t-1)^e .
\]
Indeed the second factor in (10) is a unit with residue \(a^e\ne0\), and multiplying by \((t-1)^{e-1}\) suppresses all higher residues. The Chinese remainder projection onto this actual primary component is precisely reduction to those powers of \((t-1)\). This gives independent one-dimensional lines in the surviving free and torsion coordinates, so the rank of the projected cap vectors is exactly the stated coordinate row rank, independent of the prime-to-\(p\) part \(a\). Taking \(a=1\) shows this rank is \(q_F(e)\). Substituting the gcd and cap computations into (5) proves (7).

Finally for \(k=e=p^v\) the only irreducible factor of \(t^a-1\) is \(t-1\) because \(a=1\). Once \(e>\max_j v_j\) (or immediately if there are no torsion factors), every torsion contribution is the fixed integer \(\sum_j v_j\), and the cap rank is the fixed rank on the free-coordinate residues of the actual \(u_i\). Thus the exact positive-characteristic Betti law on this pure power sequence becomes \(s_F e+\sum_j v_j-q_F(e)\) with the last two terms constant. More generally for every fixed \(a\) coprime to \(p\), the same argument with the finite set of irreducible factors of \(t^a-1\) gives eventual affine dependence on \(e\). All these dimensions come from the same integral marked quotient (3); no rational-to-integral substitution, or automatic bound of the torsion cardinality, is involved.

The geometric split free quotient in the exact preceding theorem, independently at each sufficiently large stage with the selected \(2m\) surfaces, gives \(b_1(Z_{kn_0};F)\ge2m\) in every field; the induction here supplies the **exact** branch-ray variation beyond that lower bound in terms of the actual ordinary exterior module (2). The original unknown source stays unchanged, and neither a general positive-rank assertion nor a general source recognition is a consequence of this calculation. \(\square\)
