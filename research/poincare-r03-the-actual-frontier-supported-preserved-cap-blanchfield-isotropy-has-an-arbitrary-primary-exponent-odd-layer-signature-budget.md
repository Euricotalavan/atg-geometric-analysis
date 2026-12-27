# The actual frontier-supported preserved-cap Blanchfield isotropy has an arbitrary-primary-exponent odd-layer signature budget

**R653 — a necessary bound on the genuine marked local cap submodule in a fixed original knot; no semisimplicity assumption and no source recognition.** Retain precisely the actual fixed lower knot with the actual disjoint isolated-preserved-cap banks, marked simultaneous injected rational Alexander-module sum \(U=\bigoplus_i U_i\subset A\), local module orders \(f_i\), and genuine Blanchfield isotropy \(\mathcal B(U,U)=0\) of [the actual frontier-supported reciprocal-square-factor theorem](poincare-r03-actual-frontier-supported-preserved-cap-alexander-torsion-is-blanchfield-isotropic-and-its-reciprocal-square-factor-divides-the-original-knot-polynomial.md) @20:53:26.503084Z. All modules in the following statement are from that given genuine original knot and these actual marked banks; the argument does not assert that an arbitrary formal cap module embeds geometrically.

Write \(R=\mathbb Q[t,t^{-1}]\), with involution \(\bar t=t^{-1}\), and \(A=H_1(\widetilde X_K;\mathbb Q)\) with its genuine nonsingular Hermitian rational Blanchfield pairing, linear in the first and conjugate-linear in the second variable. Fix a reciprocal irreducible nonunit prime \(\pi\) of the actual global Alexander module. At any unit-circle complex root \(\omega\) of \(\pi\) the following result applies, with no restriction on the exponents of its elementary divisors.

Choose a symmetric Laurent representative \(\pi=\bar\pi\), and form an orthogonal primary cyclic decomposition at the local ring \(O=R_{(\pi)}\) as proved below:
\[
 A_\pi=\bigoplus_{j=1}^h O x_j,\quad
 O x_j\cong O/\pi^{n_j}O,\quad
 \mathcal B(x_j,x_j)=u_j/\pi^{n_j},
\tag{1}
\]
where \(u_j\in O^\times\) is a local unit, and the pairing value is interpreted in \(\mathbb Q(t)/O\). For every odd \(n_j\), evaluate the nonzero residue class \(u_j^{\mathrm{res}}=u_j+\pi O\) at \(\omega\). This is a real nonzero number. Write \(p_{\mathrm{odd}}(\omega)\), \(q_{\mathrm{odd}}(\omega)\) for the numbers of these positive and negative residues, respectively, only among the odd-exponent cyclic pieces, with no entries from even exponents. Then
\[
\boxed{\quad
\sum_i \nu_\pi(f_i)
 \ \le\ \sum_{j=1}^h\left\lfloor\frac{n_j}{2}\right\rfloor+
 \min(p_{\mathrm{odd}}(\omega),q_{\mathrm{odd}}(\omega))
 =\frac{\nu_\pi(\Delta_K)-
       |p_{\mathrm{odd}}(\omega)-q_{\mathrm{odd}}(\omega)|}{2}.
\quad}
\tag{2}
\]
This is valid for each unit-circle root and for any genuine orthogonal decomposition (1) of the actual pairing. It is stronger than the order-only estimate \(2\sum_i\nu_\pi(f_i)\le\nu_\pi(\Delta_K)\) whenever there is nonzero odd-layer signature. No independence theorem for the signature of different chosen decompositions is required or asserted; the proof verifies the bound for every legitimate such decomposition. In particular, when every exponent is one, (2) recovers the semisimple residue-signature estimate of the preceding result.

## 1. Exact local symmetric prime and actual cyclic splitting

The Alexander polynomial of a classical knot has \(\Delta_K(1)=\pm1\) after its integral normalization. Hence \(\Delta_K(-1)\) is odd, by congruence of the evaluations modulo two, and is nonzero. Thus neither \(t-1\) nor \(t+1\) occurs in the actual rational Alexander order. For any reciprocal irreducible prime occurring in it, choose the monic polynomial representative \(p(t)\in\mathbb Q[t]\) with nonzero constant term and degree \(d>0\). Reciprocity says \(t^d p(t^{-1})=c p(t)\) with \(c\in\mathbb Q^\times\); comparison of leading and constant coefficients gives \(c=p(0)\) and \(c^2=1\). If \(c=-1\), then \(p(1)=0\); if \(c=1\) and \(d\) is odd, then \(p(-1)=0\). Both are impossible for the present irreducible occurring prime. Therefore \(c=1,d\) is even, and \(t^{-d/2}p(t)\) is a symmetric Laurent representative for \(\pi\). Use this representative throughout the proof.

