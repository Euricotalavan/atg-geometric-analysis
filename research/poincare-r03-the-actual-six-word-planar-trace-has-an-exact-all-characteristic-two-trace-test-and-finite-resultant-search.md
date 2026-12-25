# The actual six-word planar trace has an exact all-characteristic two-trace test and finite resultant search

**R553/554 — exact algebra for supplied genuine marks.** Consider the normalized six-word presentation of the [actual even four-return, negative-directed-span chart](poincare-r03-six-actual-even-four-return-six-word-residue-families-have-full-projective-linear-quotients.md),

\[
 Q=(C_j*C_d)/\langle\!\langle x^{3\sigma}y^{-1}x y^D x^{-1}y^2
                            \rangle\!\rangle ,
\quad \sigma=\pm1,
\quad \gcd(j,d)=\gcd(j,3)=\gcd(d,D)=\gcd(d,D+1)=1,\quad d\text{ odd}.
\]

We may also consider this as an abstract supplied cyclic presentation without asserting chart occurrence. The group is perfect by its genuine exponent vector \((3\sigma,D+1)\) and the coprime cyclic orders. The following test is exact for existence of a nontrivial homomorphism into \(PGL_2\) over **any algebraically closed field** \(K\), in every characteristic. It uses just the two squared traces, choice of their square roots, one polynomial relation, one nonvanishing condition and one recurrence ratio. For any fixed supplied \((j,d,D,\sigma)\), it gives a finite exact arithmetic decision over all positive characteristics, by integer resultants, finite root lists and explicit matrices. It does not assert existence over the prime field itself, or any occurrence of the chart.

## 1. The exact two-trace criterion

Use a pair of prospective projective orders

\[
                  n>2,\quad n\mid j,\qquad m>3,\quad m\mid d .
\]

Thus \(n\ne3\), \(m\) is odd, and \(\gcd(n,m)=1\). Here are the allowed squared-trace sets for each such order \(h\). If the characteristic is zero or prime to \(h\), take the numbers \(2+\zeta+\zeta^{-1}\) for primitive \(h\)-th roots \(\zeta\) in \(K\). If the characteristic is a prime \(p\) dividing \(h\), take the singleton \(\{4\}\) for \(h=p\) and the empty set otherwise. These are precisely the possible squared traces of a determinant-one matrix with **nonscalar** class of exact projective order \(h\): in the semisimple case use the distinct eigenvalue ratio; the repeated-eigenvalue nonscalar case is a scalar times a nonidentity unipotent with projective order \(p\). No such finite order occurs for the latter in characteristic zero.

Let \(e,c\) be allowed squared traces for \(n,m\), respectively, with \(a^2=e,\ b^2=c\) in \(K\). Set

\[
 P_+(e,c)=(1-e)c^2+(e^2-2)c+1,\qquad
 P_-(e,c)=(1-e)c^2+(3e-2)c+e^2-3e+1.
\]

Read \(Y^D=F_D(b)Y+G_D(b)I\) universally for a determinant-one matrix \(Y\) of trace \(b\). The polynomials \(F_D,G_D\in\mathbb Z[b]\) are defined for all integer \(D\) by

\[
 (F_0,G_0)=(0,1),\qquad (F_{h+1},G_{h+1})=(bF_h+G_h,-F_h),
\quad (F_{h-1},G_{h-1})=(-G_h,F_h+bG_h).
\]

The exact test is to find an allowed \(n,m,e,c,a,b\) satisfying

\[
\boxed{\quad
 a b(1-e)(1-c)\ne0,\quad
 P_\sigma(e,c)=0,\quad
 e+(c-4)(c-1)^2\ne0,\quad
 (c-1)^2 G_D(b)+e b F_D(b)=0 .
 \quad}                                                        \tag{T}
\]

All constants here are interpreted in the actual field. In particular the nonvanishing and recurrence equations are not to be read only in odd characteristic.

