# Every fixed essential accessory torus survives the genuine N2 sigma fill

Keep the irreducible boundary-incompressible accessory \(E\) of an actual reduced N2 failed-pants chart, the actual three slopes
\[
 \lambda,\qquad \mu=\delta\lambda+k\ell,\qquad
 \sigma=2\varepsilon\lambda+\ell,\qquad
 \delta,\varepsilon\in\{\pm1\},\quad |k|=q\ge2,
\]
and the actual integral homology sphere \(Y=E(\lambda)\). Here \((\lambda,\ell)\) is the genuine meridian–homological-longitude basis of the old core in that specific alternate. Assume \(\pi_1(E(\mu))=1\) and, as in the [actual marked sigma comparison](poincare-r03-native-N2-noninjective-pants-marked-sigma-torus-and-fibre-index.md), §§1–3, that \(E(\sigma)\) is irreducible and has noncyclic group. In particular the latter holds in the unrecognized branch after [entire-Seifert recognition](poincare-r03-native-simple-seifert-accessory-recognizes-actual-original-genus-one-fill.md), §3, and [Boyer–Zhang, Corollary 1.4, printed p.743](https://arxiv.org/pdf/math/9811182#page=7). **Every fixed genuine essential torus in \(E\) is incompressible in \(E(\sigma)\).** This does not assume \(X_0\) is a solid torus, or that the whole \(\sigma\) filling is atoroidal.

## 1. Compression of the same torus would give the marked cusp cable

Let \(T'\) be any one embedded essential torus in \(E\). It compresses in the actual \(E(\mu)\) by the Loop Theorem and triviality of that group. Suppose the **same** \(T'\) compresses in \(E(\sigma)\). Since \(\Delta(\mu,\sigma)=|\delta-2\varepsilon k|\ge3\), [Culler–Gordon–Luecke–Shalen, Theorem 2.0.1, printed p.264](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=29) gives an actual cable piece \(Q\) between \(T'\) and the true old cusp. This is the cable-space alternative for the given torus, not the existence of some other cabling torus. In particular \(E=Q\cup_{T'}L\), where the true \(T'\) injects into \(L\), since it injects in \(E\). The base of \(Q\) is an annulus with one genuine cone of order \(w\ge2\). Write \(f\) for its actual primitive regular fibre slope on the old cusp.

For \(\gamma=\mu\) or \(\sigma\), if \(\Delta(\gamma,f)\ge2\), the true \(Q(\gamma)\) extends the fibration over a disk with two genuine cones and has incompressible remaining \(T'\). In the quotient by the infinite fibre, its peripheral section is a two-syllable element of infinite order in the free product of the two cone groups, and the fibre still has infinite order in the actual bordered Seifert group. Thus \(T'\) would inject into \(Q(\gamma)\cup L\), contrary to this very torus compressing. This argument does not assume that the filled manifold lacks other tori.

If \(\gamma=f\), the actual vertical annulus over a base arc joining the outer circle to itself and cutting off the old cone caps by two true meridian disks. It forms a separating sphere cutting off a punctured lens piece with group \(C_w\): the cut cone side is the model solid torus and its real fibre has winding \(w\) there. For \(\gamma=\mu\) this contributes a nontrivial free factor, impossible. For \(\gamma=\sigma\), actual irreducibility would require the *other* side of that sphere to be a ball, since the \(C_w\) side is not a ball. It would force \(\pi_1(E(\sigma))=C_w\), also impossible. Hence
\[
                   \Delta(\mu,f)=\Delta(\sigma,f)=1 .
\]

## 2. Contradiction from the original lambda marking

Write \(f=u\lambda+v\ell\). The previous two equations give \(u=2\varepsilon v+a\), \(|a|=1\), and \((\delta-2\varepsilon k)v=ka+b\), \(|b|=1\). Then
\[
          |v|\le\frac{q+1}{2q-1}.
\]
Also \(v=0\) would force \(|k|=1\) from \(|\delta v-ku|=1\). Thus \(q=2,\ |v|=1\), so \(u\) is odd. Now \(|\delta v-ku|=1\) implies \(|u|=1\).

Since \(\Delta(\lambda,f)=|v|=1\), the **actual** \(Q(\lambda)\) is a solid torus \(V_0\) with old cone order \(w\); the true old \(\lambda\)-core \(K\subset V_0\) is a regular fibre of winding \(w\). In the actual integral homology sphere \(Y=V_0\cup_{T'}L\), the primitive preferred longitude \(\ell_L\) of the core of \(V_0\) has zero image in \(H_1(L;\mathbb Z)\). With the actual meridian \(m_{V_0}\), they are a basis of \(H_1(T';\mathbb Z)\), and the fibre is \(p m_{V_0}\pm w\ell_L\) with \(\gcd(p,w)=1\). In particular \(p\ne0\). The fibres on the two boundaries of \(Q\) are joined by an actual annulus over a base arc away from the cone. In \(H_1(E)\), the real meridian disk of \(V_0\) punctured on \(K\) gives \([m_{V_0}]=\pm w[\lambda]\), and the other longitude maps to zero because it already vanishes on \(L\). Therefore \(|u|=|wp|\ge2\), a contradiction.

It follows in particular that any actual essential torus located inside the other drilled component \(C\) as in the [atoroidal failed-pants criterion](poincare-r03-native-atoroidal-N2-failed-pants-recognizes-actual-original-by-two-handlebodies.md), §2, survives in the filled side \(X_0=C[j]\) and injects in the actual \(E(\sigma)\). It lies there disjoint from the actual transferred splitting torus. No assertion of nonparallelism to that latter torus, no extra tori count in a JSJ decomposition, and no recognition of \(\mu\) in this toroidal case follows from this argument.