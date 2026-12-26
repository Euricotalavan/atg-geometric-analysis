# An actual irreducible two-cusp local-knot twist has at most one nonzero finite-branch replacement

## 1. The real marked operation

Let \(Q\) be a closed oriented integral homology 3-sphere not homeomorphic to the known \(S^3\). Let \(K,J\subset Q\) be disjoint actual knots. Assume \(J\) bounds a smoothly embedded disk in \(Q\) (which may meet \(K\)), give \(J\) the disk longitude \(\lambda_J\), and orient a genuine meridian \(\mu_J\) so they are a basis. Assume the actual two-cusp exterior
\[
E=Q\setminus\operatorname{int}\nu(K\sqcup J)
\]
is irreducible. No hyperbolicity and no irreducibility or finiteness condition on \(Q\) itself are required.

For \(q\in\mathbb Z\), fill only the \(J\)-torus along \(\alpha_q=\mu_J+q\lambda_J\). Choose a true ball neighborhood of the disk for \(J\), with \(J\) an unknot in its interior. The local Dehn replacement is a ball, relative to the sphere boundary: its capped closed model in the known sphere is the genus-one lens gluing \(L(1,q)\cong S^3\), and its actual cap sphere bounds a ball on the other side by Schoenflies. The boundary parametrization can be extended across a ball. This identifies the filled ambient with the same \(Q\), carrying the image of the genuine knot \(K\) to a knot denoted \(K_q\), and \(E(\alpha_q)\) is its actual exterior with the \(K\)-torus unfilled. In particular
\[
H_1(E(\alpha_q);\mathbb Z)\cong\mathbb Z
\]
for every integer \(q\), by the knot-exterior homology sequence in the actual IHS. The meridional filling at \(q=0\) returns the original pair \((Q,K)\) on the \(K\) side.

## 2. Reducing slopes and the finite-branch obstruction

Let \(R=\{q\in\mathbb Z:E(\alpha_q)\text{ is reducible}\}\). If \(q,q'\in R\), then
\[
|q-q'|=\Delta(\alpha_q,\alpha_{q'})\le 1.
\]
Indeed, [Culler–Gordon–Luecke–Shalen, §2.4 and Corollary 2.4.7](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=41) apply to the actual irreducible \(E\) and its distinguished \(J\)-torus. The section's setup [printed p.274 / PDF p.39](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=39) does not require it to be the whole boundary. The alternative to distance at most one is a lens-space connected summand in one filled recipient. The lens summand given by the proof is nontrivial: the Scharlemann cycle in [the proof of Theorem 2.4.6, printed p.284 / PDF p.49](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=49) has length \(k>1\); the construction of [Lemma 2.5.2(b), printed pp.280–281](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=45) gives a punctured lens space of fundamental-group order \(k\). Thus \(C_k\) would be a nonzero direct summand of the actual first homology, which is \(\mathbb Z\). If \(E\) is hyperbolic, the same distance conclusion also follows directly from the reducing-filling theorem as stated by [Lee–Oh–Teragaito, Theorem 1.1, printed p.51 / PDF p.2](https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/1229-5.pdf#page=2), again with a distinguished torus and the other torus left untouched.

By the [actual finite cyclic knot-branch locality theorem](poincare-r03-every-genuine-finite-cyclic-knot-branch-over-an-integral-homology-sphere-is-local-over-a-simply-connected-source.md), if \(K_q\) has finite fundamental group in **any** full cyclic branched cover of degree at least two, then \(K_q\) lies in a genuine ball in the original \(Q\). The ball's boundary is an essential sphere of the actual exterior: its \(K_q\) side has the extra torus boundary and is not a ball, and its outside is not a ball since two genuine balls would make the original \(Q\) the known sphere. Thus the parameter of every such finite branch lies in \(R\). In particular:
- Without an assumption on \(K\), the possible finite-branch parameters, allowing all branch degrees at once, are contained in at most two consecutive integers.
- If the actual original \(K\) is local, then \(0\in R\) independently of its branched-cover groups. Thus every nonzero finite-branch parameter is \(+1\) or \(-1\), and at most one sign can occur. In fact, for every other input with \(|q|\ge2\) the actual twisted knot \(K_q\) is not local, and at most one of \(K_{+1},K_{-1}\) is local.

These are necessary restrictions on actual replacements, not assertions of existence of an irreducible parent, a surviving twist, a finite branch, or any recognition of an arbitrary \(Q\). No linking-parity or upstairs drilling hypothesis enters.