**Necessity.** The nontrivial projective image of \(Q\) is perfect and cannot preserve a common line, because the triangular projective subgroup is solvable. Over an algebraic closure choose determinant-one lifts \(X,Y\) of the individual generator images. Neither projective generator is trivial, and the four matrices \(I,X,Y,XY\) are independent by the [diagonal/Jordan proof](poincare-r03-a-perfect-cyclic-four-word-presentation-has-an-exact-projective-visibility-criterion-in-every-characteristic.md#1-necessity-including-unipotent-projective-generators). Put \(a=\operatorname{tr}X,\ b=\operatorname{tr}Y,\ e=a^2,\ c=b^2,\ t=\operatorname{tr}(XY),\ w=ab-t\), and write
\[
 Y^D=FY+GI,\qquad X^{-3\sigma}=K_0 X+L_0 I,\qquad
 (K_0,L_0)=
 \begin{cases}(1-e,a(e-2))&\sigma=+1,\\
 (e-1,-a)&\sigma=-1.
 \end{cases}
\]
(The symbol \(K_0\) is a scalar coefficient, not the recipient field.) Since \(Y\) has odd projective order \(m>1\), \(b\ne0\) by Cayley--Hamilton. Since \(\gcd(j,3)=1\), \(X^3\) is projectively nontrivial, so \(K_0\ne0\). Also \(\gcd(d,D)=1\) ensures \(F\ne0\).

The actual marked relator, with an allowed central sign \(\varepsilon^2=1\), reads
\[
 XY^D X^{-1}Y^2=\varepsilon\,Y X^{-3\sigma}.
\]
As in the exact coefficient calculation of the [characteristic-zero exclusion](poincare-r03-the-actual-even-four-return-six-word-common-trace-has-no-characteristic-zero-projective-two-dimensional-image.md#1-exact-two-by-two-coefficients-including-the-possible-order-two-generator), the identities \(XYX^{-1}Y^2=(-a+bw)XY-wX+Y\) and \(YX=-XY+bX+aY-wI\) give precisely
\[
 F(-a+bw)=-\varepsilon K_0,\quad
 Fw=-\varepsilon K_0 b,\quad
 F+bG=\varepsilon(K_0 a+L_0),\quad
 G=\varepsilon K_0 w.                                           \tag{1}
\]
These four equations use only determinant-one polynomial identities and basis independence, and hold even in characteristic two.

The first two equations give \(Fa=\varepsilon K_0(1-c)\). If \(a=0\), then \(c=1\). In **every** characteristic, \(Y^3=(b^2-1)Y-bI\) is then scalar; since \(Y\) is not projectively trivial, its order is three. But \(L_0=0\) for \(a=0\), and the third equation of (1) gives \(F=-bG\), so \(Y^D=-GY^2\) by Cayley--Hamilton. Thus \(D=2\bmod3\), contradicting \(\gcd(d,D+1)=1\). This excludes \(a=0\) and \(c=1\) in all characteristics, not just semisimple ones. In particular order two of \(X\) (necessarily trace zero for a nonscalar determinant-one involution), and order three of \(Y\) (necessarily squared trace one), are impossible. These are the promised restrictions on \(n,m\).

From (1) now obtain
\[
 F=\varepsilon K_0(1-c)/a,\qquad
 w=ab/(c-1),\qquad
 G=\varepsilon K_0 ab/(c-1),\qquad
                 t=ab(c-2)/(c-1).                             \tag{2}
\]
Substitute these into the third equation of (1), giving \(e-(c-1)^2=a(c-1)L_0/K_0\). Clearing the nonzero denominators gives exactly \(P_\sigma(e,c)=0\), and the ratio \(G/F=-eb/(c-1)^2\) is the recurrence equation of (T).

Finally, for a pair of nonscalar determinant-one matrices over an algebraically closed field, absence of a common invariant line is equivalent to
\[
                   \mathscr D=a^2+b^2+t^2-abt-4\ne0 .
\]
For a direct all-characteristic verification, if \(X=\operatorname{diag}(\xi,\xi^{-1})\) has distinct eigenvalues and \(Y=(u,v;z,h)\), this polynomial is \(-(\xi-\xi^{-1})^2vz\) using \(uh-vz=1\), so it vanishes exactly when one coordinate eigenline is invariant. If \(X=\xi I+N\) with \(N_{12}=1\) and \(\xi^2=1\), then \(a=2\xi\) and \(t=\xi b+Y_{21}\), giving \(\mathscr D=(t-\xi b)^2=Y_{21}^2\), exactly the unique eigenline test, also in characteristic two. With (2) this reduces to
\[
                             \mathscr D
                       =c-4+\frac{e}{(c-1)^2}.
\]
Its nonvanishing is the third condition in (T). This completes necessity.

## 2. Sufficiency with explicit determinant-one matrices

Conversely, suppose a tuple in (T) survives. Set \(t=ab(c-2)/(c-1)\), \(w=ab-t\), and choose a root \(u\in K\) of \(u^2+wu+1=0\). Define
\[
 X=\begin{pmatrix}0&-1\\1&a\end{pmatrix},\qquad
 Y=\begin{pmatrix}0&u\\u+w&b\end{pmatrix}.
\]
The root is nonzero, and both matrices have determinant one, traces \(a,b\) and product trace \(t\). Both are nonscalar. Their true projective orders are exactly \(n,m\), respectively, by the allowed squared-trace sets above: the ratio roots in the semisimple case are determined up to inversion by the squared trace, and squared trace \(4\) in the Jordan case gives a nonscalar repeated eigenvalue. The third condition of (T) gives \(\mathscr D\ne0\), hence no common invariant line.

Put
\[
 F_0=K_0(1-c)/a,\qquad G_0=K_0ab/(c-1).
\]
These are nonzero. With \(K_0,L_0\) as above and this \(w\), conditions \(P_\sigma(e,c)=0\) and the nonzero denominators reverse the exact coefficient derivation, so \((F_0,G_0)\) satisfies all four equations (1) with \(\varepsilon=1\). Consequently the determinant-one identities give
\[
                 X(F_0Y+G_0I)X^{-1}Y^2=YX^{-3\sigma}.
\]
Taking determinants shows \(\det(F_0Y+G_0I)=1\). The recurrence yields the actual \(F=F_D(b),G=G_D(b)\); since \(m\mid d\) and \(\gcd(d,D)=1\), \(F\ne0\). The last equation of (T) says \(G/F=G_0/F_0\). Thus \(FY+GI=\varepsilon(F_0Y+G_0I)\) for a nonzero scalar \(\varepsilon\); determinants force \(\varepsilon^2=1\). This is exactly the required projective relator, and the projective cyclic-order relations hold since \(n\mid j,m\mid d\). The irreducible constructed pair gives the nontrivial representation, including in characteristic two where \(\varepsilon=1\).

## 3. Finite integer resultant shortlist for every fixed genuine set of marks

For \(h>2\) define the monic integer squared-trace polynomial
\[
 \Psi_h(E)=\prod_{\substack{\zeta\ {\rm primitive}\ h{\rm th\ root}\\
                                    \zeta\ {\rm modulo\ inversion}}}
                       (E-2-\zeta-\zeta^{-1}).
\]
Its coefficients are rational algebraic integers by cyclotomic Galois invariance, so are in \(\mathbb Z\). Equivalently it is computed from the actual integer cyclotomic polynomial by the identity
\[
                 \Phi_h(z)=z^{\varphi(h)/2}\Psi_h(2+z+z^{-1}).
\]
For \(p\nmid h\), the roots of \(\Psi_h\bmod p\) are exactly the allowed semisimple squared traces of order \(h\). Indeed every primitive \(h\)-th root in characteristic \(p\) is a root of \(\Phi_h\bmod p\) since \(z^h-1\) is separable and its cyclotomic factors correspond exactly to divisor orders (induct over \(h\)); conversely for any root \(E\) of \(\Psi_h\bmod p\), solve \(z^2-(E-2)z+1=0\) and use the displayed identity. Its nonzero root \(z\) is primitive of order \(h\).

For every admissible \(n\mid j,m\mid d\) as above, form the integer
\[
 N_{n,m}=\prod_{e:\Psi_n(e)=0}\ \prod_{c:\Psi_m(c)=0} P_\sigma(e,c)
       =\operatorname{Res}_E\left(\Psi_n(E),
                \operatorname{Res}_C(\Psi_m(C),P_\sigma(E,C))\right)
                  \in\mathbb Z .                              \tag{3}
\]
The products use ordinary characteristic-zero roots and can be calculated by exact integer Sylvester determinants. The root-product identity holds because the two cyclotomic trace polynomials are monic.

Each such integer is **nonzero**. To verify this without claiming primitive traces in arbitrary characteristics are linearly independent, work in characteristic zero in (3). Coprime \(n,m\) yield linearly disjoint cyclotomic fields because the compositum has degree \(\varphi(nm)=\varphi(n)\varphi(m)\). Since \(n\ne2,3\) and \(m\ne3\), \(e\ne0,1\) and \(c\ne1\). The polynomial \(P_\sigma(e,C)\) has nonzero leading coefficient \(1-e\) and degree two. If it vanished at \(c\), field independence would force \([\mathbb Q(c):\mathbb Q]=\varphi(m)/2\le2\). The only remaining possible odd \(m>3\) is \(5\). But then \(c^2-3c+1=0\) is irreducible over \(\mathbb Q(e)\); reduction of \(P_+\) modulo it gives \((e^2-3e+1)c+e\), not zero because \(e\ne0\); reduction of \(P_-\) gives \(c+e^2-2e\), not zero because its \(c\)-coefficient is one. This is the algebraic independence step of the characteristic-zero exclusion and establishes nonvanishing of (3) before considering the recurrence ratio.

Thus the finite integer
\[
                             M=jd\prod_{n,m}|N_{n,m}|>0          \tag{4}
\]
is an exact shortlist certificate; the empty product is one. Indeed, if there is a nontrivial representation in characteristic \(p\nmid jd\), its \(e,c\) are roots of the two appropriate reductions of \(\Psi_n,\Psi_m\), and \(P_\sigma(e,c)=0\) by (T), so \(p\mid N_{n,m}\) by the monic resultant identity reduced modulo \(p\). If \(p\mid jd\), it is already in the shortlist, with both semisimple and allowed Jordan cases to check.

To decide which primes of (4) actually occur, factor this specific integer by exact trial division and for each prime enumerate the finite allowed \(n,m,e,c\) root lists and square roots in an algebraic closure of \(\mathbb F_p\). These lists can be obtained in a finite known extension: for every divisor order \(h\) prime to \(p\), all primitive \(h\)-th roots lie in \(\mathbb F_{p^s}\) for some \(s\) with \(p^s=1\bmod h\), found by finite modular iteration, while Jordan values lie in \(\mathbb F_p\). Enlarge the common extension by degree at most two to include all necessary square roots; if a tuple passes (T), a further quadratic extension contains \(u\) for the displayed matrices. All tests are finite exact polynomial computations. This returns the exact positive-characteristic list, and explicit projective matrix witnesses over indicated finite extensions. Primes dividing (4) which fail all tests are negative, not presumed to be witnesses. The theorem has no claim about runtime, full projective group generation, or physical occurrence. It is a direct concrete specialization of the [portable ideal-certificate search](poincare-r03-a-two-generator-perfect-presentation-with-no-complex-projective-image-has-an-exact-finite-characteristic-search.md) to this actual marked word, now avoiding matrix-variable elimination.