The local ring \(O=R_{(\pi)}\) is a discrete valuation ring, its uniformizer \(\pi\) is involution-fixed, its residue field \(k=O/\pi O\cong R/\pi R\) has characteristic zero, and its fraction field is \(\mathbb Q(t)\). Its involution is well-defined since the prime is involution-invariant. The actual primary summand \(A_\pi\) is orthogonal to the other primary summands: for any \(a,b\) killed respectively by powers of \(\pi,\psi\) with \(\psi\) nonassociate to \(\pi\), the value \(\mathcal B(a,b)\) is killed by relatively prime powers of \(\pi,\bar\psi\) and hence is zero. Thus the restriction has zero radical by actual global nonsingularity. Its values lie in the \(\pi\)-primary part of \(\mathbb Q(t)/R\), identified injectively with \(\mathbb Q(t)/O\). Indeed such a value killed by \(\pi^m\) has representative \(h/\pi^m\) with \(h\in R\). It vanishes upon localization exactly when its numerator is divisible by \(\pi^m\) in \(R\), equivalently in \(O\). Every local class of this shape has an original such representative by inverting denominators prime to \(\pi\) modulo \(\pi^m\). All \(R\)-module maps on the primary summand are equivalently \(O\)-linear maps, since every element prime to \(\pi\) is invertible on it by Bezout. The localized pairing is consequently Hermitian, sesquilinear over \(O\), and has zero radical.

Here is a direct proof of (1), avoiding any presupposed classification of Hermitian torsion linking forms. Suppose the nonzero current primary module \(V\) has highest exponent \(n\), meaning \(\pi^nV=0\) and \(\pi^{n-1}V\ne0\), and its restricted form has zero radical. Its pairing values are in \(E_\pi[\pi^n]\), where \(E_\pi=\mathbb Q(t)/O\). Consider the numerator residue form
\[
b_n(a,b)=\pi^n g+\pi O\in k,\qquad
 \mathcal B(a,b)=g+O,\quad \pi^ng\in O .
\tag{3}
\]
This is well-defined since changing \(g\) by an element of \(O\) adds a multiple of \(\pi^n\) and \(n\ge1\). Because \(\pi\) is symmetric, it is Hermitian with respect to the induced involution on \(k\). It is not identically zero: otherwise every pairing value of \(V\) would be killed by \(\pi^{n-1}\), and every element \(\pi^{n-1}a\) would lie in the zero radical, contrary to the choice of \(n\).

There is some \(x\in V\) with \(b_n(x,x)\ne0\). To see this without assuming that (3) is nondegenerate, choose \(a,b\) with \(z=b_n(a,b)\ne0\). If either self-value is nonzero take that element. Otherwise choose \(c\in O\) lifting \(z^{-1}\in k\); then
\[
  b_n(ca+b,ca+b)=c^{\mathrm{res}}z+
                    \overline{c^{\mathrm{res}}z}=2\ne0 ,
\]
where \(c^{\mathrm{res}}\) denotes the residue \(c+\pi O\), and the first equality uses linearity in the first variable. Thus there is a genuine element \(x\) whose self-pairing has exact order \(\pi^n\), represented by \(u/\pi^n\) with \(u\in O^\times\). The element \(x\) has order precisely \(\pi^n\), and \(Ox\cong O/\pi^n O\).

For any \(v\in V\), there is a unique coefficient \(r\in O/\pi^nO\) such that
\[
\mathcal B(v,x)=r\,\mathcal B(x,x),
\]
since the unit numerator of \(\mathcal B(x,x)\) makes it a generator of \(E_\pi[\pi^n]\). Consequently \(v-rx\) lies in the orthogonal complement of \(Ox\). No nonzero element of \(Ox\) lies in that complement, again by the exact order and unit numerator. Since the form is Hermitian, this gives an actual orthogonal direct splitting
\(V=Ox\oplus (Ox)^\perp\), and the restriction to the second summand still has zero radical: an element radical there is automatically perpendicular to the whole of \(V\). This strictly decreases the finite \(O\)-module length, so induction yields the full decomposition (1). Every \(u_j\) is fixed by involution modulo \(\pi^{n_j}\) by the Hermitian self-pairing identity with the symmetric \(\pi\); its nonzero residue is therefore fixed by involution and evaluates to a nonzero real number at a unit-circle root. For clarity, the residue field embedding is evaluation of rational functions with denominators prime to \(\pi\), which are nonzero at \(\omega\). It intertwines the involution with complex conjugation precisely because \(\omega^{-1}=\bar\omega\).

## 2. A genuine algebraic middle-isotropic filtration

Within the actual orthogonal decomposition just constructed set
\[
     L=\bigoplus_{j=1}^h\pi^{\lceil n_j/2\rceil}O x_j
        \quad\subset A_\pi.
\tag{4}
\]
This is an isotropic submodule for the actual pairing. In each cyclic factor the denominator of a self-pairing divides \(\pi^{n_j}\), and multiplication by the two indicated powers of the involution-fixed \(\pi\) multiplies a pairing value by a multiple of \(\pi^{n_j}\). All different factors are orthogonal.

