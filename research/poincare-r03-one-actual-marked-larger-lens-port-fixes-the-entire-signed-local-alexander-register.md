# One actual marked larger lens port fixes the entire signed local Alexander register

Supply a genuine rank-minimal preferred integer knot surgery of signed coefficient \(\epsilon pq\), \(\epsilon=\pm1\), over an oriented framed-rank-one integral homology sphere, with actual recipient \(L_p\#N_q\). Here \(p>q>1\), \((p,q)=1\), \(L_p\) is a genuine lens of order \(p\), and \(N_q\) is an actual rank-minimal rational homology sphere of homology order \(q\). It may include further actual order-one summands. In the genuine oriented unknot reference \(S^3_{p/r}(U)\) for \(L_p\), let the actual projected surgery dual have class \(\pm k\) in the named meridian. Then that single real lens marking, together with \(p,q\), determines the exact coefficient vector of the genuine normalized local polynomial \(P(x)\) in the [actual centered local factor theorem](poincare-r03-an-actual-two-summand-rank-one-surgery-has-a-normalized-local-alexander-factor-and-one-possible-endpoint.md). There is no separate unknown sign or phase and no marking or lens topology required for the smaller factor \(N_q\).

The explicit construction below is purely arithmetic in \(\mathbb Z[x]/(x^p-1)\). If the resulting vector is not supported in the allowed centered radius or does not have alternating nonzero coefficients \(\pm1\), the genuine supplied marking cannot occur under these rank-minimal hypotheses. If it passes, it determines the entire actual Alexander polynomial when \(pq\) is even, and the two candidates with the one possible endpoint difference when \(pq\) is odd. Passing does **not** assert a genuine knot or surgery realization.

## 1. Build an integral unit with the true pure-character magnitude

Use \(x=t^q\) on the actual pure \(p\)-characters. Choose positive unit representatives
\[
         1\le a,b,c<p,\qquad
         a\equiv k,\quad b\equiv(qk)^{-1},\quad c\equiv b^{-1}\pmod p,
\]
and put \(h=(bc-1)/p\), \(D=a(b-1)+b(c-1)\). Write \(N_p(x)=1+x+\cdots+x^{p-1}\). Choose \(s\) with \(2s\equiv D\bmod p\) if \(p\) is odd; if \(p\) is even take the actual integer \(s=D/2\), since \(a,b,c\) are then all odd. Form the cyclic coefficient vector
\[
        G(x)=x^{-s}\left(\sum_{i=0}^{b-1}x^{ai}\right)
                       \left(\sum_{j=0}^{c-1}x^{bj}\right)-hN_p(x).
\tag{1}
\]
All arithmetic is over the indicated cyclic ring. The integral vector has augmentation \(bc-hp=1\), and it is reciprocal because the product before centering is ordinarily reciprocal with center \(D/2\), while \(2s\equiv D\bmod p\) and \(N_p\) is cyclically reciprocal. Explicitly the coefficient of \(x^\ell\) is the number of pairs \(0\le i<b,\ 0\le j<c\) satisfying \(ai+bj\equiv \ell+s\bmod p\), minus \(h\).

For a nontrivial \(p\)-th root \(\xi\), all denominators in the geometric sums are nonzero, and \(bc\equiv1\bmod p\). Therefore
\[
       |G(\xi)|=\left|\frac{(1-\xi^{ab})(1-\xi)}
                                {(1-\xi^a)(1-\xi^b)}\right|.
\tag{2}
\]
This is precisely the actual pure torsion magnitude of \(P(\xi)\): if \(t=\zeta\), \(x=\zeta^q\), then the true numerator exponents \((1,q)\) become \((q^{-1},1)=(ab,1)\bmod p\). The true denominator exponents \((k^{-1},(kr)^{-1})\) become \(((qk)^{-1},(qkr)^{-1})=(b,\epsilon a)\bmod p\) using the actual signed linking equation \(qk^2r=\epsilon\bmod p\). The sign \(\epsilon\) in an exponent does not affect its absolute factor. This uses the [actual rank-minimal complementary factor torsion formula](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md) on the true named dual; it does not replace \(N_q\) by a lens. In particular \(|G(\xi)|=|P(\xi)|\) at all cyclic characters, including \(1\). All four nontrivial-root exponents in (2) are units modulo \(p\), so the product of those magnitudes over nonidentity roots is one, since \(\prod_{\xi\ne1}|1-\xi|=p\). Multiplication by \(G\) on the free integral cyclic ring has determinant of absolute value one: diagonalize over \(\mathbb C\) by the complete cyclic Fourier transform, using \(G(1)=1\). Thus its unique inverse is also an integral cyclic element.

## 2. The true signed residue is recovered without a phase choice

The integral cyclic element \(P/G\) has modulus one at every cyclic character and augmentation one. Parseval implies the sum of squares of its cyclic integer coefficients is one, hence it is exactly the monomial \(x^j\) for some \(j\bmod p\). Both \(P\) and \(G\) are reciprocal, and \(G\) is a unit, so \(2j=0\bmod p\). For odd \(p\) this forces \(j=0\).

For even \(p\), the actual symmetric Laurent polynomial \(P\) has even coefficient in the cyclic residue \(p/2\): all ordinary exponents in that residue pair with distinct opposites. For \(G\), the first term of (1), centered at the actual integer \(D/2\), has even coefficient at \(p/2\) by the same pairing. Subtracting \(hN_p\) makes this coefficient congruent to \(h\bmod2\). If \(h\) is even no half-turn is needed; if \(h\) is odd it is required. Indeed in either case the coefficients of the two reflection-fixed cyclic residues \(0,p/2\) have opposite parities by the augmentation-one condition; a half-turn swaps them. Hence the exact signed cyclic vector of the actual local \(P\) is
\[
     P\equiv
       \begin{cases}
          G & \text{if \(p\) is odd, or \(p\) even and \(h\) even},\\
          x^{p/2}G & \text{if \(p\) is even and \(h\) odd}
       \end{cases}
                   \pmod{x^p-1}.
\tag{3}
\]
The sign ambiguity in the actual named unit \(k\) causes no extra phase: either sign yields a reciprocal unit of the same all-character magnitude, and the same uniqueness calculation with the same parity convention forces (3) to agree.

The genuine allowed radius \(d_{\max}=\lfloor\lceil p/q\rceil/2\rfloor\) satisfies \(2d_{\max}<p\): \(2d_{\max}\le\lceil p/q\rceil\le\lceil p/2\rceil<p\) for \(p>q>1\). Each allowable exponent in \([-d_{\max},d_{\max}]\) therefore has a distinct cyclic residue. Formula (3) reads the whole signed polynomial \(P\), or proves the obstruction if its actual vector has any other supported residue or fails alternating unit coefficients. Finally the genuine local-factor theorem reconstructs \(D_K=T_{p,q,\rm sym}P(t^q)\) in even order, with the sole possible extra \(\eta T_{p,q,\rm sym}t^{-(p+q)/2}(t^p-1)(t^q-1)\), \(\eta\in\{0,1\}\), in odd order. This needs only one genuine lens port. The arithmetic test does not decide that any passing data arise from actual topology.