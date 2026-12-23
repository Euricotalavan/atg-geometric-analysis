# Equality in the actual regular-cover bridge genus bound preserves both marked bridge numbers

In [the actual high-distance regular-dihedral bridge setting](poincare-r03-actual-regular-dihedral-doubles-give-sharp-bridge-and-exterior-genus-bounds-on-the-original-marked-manifold.md), use the same original \((g,k)\) unramified knot \(U\subset M\), and the true double branched cover \(\pi:Y\to M\) with its involution \(\tau\). The exhibited true regular level \(P\) has genus \(G=2g+k-1\), and assume its Hempel distance is \(>2G\), as occurs along the same sufficiently high positive Torelli powers.

For every actual \((g',b')\) bridge presentation of this very knot in the original \(M\), with \(b'>0\),
\[
             2g'+b'\ge2g+k,\qquad
             2g'+b'=2g+k\ \Longrightarrow\ (g',b')=(g,k).
\]
The exterior's actual Heegaard genus satisfies the stronger bound
\[
                 g_H(M-\operatorname{int}\nu U)
                          \ \ge\ \left\lceil\frac{2g+k+1}{2}\right\rceil .
\]
In the true degree-three family over a standard genus-\(g\ge1\) mark of \(S^3\), \(k=g+2\), so the \(U\)'s have ordinary bridge number at least \(3g+3\) and tunnel number at least \(\lceil(3g+1)/2\rceil\), with the determinant-one hyperbolic controls unchanged. This does not assert equivariant isotopy or uniqueness of the bridge position downstairs.

## 1. The action of the actual involution on a minimal upstairs level is determined

Any Heegaard surface \(Q\) in this same closed \(Y\) of genus \(G\) is ambient isotopic to \(P\), by [Scharlemann–Tomova, Corollary 4.5, PDF p. 20](https://arxiv.org/pdf/math/0501140#page=20). If \(\tau(Q)=Q\), choose the ambient isotopy endpoint \(j:Y\to Y\) with \(j(P)=Q\). Both \(\tau\) and \(j^{-1}\tau j\) then preserve \(P\), and they represent the same element of \(\operatorname{Mod}(Y)\) because \(j\) is isotopic to the identity. The precise forgetful homomorphism \(\operatorname{Mod}(Y,P)\to\operatorname{Mod}(Y)\) is injective by [Johnson, *Mapping class groups of medium distance Heegaard splittings*, Theorem 1, PDF pp. 1 and 8](https://arxiv.org/pdf/0910.5190#page=1), since \(d(P)>3\). His injectivity statement is for homeomorphisms of the actual pair, with isotopies through that pair. Therefore \(\tau|_P\) and \((j^{-1}\tau j)|_P\) induce the same action on \(H_1(P;\mathbb Q)\). Via the actual map \(j|_P\), the actions on \(P,Q\) are conjugate over \(\mathbb Q\). This reasoning does not require an equivariant isotopy and does not infer one.

When the two invariant levels are paired double-cover levels over actual bridge surfaces, their involutions preserve the orientation on each level (they preserve its two banks), and the quotient surfaces are exactly the original levels. For any one of these surfaces \(R\), the rational invariant homology \(H_1(R;\mathbb Q)^\tau\) is \(H_1(R/\tau;\mathbb Q)\). Use an invariant actual triangulation obtained by lifting triangulations with the genuine branch points as vertices; the invariant chain model maps isomorphically to the quotient chain complex over \(\mathbb Q\) after the orbit-size factors, and invariants commute with homology by averaging. This also applies to a free two-sheeted level. In particular the invariant dimension on \(P\) is \(2g\). Thus every invariant genus-\(G\) level of the two types used below has quotient of genus \(g\).

## 2. The two alternatives and the exact gap

For an actual \((g',b')\) bridge presentation with \(b'>0\), the actual branched double of each trivial tangle is a handlebody, and the lifted genuine level \(Q\) has genus \(2g'+b'-1\) as established in the preceding geometric result. It is preserved by this very \(\tau\), with quotient the given genus-\(g'\) bridge surface. Minimum genus gives the weak inequality; equality makes \(Q\) of genus \(G\), so §1 gives \(g'=g\), and the genus identity forces \(b'=k\).

For any genus-\(j\) Heegaard splitting of the original exterior, the actual exterior double lifts it to a connected level \(Q\) of genus \(2j-1\). Restoring the actual branched solid-torus cap leaves that physical level disjoint from the restored branch core and gives a Heegaard splitting of \(Y\). The level \(Q\) is \(\tau\)-invariant and the action is free there, with actual quotient genus \(j\). If \(2j-1=G\), §1 would force \(j=g\). Then \(2g-1=G=2g+k-1\), contrary to \(k>0\). Thus \(2j-1>G\), and integrality gives the claimed stronger exterior bound. In a standard original sphere with \(g\ge1\), the equality exception excludes \(g'=0\), so \(b'\ge 2g+k+1=3g+3\). The standard sphere tunnel-number convention \(t(U)=g_H(E)-1\) gives the stated tunnel lower bound.
