# A nonfibred knot of genus at least two over an integral instanton L-space has at least four rank defect per denominator

Let \(Y\) be an actual oriented integral homology sphere, \(\dim_{\mathbb C} I^\#(Y)=1\), and \(K\subset Y\) an actual knot with irreducible compact exterior and positive Seifert genus \(g\). If \(K\) is not fibred and \(g\ge2\), then every primitive nonzero finite preferred surgery slope \(p/q\), \(q>0\), satisfies
\[
                   \dim_{\mathbb C} I^\#(Y_{p/q}(K))\ \ge\ |p|+4q.
\]
Consequently, for any positive-genus nonfibred knot in this actual ambient class, a nonzero integer filling of rank at most \(|p|+2\) forces \(g=1\). In particular a finite-group reciprocal filling of such a knot is possible only at \(p/q=\pm1\), the genuine knot must have genus one, and its framed rank is exactly three. This is an arbitrary-ambient rank-one statement, not an application of an almost-L-space knot classification in the standard sphere.

## 1. The actual central grades and their symmetry

Use first the orientation of the [exact rational rank-one cone](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md), so the actual coefficient is \(-u/v\) with \(u,v>0\). Put \(a=2g-1\) and \(S=\sum_{-g<i<g}\dim H(A_i)\). The actual graph formula is \(u+v(S-a)+2c_{u,v}\), with \(c_{u,v}\ge0\). The actual middle terms have positive odd dimension, so \(S-a\) is a nonnegative even integer. Equality \(S=a\) makes the actual critical integer slope an instanton L-space and forces fibering, as in the [denominator defect theorem, §1](poincare-r03-every-nonzero-rational-filling-of-a-nonfibred-knot-over-an-integral-instanton-l-space-has-a-denominator-rank-defect.md). It therefore suffices to rule out \(S-a=2\) under the supplied nonfibering and \(g\ge2\).

Use the genuine sutured instanton groups \((\boldsymbol\Gamma_{r/s},i)\) and preferred framing of [Li–Ye II, §2.2 and Lemma 2.20(3), physical pp.9–10,16](https://arxiv.org/pdf/2209.11018#page=16). Write
\[
                         D_{n,i}=(\boldsymbol\Gamma_{(2n-1)/2},i).
\]
For every \(n\ge 2g+1\) and \(|i|\le g\), the actual central isomorphism is \(D_{n,i}\cong H(A_i)\): their null-homologous parameters are \((p,q)=(1,0)\), so the range of Lemma 2.20(3) is \(g-(n-1)\le i\le n-1-g\). The endpoint groups \(H(A_{\pm g})\cong\mathbb C\) follow from the genuine bent support and one-sided tail differentials (the common chain grading is supported on \([-g,g]\)). Thus their total central dimension, if \(S-a=2\), is \(S+2=2g+3\).

There is also genuine symmetry \(\dim D_{n,i}=\dim D_{n,-i}\) for these half-integral slopes, over this arbitrary ambient manifold. This is the torus-boundary suture reversal in [Li–Ye I, equation (3.6), physical p.21](https://arxiv.org/pdf/2107.11005#page=21), not the sphere-only hypothesis in Li–Ye II Lemma 2.28. For clarity the underlying marked reason works on the present actual surface: the two opposite oriented sutures have primitive slope \(2\lambda-(2n-1)\mu\), each meeting the actual longitude of the Seifert surface in the odd number \(2n-1\). The surface itself is therefore admissible without a stabilization, and the grades are integers. In the actual collar with this surface vertical on its longitude, choose the two parallel sutures at transverse coordinates \(0,1/2\). Translation along the longitude by \(1/(2(2n-1))\), up to orientation sign, exchanges the sutures and preserves the actual collared surface setwise; taper the translation to the identity in the collar. Reversing the oriented sutures also reverses the sign of the closure's oriented distinguished surface. On the ordinary instanton closure the square of the degree-character isomorphism in [Baldwin–Sivek, Lemma 2.3, physical p.12](https://ems.press/content/serial-article-files/25186#page=12) simultaneously negates the eigenvalues of all degree-two \(\mu\)-operators and leaves the point eigenvalue unchanged. It identifies the two distinguished-surface eigenspaces with opposite signs of the actual capped Seifert-surface eigenvalue. The collar identification just described then gives symmetry of the genuine suture grading; compare also the closure argument in [Ghosh–Li–Wong, Lemma 5.1 and proof of Corollary 5.3, physical pp.28–29](https://arxiv.org/pdf/1910.01758#page=28). Neither the actual collar nor the degree-character map needs the ambient to be the standard sphere.

Every central \(D_{n,i}\) is positive odd-dimensional. The total excess of two over \(2g+1\) one-dimensional terms, together with symmetry, implies
\[
                \dim D_{n,0}=3,\qquad \dim D_{n,i}=1\quad(0<|i|\le g)
\]
for all sufficiently large \(n\).

## 2. The genuine local top bypass calculation

Define, in the centred half-lattice convention of Li–Ye II,
\[
 T_{n,i}=(\boldsymbol\Gamma_n,i+(n-1)/2),\qquad
 B_{n,i}=(\boldsymbol\Gamma_n,i-(n-1)/2).
\]
The dimensions are stable with \(n\) in the range needed below by Li–Ye II Lemma 2.19(2), physical p.15. The actual vanishing range in Lemma 2.3 makes \(T_{n,g+1}=0\). The increasing graded meridional bypass triangle of Lemma 2.4 and this vanishing give
\[
 k:=\dim KHI(-Y,K,g)=\dim T_{n,g}=\dim T_{n-2,g}.
\]
Here \(k>0\): cutting the irreducible actual exterior on a genus-minimizing Seifert surface gives a taut balanced sutured manifold whose sutured instanton homology is the top graded group, nonzero by the usual taut nonvanishing theorem ([Kronheimer–Mrowka, §§7.5–7.6](https://people.math.harvard.edu/~kronheim/excision_paper.pdf#page=60)). We recall the product detection in §3.

For \(m=g\), take \(n\) sufficiently large that all \(n,n-1,n-2,n-3\) indices satisfy the above stability range. The following are cyclic exact triangles from the actual rational-suture bypass triples in [Li–Ye II, Lemma 2.8, physical p.11](https://arxiv.org/pdf/2209.11018#page=11):
\[
 D_{n,m}\longrightarrow T_{n,m}\xrightarrow{x}B_{n-1,m-1}\longrightarrow D_{n,m},
\]
\[
 D_{n-1,m-1}\xrightarrow{\alpha}B_{n-1,m-1}\xrightarrow{y}T_{n-2,m}\longrightarrow D_{n-1,m-1},
\]
\[
 D_{n-2,m}\longrightarrow T_{n-2,m}\xrightarrow{z}B_{n-3,m-1}\longrightarrow D_{n-2,m}.
\]
For example the first actual bottom grading is \(m-n/2=(m-1)-(n-2)/2\); the second top endpoint is \((m-1)+(n-1)/2=m+(n-3)/2\), so these are the same actual slots in consecutive triangles. The two successive opposing bypass compositions satisfy \(yx=0\) and \(zy=0\) by [Li–Ye I, Proposition 5.5, physical p.43](https://arxiv.org/pdf/2107.11005#page=43), which is stated for any null-homologous knot, without an L-space surgery assumption. In the half-lattice notation these are its two top and bottom compositions as displayed in Li–Ye II Lemma 8.1. Equivalently the exact same three local triangles and compositions are the diagrams (5.1) and (5.2) on physical pp.44–45 of Li–Ye I. We use those genuinely universal bypass maps, not the L-space-surgery premise of Li–Ye I Lemma 5.7. All three \(D\) groups are now one-dimensional because \(m=g\ge2\) and \(m-1>0\).

If \(\alpha=0\), the second triangle makes \(y\) injective and gives \(\dim B_{n-1,m-1}=k-1\). The first exact triangle then makes \(x\) surjective. Since \(yx=0\), the middle group is zero and \(k=1\).

If \(\alpha\ne0\), it is injective, so \(y\) is surjective and \(\dim B_{n-1,m-1}=k+1\). By actual stability the bottom group \(B_{n-3,m-1}\) also has dimension \(k+1\). The third triangle therefore makes \(z\) injective. But \(zy=0\) implies \(k=0\), contrary to taut nonvanishing. Hence the top group really has dimension one.

## 3. Genuine fibering and the rank consequence

The top knot-instanton group is the SHI of the actual exterior cut along a genus-minimizing Seifert surface \(F\); the identification is the actual graded sutured decomposition, as in Kronheimer–Mrowka §§7.5–7.6 and [Li, Theorems 6.11–6.14 (instantons), physical pp.53–54](https://arxiv.org/pdf/1901.06679#page=53). The resulting sutured manifold is taut by irreducibility and norm minimization in the rank-one relative homology class. It also has \(H_2=0\): restoration of the actual product neighborhood \(F\times I\) has intersection the two copies of \(F\), each with \(H_2=0\), so Mayer–Vietoris injects \(H_2\) of the sutured cut into \(H_2\) of the knot exterior, which is zero in an integral homology sphere. The rank-one product criterion of [Ghosh–Li, Theorem 1.2 with \(k=0\), physical p.2](https://arxiv.org/pdf/1910.10842#page=2) applies to this genuine cut. Depth zero means it is a product sutured manifold, so regluing the actual two faces gives a fibred knot exterior. There is no use of sphere-only Alexander-polynomial or quasipositivity results.

This contradicts nonfibering and excludes \(S-a=2\) for \(g\ge2\), giving \(S-a\ge4\) and the displayed rank bound. The same proof applies separately after reversing the actual ambient orientation, which reverses the preferred slope sign; it does not identify the two signed cone sums. Finally a finite-group reciprocal filling is an actual integral homology sphere, and the [finite integral homology-sphere rank bound](poincare-r03-a-finite-integral-homology-sphere-group-forces-framed-instanton-rank-at-most-three-without-sphere-recognition.md) gives rank at most three. The preceding denominator-defect theorem forces its denominator to be one, and the present stronger bound forces genus one. Its rank is then exactly three by the denominator-defect lower bound. These are restrictions on genuine actual knots and fills only; no conclusion that a genus-one residual actually occurs, or that the original ambient is a known sphere, is made.