In the \(j\)-th cyclic factor, testing pairing against \(\pi^{\lceil n_j/2\rceil}x_j\) shows that the exact orthogonal complement of that submodule is \(\pi^{\lfloor n_j/2\rfloor}Ox_j\): the numerator \(u_j\) is a unit, so the product is integral exactly at that valuation or higher. This remains true when \(L\) in that factor is zero, as happens for \(n_j=1\). Thus
\[
L^\perp=\bigoplus_{j=1}^h\pi^{\lfloor n_j/2\rfloor}O x_j,\qquad
\operatorname{length}_O L=\sum_j\lfloor n_j/2\rfloor.
\tag{5}
\]
The quotient \(M=L^\perp/L\) is killed by \(\pi\), and contains one copy of \(k\) for each odd \(n_j\) and none for even \(n_j\). Because \(L\) pairs trivially with \(L^\perp\), the pairing descends to a genuine linking pairing on \(M\). For \(n_j=2m+1\) its \(j\)-th generator is the class of \(\pi^m x_j\), and its exact self-pairing value is \(u_j/\pi\) modulo \(O\). Taking the numerator modulo \(\pi\) identifies this induced pairing with a nondegenerate Hermitian residue pairing on \(M\) over \(k\), diagonal with entries \(u_j+\pi O\) for the odd exponents. In particular, upon scalar extension to \(\mathbb C\) by \(\omega\), its exact positive and negative ranks are \(p_{\mathrm{odd}}(\omega),q_{\mathrm{odd}}(\omega)\). Nondegeneracy and this calculation use the actual constructed decomposition, not a formal choice of signs unrelated to \(\mathcal B\).

## 3. The length estimate for the actual cap submodule

Let \(T=U_\pi\subset A_\pi\) be the genuine primary summand of the marked injected actual local-cap module. Its isotropy is inherited from the actual global one. Project the submodule \(T\cap L^\perp+L\) to \(M\):
\[
                      T'=(T\cap L^\perp+L)/L\subset M.
\tag{6}
\]
It is isotropic for the residue pairing, since \(T\cap L^\perp\) was isotropic and cross-pairings with \(L\) vanish inside \(L^\perp\). By the exact sequence for the sum in (6),
\[
 \operatorname{length}_O(T\cap L^\perp)
   =\operatorname{length}_O(T\cap L)+\operatorname{length}_O T' .
\tag{7}
\]
Here \(T'\) is killed by \(\pi\), so its length is its dimension over \(k\). After the field embedding at \(\omega\), it is a totally isotropic complex subspace of the actual Hermitian form on \(M\). Projection of any totally isotropic subspace into either of the orthogonal definite sign spaces is injective, since a nonzero vector lying entirely in one definite space has nonzero self-pairing. Hence
\[
        \operatorname{length}_O T'\le
         \min(p_{\mathrm{odd}}(\omega),q_{\mathrm{odd}}(\omega)).
\tag{8}
\]

It remains to bound the part of \(T\) outside \(L^\perp\), rather than incorrectly replacing \(T\) by \(T\cap L^\perp\). Use the genuine pairing map
\[
     T\longrightarrow L^\#,\qquad x\longmapsto
                (\ell\longmapsto\mathcal B(x,\ell)),
\tag{9}
\]
where \(L^\#\) is the \(O\)-module of conjugate-linear maps from \(L\) to \(E_\pi\), with ordinary scalar multiplication on the values. Its kernel is \(T\cap L^\perp\). Because \(T\) is isotropic, the image annihilates \(T\cap L\) and therefore belongs to the dual of \(L/(T\cap L)\). A finite-length \(O\)-module and this conjugate dual have the same length: decompose a finite-length module over the DVR into cyclic modules \(O/\pi^s O\); a conjugate-linear functional on one cyclic generator can take exactly an arbitrary value in \(E_\pi[\pi^s]\cong O/\pi^sO\), since \(\pi\) is involution-fixed. Dualizing a finite direct sum accordingly gives the claimed equality of lengths. In particular, no nonsingularity of (9) is needed to bound its image. The image therefore has length at most
\(\operatorname{length}_O L-\operatorname{length}_O(T\cap L)\).
Using (7) gives
\[
\begin{split}
 \operatorname{length}_O T
 &=\operatorname{length}_O(T\cap L^\perp)
                       +\operatorname{length}_O(\operatorname{im}(9))\\
 &\le\operatorname{length}_O L+\operatorname{length}_O T' .
\end{split}
\]
The right side is bounded by (5) and (8). The left side is the valuation of the order of the actual marked local direct sum, precisely \(\sum_i\nu_\pi(f_i)\), by length over the DVR and multiplicativity of the order under the genuine direct sum. Also \(\sum_jn_j=\nu_\pi(\Delta_K)\) by (1). Since the number of odd exponents is \(p_{\mathrm{odd}}+q_{\mathrm{odd}}\), elementary rearrangement gives exactly (2).

## 4. Scope

The argument works even if the actual global primary module has elementary factors of arbitrarily high exponents. It supplies a necessary restriction on the polynomial orders of the actual injected isotropic local modules. It does not assert that the signatures or the cyclic decompositions are freely realizable by modifying a branch projection, or that equality in the arithmetic estimate implies geometric existence. For a reciprocal prime with no unit-circle root, the same middle-isotropic reduction and length argument are valid, but (8) would have to be replaced by a bound on the dimension of totally isotropic subspaces of its actual residue form over its residue field. Nothing in the proof identifies the original source from its abstract Alexander module. \(\square\)
