# The actual split-coefficient twist line has an exact double-branched Smith register

Keep the genuine split-eigenline family with \(A=-k(k+1)\), \(k\ge1\), and the precise upper \(m\)-matrices of [the actual split-coefficient moving-daughter theorem](poincare-r03-a-split-alexander-coefficient-gives-a-true-zero-framed-twist-line-of-distinct-two-contact-daughters.md). Write \(Q=2k+1\) and \(d_m=\gcd(Q,m+4)\). Then the **actual double cyclic branched cover of the actual \(m\)-th first-middle knot** has integral first homology
\[
                          \mathbb Z/d_m\ \oplus\ \mathbb Z/(Q^2/d_m).
\]
Every divisor of \(Q\) occurs among arbitrarily long original hyperbolic exponents. The first-middle knots all have the same normalized Alexander polynomial; nevertheless when \(d_m>1\) their integral Alexander modules cannot be cyclic, as the displayed specialization is already noncyclic. For the \(m=0\) normalized original the genuine Alexander module is cyclic. No global cyclic assertion is made for the other \(m\) with \(d_m=1\).

## 1. Use the true twofold exterior and its actual branched meridian

For the true original \(m\)-th first-middle knot exterior \(E_m\), let \(\widetilde E_m\) be its infinite cyclic cover from the actual meridian character \(t\) and \(\mathcal A_m=H_1(\widetilde E_m;\mathbb Z)\). Let \(E_{m,2}\) be the genuine connected twofold cyclic exterior cover. The literal peripheral subgroup of the degree-two covering torus has the basis \((\mu^2,\lambda)\) from the actual old knot meridian and preferred longitude, because that character is one on \(\mu\) and zero on \(\lambda\). The actual double branched cover is obtained by attaching its one solid torus with meridian the true \(\mu^2\), not a choice of longitude or arbitrary cover slope.

The cellular chain complexes of these exterior covers give
\[
 0\longrightarrow C_*(\widetilde E_m)
   \xrightarrow{\,t^2-1\,}C_*(\widetilde E_m)
   \longrightarrow C_*(E_{m,2})\longrightarrow0 .
\]
Indeed choose lifts of a finite cellular structure; the chains upstairs are free Laurent modules, and the true degree-two quotient identifies exactly translates by \(t^2\). The relevant long exact sequence makes \(H_1(E_{m,2};\mathbb Z)\) an extension of \(\mathbb Z=H_0(\widetilde E_m;\mathbb Z)\) by \(\mathcal A_m/(t^2-1)\mathcal A_m\). The actual loop \(\mu^2\) connects a chosen base vertex to its \(t^2\)-translate upstairs, so the connecting map sends its class to the generator up to orientation. It supplies the genuine free splitting summand. Attaching the actual branched solid torus kills precisely this loop in homology: the other primitive boundary direction maps onto the new solid-torus generator, eliminating that generator in Mayer–Vietoris. Thus the desired branched homology is \(\mathcal A_m/(t^2-1)\mathcal A_m\).

The true square Laurent presentation is \(C_m(t)=B_1-t B_2\varphi_m\). The integral Alexander polynomial
\[
                1-k(k+1)(t+t^{-1}-2)
\]
annihilates its cokernel by the adjugate and has value one at \(t=1\), so \(t-1\) acts invertibly on \(\mathcal A_m\). Precisely if \(\Delta(t)=1+(t-1)P(t)\), then \((-P(t))(t-1)=1\) on \(\mathcal A_m\). It follows that \((t^2-1)\mathcal A_m=(t+1)\mathcal A_m\). Evaluating the genuine square matrix at \(t=-1\) therefore gives the requested presentation over \(\mathbb Z\).

## 2. Read the exact Smith factors from the actual upper shear

Set \(K_0=k(k+1)\). In the true normalized product bases \(a=-K_0,\ b=1\) and
\[
  \varphi_m=\begin{pmatrix}r&s\\u&v\end{pmatrix}
    =\begin{pmatrix}mk^2&1-mk(k-1)\\1-mK_0&-2+m(k^2-1)\end{pmatrix}.
\]
The actual evaluated matrix is
\[
 D_m=B_1+B_2\varphi_m
                 =\begin{pmatrix}a+a r-u & a s-v\\-u&1-v\end{pmatrix}.
\]
Its determinant is \(-Q^2\), from the same genuine Laurent determinant \(t\Delta(t)\) at \(-1\). To compute the first Smith factor, note that \(D_{21}=mK_0-1\), \(D_{22}=3-m(k^2-1)\), and
\[
         K_0 D_{22}+(k^2-1)D_{21}
                     =3K_0-(k^2-1)=Q(k+1).
\]
The integer \(D_{21}\) is coprime to \(K_0\), so the common gcd of all four entries divides \(Q\). Modulo \(Q\), the number \(2\) is a unit, \(k=-1/2\), and direct evaluation of the actual matrix gives
\[
                D_m\equiv(m+4)
                    \begin{pmatrix}-3/16&9/16\\-1/4&3/4\end{pmatrix}
                   \pmod Q.
\]
The lower-left coefficient is a unit modulo \(Q\). Hence the common gcd is exactly \(\gcd(Q,m+4)\), and the product of the two Smith factors is \(Q^2\). This is the stated integral group. For any \(d\mid Q\) choose \(m\equiv d-4\pmod Q\); these exponents are arbitrarily long and give that exact factor \(d\). The dimensions and determinant are computed after specialization of the true cover module and do not identify surgery daughter homeomorphism types or imply a global cyclic module in the residue classes where the first Smith factor is one.
