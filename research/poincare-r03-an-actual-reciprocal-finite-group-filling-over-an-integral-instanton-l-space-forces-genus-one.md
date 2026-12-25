# An actual reciprocal finite-group filling over an integral instanton L-space forces genus one

Let \(Y\) be an actual oriented integral homology sphere with \(\dim_{\mathbb C}I^\#(Y)=1\), and let \(K\subset Y\) be a genuine positive-genus knot with irreducible compact exterior. No hypothesis of nonfibering is made. If some nonzero actual preferred reciprocal filling \(Y_{1/n}(K)\), \(n\in\mathbb Z-\{0\}\), has finite fundamental group, then \(g(K)=1\).

More generally, in a fixed actual Li–Ye sign convention write \(g=g(K)\), \(a=2g-1\) and \(S=\sum_{-g<i<g}\dim H(A_i)\) for that signed middle register. If \(g\ge2\) and \(S-a\le2\), then all the actual middle projections vanish, and **in that sign** the exact rational rank for every primitive magnitude \(u/v>0\) is
\[
                       \dim I^\#(Y_{-u/v}(K))=vS+|u-va|.
\]
In particular if \(S-a=2\), the rank is \(|p|+2q\) for a slope in this sign exactly at magnitudes \(|p|/q\ge2g-1\). These are restrictions on the genuine signed cones of an arbitrary integral instanton L-space, not a classification of arbitrary fibred knots or their actual manifolds.

## 1. The actual extreme middle bypass vanishes in both opposite edge directions

The genuine common bent chain space in the rank-one integral ambient has odd dimension, so each of its middle homologies has positive odd dimension and \(S\ge a\). Its endpoint homologies are one-dimensional. The genuine central half-suture identification and genuine suture symmetry in [the portable top-bypass theorem, §1](poincare-r03-a-nonfibred-knot-of-genus-at-least-two-over-an-integral-instanton-l-space-has-at-least-four-rank-defect-per-denominator.md) imply that if \(S-a\) is zero or two, then every \(D_{N,i}\) with \(0<|i|\le g\) is one-dimensional for sufficiently large \(N\). The only possible extra two dimensions are at \(i=0\).

Assume \(g\ge2\), so \(D_{N,g}\), \(D_{N-1,g-1}\), \(D_{N-2,g}\) are all one-dimensional. The [actual top-rank identity proof, §1](poincare-r03-the-actual-top-knot-instanton-rank-controls-the-next-bent-grade-and-the-full-denominator-defect-over-rank-one.md), or its first two cases in the top-bypass theorem, then gives
\[
             \dim KHI(-Y,K,g)=1,\qquad B_{N,g-1}=0
\]
for all sufficiently large \(N\). Indeed the one-dimensional next bent group equals \(2k\pm1\), and \(k>0\), so its actual bottom partner has dimension zero. With the centred half-lattice definitions of \(T,B\) used there, the opposite stable top group also vanishes:
\[
                T_{N,1-g}
                   =(\boldsymbol\Gamma_N,1-g+(N-1)/2)=0 .
\]
For odd \(N\), this follows directly from actual torus-boundary grading symmetry [Li–Ye I, equation (3.6), physical p.21](https://arxiv.org/pdf/2107.11005#page=21), since these integer sutures meet the actual Seifert surface in \(N\) odd points per component. It follows for every sufficiently large \(N\) by stability of the corresponding \(T,B\) dimensions, even if the even-suture grading is represented by a stabilization. The actual \(KHI\) meridional bottom grade has the same nonzero one-dimensional size by the suture symmetry on the meridional boundary.

## 2. The exact signed filtered complexes now have their sole final class at opposite extremes

Let \(C=\boldsymbol\Gamma_\mu=KHI(-Y,K)\) with its genuine integer Seifert-surface grading. In [Li–Ye II, Lemma 2.4, physical p.10](https://arxiv.org/pdf/2209.11018#page=10), specialize the knot parameters to \((p,q)=(1,0)\), separately from the surgery slope notation. Substituting the bottom and top half-lattice grades into the two actual graded meridional triangles gives exactly the cyclic exact triangles
\[
   B_{N-1,i-1}\longrightarrow B_{N,i}\longrightarrow C_i
                     \longrightarrow B_{N-1,i-1},
\qquad
   T_{N-1,i+1}\longrightarrow T_{N,i}\longrightarrow C_i
                     \longrightarrow T_{N-1,i+1}.
\]
For the bottom triangle the maps are the negative bypass maps with increasing slope index; explicitly the target grade is \(i-(N-1)/2\) and the source grade \(i-N/2=(i-1)-(N-2)/2\). The meridional grade is \(i\) by the shift \(+(N-1)/2\). For the top triangle use the positive bypass maps, the opposite shifts, and source grade \(i+N/2=(i+1)+(N-2)/2\). These are the actual two unrolled exact couples exhibited in [Li–Ye II, §2.3, physical pp.13–14, equation (2.1)](https://arxiv.org/pdf/2209.11018#page=13) and [Li–Ye I, §3.4, equations (3.8)–(3.10) and Theorem 3.20, physical pp.22–23](https://arxiv.org/pdf/2107.11005#page=22). In the first, the spectral sequence differential on page \(r\) decreases the meridional grading by \(r\); in the second, it increases it by \(r\).

At \(i=g\) in the bottom exact couple the actual outgoing connecting map from \(C_g\) to \(B_{N-1,g-1}\) is zero by §1. Each outgoing higher-page differential on this class is zero as well: the unrolled-couple differential is obtained by lifting its connecting image along the iterated exact-couple maps and then applying the next map, as in [Li–Ye I, Proposition 2.3, physical p.11](https://arxiv.org/pdf/2107.11005#page=11). A zero connecting image admits the zero lift. There are no incoming differentials to grade \(g\), since the support lies in \([-g,g]\) and each differential in this sequence strictly decreases the grade. Choosing \(N\) larger than all the finitely many required shifts is allowed by the actual stability and independence of the exact couples. Thus the one-dimensional \(C_g\) survives to \(E_{\infty,-}\). Its total dimension is one by Theorem 3.20 and the actual ambient rank. All other limiting grade components vanish. The mirror statement in the *same* actual ambient and sign convention uses the actual top couple at \(i=-g\), whose connecting target \(T_{N-1,1-g}\) vanishes. Its one-dimensional class survives, no higher differential can enter from a smaller grade, and \(E_{\infty,+}\) is supported solely at grade \(-g\).

This is a statement about the actual filtered complexes, not just the size of an unfiltered limiting vector space. Li–Ye II §2.3 and Definition 2.15 use the particular \(d_-,d_+\) obtained from these very sequences by [Li–Ye I, Construction 2.5, physical p.12](https://arxiv.org/pdf/2107.11005#page=12), which recovers the filtered spectral sequence on the same graded chain space. For \(d_-\) take the increasing filtration \(C_{\le s}\); for \(d_+\) take the opposite filtration \(C_{\ge s}\) (equivalently apply Construction 2.5 with the grading reversed in the decreasing case). On the corresponding one-dimensional homologies the filtrations are the images of the subcomplex homologies. Because the sole nonzero associated graded group of the first is at \(g\), the map \(H(C_{\le s},d_-)\to H(C,d_-)\) is zero for \(s\le g-1\). One may also see this directly from the construction's homogeneous decomposition of boundaries and cycles on the first page: its final surviving line is in grade \(g\), all lower filtration images are zero. Likewise \(H(C_{\ge s},d_+)\to H(C,d_+)\) is zero for \(s\ge1-g\). These conclusions follow from a finite bounded filtration; no assumption about extension choices of a general spectral sequence is made.

The actual projection \(\pi_s^-\) of Li–Ye II Definition 2.15 first retains the homogeneous coordinates of grades \(\le s\) and then regards them in the full \(d_-\) complex. This first map to \(C_{\le s}\) itself is a chain map: the bent differential is \(d_-\) below \(s\), and at grade \(s\) its \(d_+\) component lies above \(s\) and is discarded; the terms above \(s\) cannot produce a \(d_+\)-term below \(s\). Its induced homology map therefore factors through \(H(C_{\le s},d_-)\). The corresponding genuine \(\pi_s^+\) factors through \(H(C_{\ge s},d_+)\) by the reversed argument. The preceding filtration vanishing thus proves both actual projection maps to be zero on each of the middle grades \(1-g\le s\le g-1\). No choice of the rational target isomorphism \(\Xi\) can change these zero maps.

## 3. Exact small-slope rank and the finite reciprocal restriction

Apply [the exact actual rational rank-one graph theorem, §§1–2](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md). For \(u\ge va\) its exact rank is \(vS+(u-va)\). For \(0<u<va\) the genuine gap graph has \(va-u\) vertices, and all of its middle relations vanish by §2. Each vertex is therefore isolated and unanchored, so \(c_{u,v}=va-u\) and its exact rank is
\[
                 u+v(S-a)+2(va-u)=vS+(va-u).
\]
Combining gives the asserted fixed-sign formula. There is no inference that the opposite signed bent register is the same. In particular if \(S-a=2\) the exact rank is \(u+2v\) if and only if \(u\ge va\).

Now suppose a genuine finite-group reciprocal fill occurs. Choose the actual orientation giving coefficient \(-1/v\), \(v=|n|\), so the filled manifold remains an integral homology sphere. Its framed rank is at most three by the [finite-group integral rank theorem](poincare-r03-a-finite-integral-homology-sphere-group-forces-framed-instanton-rank-at-most-three-without-sphere-recognition.md). The unconditional rational lower bound \(1+v(S-a)\) forces \(S-a\le2\). If its genuine genus were \(g\ge2\), we have \(a=2g-1\ge3\), hence \(va>1\). The exact formula just proved would give rank \(vS+va-1\ge2va-1\ge5\), a contradiction. Thus the actual genus is one, with no hypothesis of nonfibering. This does not classify the resulting fillings or recognize the actual ambient.
