# An actual elementary abelian rank-two action on a simply connected three-manifold forces a prime-repeated summand

Supply an actual closed connected oriented simply connected three-manifold \(Q\) and an effective smooth orientation-preserving action of \(C_p\times C_p\) for some prime \(p\). Then a nonidentity element has a fixed point and has prime order \(p\). By the [actual prime-order nonfree action theorem](poincare-r03-a-prime-order-orientation-preserving-action-with-fixed-points-on-an-actual-simply-connected-three-manifold-doubles-or-repeats-its-quotient.md), if \(L\) denotes the genuine quotient by that element's subgroup, then \(L\) is simply connected and
\[
                     Q\cong \mathop{\#}_{i=1}^{p} L,\qquad
                     g_{\rm Heg}(Q)=p\,g_{\rm Heg}(L).
\]
Consequently \(Q\) is standard if irreducible or if \(g_{\rm Heg}(Q)<3p\). In particular every effective finite smooth orientation-preserving symmetry group of a putative least-Heegaard-genus nonstandard simply connected closed oriented three-manifold has only cyclic abelian subgroups. No such counterexample or action is assumed to exist.

## 1. The actual elementary abelian action cannot be free

Let \(A=C_p\times C_p\). The same Borel spectral-sequence calculation as in the [actual Klein four action theorem](poincare-r03-an-actual-effective-klein-four-orientation-preserving-action-on-an-su2-cyclic-homology-sphere-forces-a-nonfree-involution.md) works over \(\mathbb F_p\). If every nonidentity group element were fixed-point-free, the smooth actual quotient \(X=Q/A\) would be a closed three-manifold, and \(EA\times_A Q\to X\) would have contractible fibre. The fibration \(Q\to EA\times_A Q\to BA\) has cohomology spectral sequence
\[
                   E_2^{i,j}=H^i(BA;H^j(Q;\mathbb F_p)).
\]
By simple connectivity and integral duality, the only nonzero rows from the true \(Q\) are \(j=0,3\). Their coefficient actions are trivial by connectedness and the supplied orientation-preserving action. The standard free periodic resolution for the cyclic group \(C_p=\langle t\rangle\), with alternating \(t-1\) and \(1+t+\cdots+t^{p-1}\), computes \(H^r(BC_p;\mathbb F_p)\) to be one-dimensional for every \(r\ge0\): on the trivial module the induced maps are both zero, as \(p=0\) in the field. Consequently Künneth over the field gives \(\dim H^4(BA;\mathbb F_p)=5\), one contribution from each pair of nonnegative degrees summing to four. In contrast \(\dim H^0(BA;\mathbb F_p)=1\).

The sole possible differential into bidegree \((4,0)\) is \(d_4\) from \((0,3)\); no outgoing differential is possible. Hence a subquotient of dimension at least four survives at \((4,0)\), contradicting convergence to the cohomology of the actual quotient \(X\), which is zero in degree four. Thus some nonidentity element has a genuine fixed point. By effectiveness it is not the identity diffeomorphism, and since \(A\) has exponent \(p\) it is a genuine involution for \(p=2\) and prime-order action for every \(p\).

## 2. The genuine prime-order quotient and genus obstruction

The cited actual prime-order nonfree action theorem uses the actual branch link and the pre-Perelman generalized Smith theorem of Culler–Shalen. It gives the displayed actual simply connected quotient and its genuine repeated connected sum, not merely a group identity. If \(Q\) is irreducible the actual connected-sum sphere bounds a ball and all equal summands are standard. Otherwise Haken genus additivity still gives the displayed genus identity. If the submitted \(Q\) has genus less than \(3p\), then the actual \(L\) is of Heegaard genus at most two; being simply connected it is SU(2)-cyclic and an integral homology sphere, so the [actual genus-at-most-two recognition](poincare-r03-a-genuine-heegaard-genus-at-most-two-su2-cyclic-integral-homology-sphere-is-the-standard-sphere.md) gives \(L=S^3\), hence \(Q=S^3\).

Finally if \(Q\) is a nonstandard simply connected manifold of least Heegaard genus in that putative class, no such effective rank-two elementary abelian action occurs: its genuine \(L\) would be nonstandard of smaller genus. Every noncyclic finite abelian group contains \(C_p\times C_p\) for some prime \(p\), by the finite abelian-group decomposition into cyclic primary factors. Restriction of an actual effective finite orientation-preserving smooth action to such a subgroup is still effective, so every abelian subgroup in a supplied symmetry group of such a minimal \(Q\) must be cyclic. This is only a restriction on actual actions; it is not a general proof of sphere recognition.
