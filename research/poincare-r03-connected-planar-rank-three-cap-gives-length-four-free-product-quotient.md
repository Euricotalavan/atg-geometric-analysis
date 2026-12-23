# The connected planar rank-three cap gives an actual length-four free-product quotient

Use the actual rank-first genus-three, rank-three, distance-three hypotheses of [the selector](poincare-r03-rank-first-carrier-selection-and-actual-annular-annex-distance.md), §§5 and 7. Here the actual \(P\) and its actual old \(Q\) are **both connected four-holed spheres**. The original closed \(M\) is simply connected, the true inside \(Y\) is a solid torus, and the remaining \(Z\) consists of one actual genus-two cut handlebody per side, glued along that single \(Q\). Let \(m\) be the original meridian of \(Y\) and \(c\) the common genuine cuff slope on \(F=\partial Y=\partial Z\).

The capping operation below defines two actual closed manifolds \(N_A,N_B\) of Heegaard genus at most two. If both their groups are nontrivial, at least one has torsion. This constrains an auxiliary filling of the single remaining planar profile, not recognition of the original closed \(M\).

## 1. The exact filling slope, separating sphere, and four actual crossings

The two actual A and B lid partitions are distinct \(2+2\) partitions. By the integral calculation of §7 of the selector, \(c\) is a longitude of the actual inside \(Y\), so \(\Delta(m,c)=1\). There is **no** claim that \(c\) is the null homologous longitude of the exterior \(Z\); the \(c\)-fill may have \(b_1=0\).

Fill this same \(Z\) by an auxiliary solid torus whose actual meridian is \(c\), and call the result \(N\). Use the [full-sector capping construction](poincare-r03-longitudinal-filling-nonseparating-sphere-and-planar-carrier-cap.md), §2. For this local construction the condition that \(c\) vanish in exterior homology is not needed. In true auxiliary meridian product coordinates, straighten the four disjoint actual cuff circles into four distinct meridian levels, carrying their product collars by the same boundary isotopy. Take their four actual meridian disks and the four full \(D^2\times I\) sectors between consecutive disks. Each full lateral annulus is attached to its own original lid. The four disks cap the one real \(Q\) to a single actual sphere \(S\). On each side are the old cut handlebody and its own two sector 2-handles, with the true sphere as their whole boundary. The two sides are connected, so \(S\) separates. Cap both sides by actual balls to get \(N_A,N_B\); then \(N=N_A\#N_B\) along this very sphere. Reversing the ball and its two dual 1-handles in either auxiliary side exhibits a genus-two splitting of the corresponding capped manifold.

The core \(K_0\) of the auxiliary attached solid torus in that product coordinate meets each of the four meridian disks once and is disjoint from the old \(Q\) outside the cap disks. Thus it crosses \(S\) exactly four times, alternating sides. Its free-product conjugacy class in \(\pi_1N=\pi_1N_A*\pi_1N_B\) is represented by at most four syllables: close its four successive side arcs by paths in the simply connected sphere, based at the same point. The two true sphere caps do not alter side fundamental groups. Free and cyclic reduction can only shorten this word. The original marked slope \(m\) maps to the conjugacy class of \(K_0^{\pm1}\) in \(\pi_1N\): a primitive curve intersecting the actual auxiliary meridian \(c\) once maps in the solid torus to its generator, irrespective of its meridian twist. No identification of original and auxiliary meridians is being made.

## 2. The short one-relator obstruction and its limits

Put \(G_A=\pi_1N_A\) and \(G_B=\pi_1N_B\), with \(w\) the class just represented by a cyclically reduced word. By the actual filling quotients,
\[
 \frac{G_A*G_B}{\langle\!\langle w\rangle\!\rangle}
   \ \cong\ \frac{\pi_1Z}{\langle\!\langle c,m\rangle\!\rangle}
   \ =\ 1 .
\]
The last equality is a quotient of \(\pi_1M=\pi_1Z/\langle\!\langle m\rangle\!\rangle=1\), not a claim that \(N\) is simply connected.

Suppose both actual capped groups are nontrivial and torsion-free. If \(w\) is empty or lies in one free factor after cyclic reduction, the other nontrivial factor survives (retract to it). Otherwise \(w\) is cyclically reduced of length two or four, and [Brodskiĭ–Howie, *One-relator products of torsion-free groups*, Corollary 3, printed p. 100](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/6C604DDEEF1CF17A7CAB3A3866BBD273/S0017089500009617a.pdf/onerelator_products_of_torsionfree_groups.pdf#page=2) injects both groups into this one-relator product. Its hypotheses are exactly torsion-free factors and a nonempty alternating cyclically reduced word of at most three factor pairs; no local indicability or irreducibility of the capped manifolds has been assumed. This again contradicts the trivial quotient.

Accordingly at least one actual capped group is trivial or has torsion. The torsion possibility and the trivial capped group possibility are left open; a trivial capped group is not a claim about the original core or the original \(M\). This result neither proves a general annular recut nor invokes recognition from a finite fundamental group.
