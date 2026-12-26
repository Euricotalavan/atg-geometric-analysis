# The actual ordinary cyclic native exteriors have positive rank and Heegaard gradients

Fix either of the two already supplied actual hyperbolic native knot exteriors: a sufficiently large fixed six-turn \(E_j\), with its exact nonmonic Alexander polynomial, or a sufficiently large fixed joint-family exterior \(E_j\) with actual Alexander module zero. Keep its true meridian degree \(\phi:\pi_1(E_j)\to\mathbb Z\), and let \(E_{j,m}\) be the genuine **ordinary** cyclic exterior cover of degree \(m\). Then there is a constant \(c>0\) depending on the fixed parent such that for every \(m\ge1\)
\[
     1+cm\ \le\ \operatorname{rank}\pi_1(E_{j,m})
                 \ \le\ g(E_{j,m})\ \le\ 2m+1 .
\]
A single fixed auxiliary finite normal cover of the parent also gives actual covers of every \(E_{j,m}\) of uniformly bounded degree whose first Betti numbers grow linearly in \(m\), with the exact coefficient depending on \(\gcd(m,d)\) as below. There is no lower bound on the rank or genus of the **closed branched** caps in this statement, and no effective numerical lower coefficient is supplied.

## 1. The true degree in each parent is not fibred

These are compact connected orientable manifolds with one genuine torus boundary and already-established hyperbolic interiors. The true meridian degree is primitive. For the actual six-turn parent, [the exact Fox computation](poincare-r03-the-actual-six-turn-native-family-has-an-exact-square-alexander-polynomial-of-radius-six-at-every-nonzero-power.md) gives a nonmonic Alexander polynomial for every \(j\ne0\), so the actual degree is not fibred (the integral first homology monodromy of a true orientable fibre would give a monic polynomial). For the genuine joint zero-side parent the actual Alexander module vanishes and the actual exterior is hyperbolic, as in [the genuine all-degree branch construction](poincare-r03-every-actual-degree-and-every-reciprocal-slope-of-the-joint-native-family-has-dense-compact-image.md) and [its underlying actual zero-module comparison](poincare-r03-the-actual-joint-symmetric-alexander-zero-native-family-has-dense-compact-images-and-finite-target-hiding-at-every-branch-degree.md). A connected actual fibre for that primitive degree would be orientable and have trivial integral \(H_1\), since the infinite cyclic cover of a fibration is its fibre times \(\mathbb R\). With the actual nonempty torus boundary the fibre would be a disk, making the exterior a solid torus, contrary to hyperbolicity. Thus the degree is nonfibred here also.

Apply [DeBlois–Friedl–Vidussi, *Rank gradients of infinite cyclic covers of 3-manifolds*, Theorems 4.3–4.4, physical pp.11–12](https://arxiv.org/pdf/1212.4192#page=11) to these actual fixed torally bounded directed manifolds. The ingredient used is their true finite twisted-Alexander vanishing witness for a nonfibred primitive degree. In the hyperbolic case at hand it is the cited separability argument via Wise for the genuine embedded surface subgroups; we do not need the theorem as a hyperbolization or recognition of an unknown manifold. No virtualization of the actual native character is being assumed to give a fibration.

## 2. An exact finite-cover bookkeeping improvement on the true exterior tower

Write \(\Pi=\pi_1(E_j)\). Let \(H\) be the genuine normal kernel of one finite-group epimorphism furnished by Theorem 4.3, set \(N=[\Pi:H]\), and write \(\phi(H)=d\mathbb Z\). The corresponding connected finite cover \(\widehat E\) carries the actual primitive \(\psi=(\phi|_H)/d\). By the twisted-to-ordinary cover identification [ibid., Lemma 4.1](https://arxiv.org/pdf/1212.4192#page=11), the actual rational Laurent Alexander module of \((\widehat E,\psi)\) has positive free rank \(r\ge1\). Indeed the regular finite-group coefficient module is the chain module of the actual finite normal cover; rescaling the deck generator from the actual \(d\)-step direction changes the variable by its \(d\)-th power, preserving vanishing of the module's order.

For each \(m\), put \(\Pi_m=\ker(\phi\bmod m)\) and \(h=\gcd(d,m)\). In the true auxiliary cover, the additional cut is exactly the ordinary degree-\(m/h\) cyclic cover since \(dx\equiv0\bmod m\) if and only if \(x\equiv0\bmod m/h\). The intersection subgroup has the actual index
\[
             [\Pi_m:H\cap\Pi_m]=\frac{N(m/h)}{m}=\frac Nh .
\]
Consequently this auxiliary cover of \(E_{j,m}\) has degree at most \(N\) and first Betti number
\[
                         1+r\frac m h+O(1).
\]
To see the latter, the actual infinite cyclic cellular chain over \(\mathbb Q[t^{\pm1}]\) specializes modulo \(t^{m/h}-1\), with exact homology sequence. The free summands contribute \(r\,m/h\) to the specialized \(H_1\), and the finitely generated torsion summands contribute a nonnegative dimension bounded by a fixed sum of Laurent spans (use the principal ideal domain structure). The \(H_0\) term contributes one since it is the actual connected infinite cyclic cover and \(t\) acts trivially on its \(H_0\). In particular the quantitative lower bound is \(1+r m/h\) for **each** \(m\), not only on divisible subsequences.

The usual Schreier inequality for the actual subgroup \(H\cap\Pi_m\) gives
\[
 \frac Nh\bigl(\operatorname{rank}\Pi_m-1\bigr)
   \ \ge\ \operatorname{rank}(H\cap\Pi_m)-1
   \ \ge\ b_1(H\cap\Pi_m)-1
   \ \ge\ r\frac m h ,
\]
hence the rank lower bound with \(c=r/N>0\). This constant depends on the auxiliary witness, which is not computed here. The genuine positive level of either actual parent has genus three; the real degree surjects on it and on both banks by the earlier marked covering constructions. Its ordinary degree-\(m\) lift is therefore connected and has genus \(2m+1\) by Euler characteristic. The lifted A handlebody is genuine and the lifted native compression body retains its single actual connected negative torus (the native meridian has degree one), with its true lifted 1-handles. Thus it is a real Heegaard decomposition giving the asserted upper bound. Since the boundary consists of one torus, any Heegaard splitting has a handlebody on its other side; the true positive boundary of a compression body surjects onto its group, giving rank at most the splitting genus. This completes the ordinary exterior comparison and does not carry the lower bound across the extra branched filling relation.
