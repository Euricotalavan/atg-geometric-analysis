# An actual standard reverse cokernel of projective dimension one hidden from bounded tests

In the literal standard jointly onto marking, for every prescribed bound on matrix dimension and every prescribed finite augmentation order there is an **actual reverse** with nonzero compact cokernel of projective dimension exactly one, whose kernel map looks like the identity in all those bounded-dimension representations and at that augmentation order. In addition the kernel map is invertible in every Hilbert-unitary representation, with no dimension bound. A finite positive-characteristic representation does detect it. This is a standard control, not a claim that a particular strongly irreducible splitting admits such a reverse or that all finite tests fail.

Choose \(i\ne j\) and the genuine standard source \(C=C_{ij}\), \(Y=S'_i\) of [the reverse comparison](R363-reverse-abelian-kernel-comparison-and-exact-pairing-defect.md). Thus \(Y\) is self-isotropic and \(v=\mathcal F_0(C,Y)=(1-a_i)(1-b_j)\). In the literal standard module
\[
                         L_0=R^{g^2}/R\sum_k e_{kk}
\]
the actual \(C\) is the off-diagonal square basis class, so it is a member of an \(R\)-basis (omit any one diagonal separator). This presentation is the direct cellular comparison of the standard source rose with the product rose \(1\)-skeleton: the actual surface \(2\)-cell maps to the sum of its diagonal product cells and the common \(1\)-cycles have the product cells as their unique caps.

For any nonzero \(q\in R\), set the actual target coefficient \(X=v^*q^*q C\). Start with the literal identity reverse into the standard abelian-kernel extension and make the true one-source correction with \(Y,X\). Its compact kernel map is
\[
                    S(W)=W+\mathcal F_0(W,Y)\,v^*q^*q C .
\]
This changes only the output \(C\)-coordinate in the above true module basis. The \(C\)-column is \(b C\) where
\[
                            b=1+vv^*q^*q .
\]
The images of all other basis columns are their basis vector plus a left scalar multiple of \(C\). Eliminate those columns in the true cokernel presentation to get exactly \(R/Rb\) as a left module, with \(Rb=\{r b:r\in R\}\).

This is a nonzero cokernel. The group ring of the biordered \(P\) is a domain, and signed deck monomials are its only units by the unique greatest and least support terms in a product. The two pure projections of \(b\) are \(1\), so such a unit would be \(1\) itself, contrary to \(vv^*q^*q\ne0\). Direct finiteness also excludes a one-sided inverse; hence \(Rb\ne R\). Right multiplication by \(b\) gives a length-one free resolution. The cokernel is \(J_{\rm m}\)-divisible because \(b-1\in J_{\rm m}\); it cannot be a nonzero projective module, as every projective summand of a free module is separated in the \(J_{\rm m}\)-filtration and no nonzero divisible submodule of that kind exists. Thus its projective dimension is exactly one. In fact \(b-1\in J_{\rm m}^2\subset\mathfrak b\), so the sharper trace-zero divisibility also holds.

Fix a dimension bound \(d\ge1\). In two genuine distinct A basis letters \(a,a'\) take the positive word code \(w_\ell=a^\ell a'\), \(1\le\ell\le2d\), and the alternating standard polynomial \(q_0=s_{2d}(w_1,\ldots,w_{2d})\). Different permutations give different positive reduced words (each \(a'\) delimits a run), so \(q_0\ne0\). The [integral Amitsur–Levitzki identity](https://doi.org/10.1090/S0002-9939-1950-0036751-9) makes \(q_0\) zero under every matrix representation of dimension at most \(d\) over any commutative field; smaller dimensions can also be embedded as a corner for this polynomial with no constant term. Use \(q=q_0^N\) to preserve this vanishing and obtain arbitrarily high specified augmentation order. In all of those tests the actual displayed operator \(S\) becomes the identity. This includes all scalar character tests, and it can include any preselected finite suite of finite-group regular representations by increasing \(d\).

Independently of that dimension argument, let \(V,Q\) denote the operators of \(v,q\) in any unitary representation. The operator of \(b\) is \(1+VV^*Q^*Q\), which is invertible by the elementary \(1+AB\) and \(1+BA\) inverse identity: take \(A=VV^*Q^*,B=Q\), so \(1+BA=1+(QV)(QV)^*\) is boundedly invertible and at least the identity. Thus the evaluated triangular kernel map is an isomorphism, and the actual nonzero cokernel has no nonzero map to such a unitary module.

Finally there exists a finite group quotient in which the finite nonzero polynomial \(qv\) does not vanish; residual finiteness separates its finitely many support labels. In the integral regular matrices of that quotient,
\[
               \det b=\det(1+(QV)(QV)^*)>1 ,
\]
where star is transpose and the strict inequality holds because \(QV\ne0\). Some prime dividing this positive integer determinant gives a finite positive-characteristic representation where \(b\) is singular and the cokernel is detected. All stages came from the actual standard source single compact cocycle; undoing it returns the actual identity. In particular absence of a defect on unitary or bounded-dimension test rosters is not a certificate of a true one-map image, even for a real discrete reverse with projective-dimension-one compact cokernel.


## 2. All actual reverse coker layers are torsion-free and never finite-dimensional

The discrete injectivity argument in the [external-image comparison](R423-standard-isotropic-pools-and-external-kernel-image-variants.md), §3, also works over **each** coefficient field \(k\). Indeed the projective splittings and the exact inverse comparison modulo \(J_{\rm m}\) survive base change, and the natural projective ideal-layer identification is algebraic over \(k[P]\). The Magnus longest-run proof of separation is valid over \(k\): for distinct nonzero integer exponents \(n\), the Laurent polynomials \(z^n-1\) remain linearly independent in every characteristic, and substitution \(z=1+T\) preserves that independence. Thus every actual comparative kernel map is still injective over \(k[P]\). This concerns the whole coefficient group ring after base change, not arbitrary further finite representations of that ring.

For the integral actual cokernel \(Q\), tensor \(0\to L_0\to L\to Q\to0\) over \(\mathbb Z\) with \(\mathbb F_p\). The left modules are \(\mathbb Z\)-free, and injectivity of the reduced kernel map forces \(\operatorname{Tor}^{\mathbb Z}_1(\mathbb F_p,Q)=0\). Hence \(Q\) is torsion-free over \(\mathbb Z\). Every nonzero \(Q_k=Q\otimes_\mathbb Z k\) has projective dimension \(\le1\) over \(k[P]\). But a nonzero finite-dimensional \(k[P]\)-module \(M\) has \(H_2(P;M)\ne0\): the three free product-tree chain terms have dimensions \(\dim M,2g\dim M,g^2\dim M\), so
\[
       \dim H_2-\dim H_1+\dim H_0=(g-1)^2\dim M,\qquad
       \dim H_0\le \dim M .
\]
For \(g\ge3\) this forces \(H_2\ne0\). For \(g=2\) a strict last inequality suffices; equality means the action on \(M\) is trivial, in which case the differentials vanish and \(\dim H_2=4\dim M>0\). This rules out finite dimension for nonzero \(Q_k\), since its projective dimension is at most one. In particular a nonzero integral actual \(Q\) has infinite rational rank. Finite **quotients** of \(Q\) need not have projective dimension at most one and are not ruled out.

The same applies to every genuine strict image-inclusion layer between actual reverses. If \(\operatorname{im}S\subset\operatorname{im}S'\), injectivity of \(S'\) gives a unique actual \(R\)-linear \(U:L_0\to L_0\) with \(S'U=S\). The pure kernel comparison is the same for every reverse, so \(U\equiv1\bmod J_{\rm m}\). The identical layer proof makes \(U\) injective over \(R\) and all field group rings. The quotient \(\operatorname{im}S'/\operatorname{im}S\) is its cokernel; a nonzero such layer therefore cannot have finite additive index, finite abelian length, or finite rational rank.

## 3. Arbitrarily long genuine strict image chains in the fixed standard genus

Use again the literal standard \(C,Y,v\) from §1, but put \(b_0=1+v\). It is not a unit: its two pure projections are one and its literal support is not the identity monomial. For \(N\ge0\), define
\[
           t_N=1+b_0+\cdots+b_0^{N-1}\quad(t_0=0).
\]
The actual single isotope phase with target \(t_N C\), applied to the standard identity reverse, gives the true kernel map
\[
            S_N(W)=W+\mathcal F_0(W,Y)t_N C .
\]
Its \(C\)-column is \(b_0^N C\), all other columns are their basis class plus a multiple of \(C\). For \(N\ge M\),
\[
             t_N-t_M=b_0^M t_{N-M}=t_{N-M}b_0^M ,
\]
so every difference of actual columns lies in \(R b_0^M C\subset\operatorname{im}S_M\). Therefore \(\operatorname{im}S_N\subset\operatorname{im}S_M\). If \(N>M\), it is a strict inclusion: by the other basis coordinates,
\(\operatorname{im}S_N\cap RC=R b_0^N C\), and membership there of \(b_0^M C\) would give a one-sided inverse of \(b_0^{N-M}\) after cancellation in the domain, which is impossible.

Thus there are arbitrarily long finite strict ascending chains in the **same standard genus**, and the displayed images also form one infinite descending chain as \(N\) increases. Each adjacent ascent from \(S_N\) to \(S_{N-1}\) is an actual one-source correction with \(-Y\) and target \(X=b_0^{N-1}C\): the old relation is \(S_N(C)=b_0X\), the literal unit sum is \(b_0+\mathcal F_0(C,-Y)=1\), and \(t_N-t_{N-1}=b_0^{N-1}\). None of this supplies a lower bound on the shortest repair; from any \(S_N\) one can undo its whole original phase directly. These are controls on candidate descent metrics, not failure of actual finite repair in the solved standard case and not an assertion of an infinite strictly ascending chain from a fixed reverse.