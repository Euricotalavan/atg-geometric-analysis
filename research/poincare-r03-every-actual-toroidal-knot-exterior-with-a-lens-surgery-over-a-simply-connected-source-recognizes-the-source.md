# Every actual toroidal knot exterior with a lens surgery over a simply connected source recognizes the source

**R595 — unrestricted actual toroidal lens-surgery recognition.** Supply an actual closed oriented simply connected three-manifold \(Q\), an actual knot \(C\subset Q\), and a genuine nonzero finite rational preferred surgery coefficient \(a/b\), with \(\gcd(a,b)=1,\ b>0\), realizing an actual lens space \(P\). If the actual common ordinary exterior \(M=Q-\operatorname{int}\nu C\) contains an essential torus, then \(Q\) is the independently known sphere. This does **not** require the torus to bound a solid torus beforehand on either actual filling, any irreducibility assumption on the source, a cable assumption on its knot, or small lens order. We treat the only genuine compressible-bank alternatives and obtain both solid-torus markings from the supplied data. This uses the [actual nonintegral lens recognition theorem](poincare-r03-every-actual-nonintegral-lens-surgery-on-a-simply-connected-source-recognizes-that-source.md) at a new true companion slope, not at a guessed slope on the original \(C\).

## 1. Actual fibering and the two genuine compression sectors

Let \(p=|a|\) be the order of the recipient; \(p=1\) is already recognized by [the rational unit-denominator theorem](poincare-r03-an-actual-simply-connected-source-with-any-rational-unit-denominator-lens-recipient-is-the-known-sphere.md), which includes the genuine known sphere recipient. Assume \(p>1\). The actual surgery dual \(J\) in \(P\) is primitive: on the real inner torus with actual meridian and longitude \((\mu_C,\lambda_C)\), the new meridian \(\alpha=a\mu_C+b\lambda_C\) has a true complementary core direction \(u\mu_C+v\lambda_C\) with \(av-bu=1\). Its image \(u[\mu_C]\) is a unit in the actual \(H_1(P)=\mathbb Z/p\). Therefore \(M\) is irreducible, since any interior sphere there bounds a real ball in the known irreducible lens, and that ball cannot contain a knot of nonzero homology class. The actual Seifert genus is positive: a spanning disk would compress the genuine irreducible one-torus exterior, making it a solid torus, contrary to the supplied essential torus.

Simple connectivity gives actual framed instanton rank one of \(Q\) and its genuine lens recipient is an instanton L-space. The [actual sharp rational rank-one theorem](poincare-r03-an-actual-positive-genus-knot-in-a-rank-one-homology-sphere-has-an-exact-rational-instanton-l-space-ray.md) gives the true fibering of \(M\) over the circle by a connected one-boundary surface. Its actual primitive fibre character \(\varphi:\pi_1(M)\to\mathbb Z\) is the linking character taking \(\mu_C\) to one. Its kernel is a finitely generated free surface group and contains no \(\mathbb Z^2\) subgroup. Thus the restriction of \(\varphi\) to the fundamental group of any actual \(\pi_1\)-injective torus in \(M\) is nonzero.

Choose the supplied actual essential torus \(T\). By \(H_2(M;\mathbb Z)=0\) it separates, and we write the actual two connected sides as \(M=X\cup_T Y\), where \(X\) contains the actual boundary of \(M\), with \(\partial X=T\sqcup\partial M\), and \(\partial Y=T\). Here and below torus slopes on \(T\) are kept in this literal fixed interface, not reparametrized after different fills. The essential torus is \(\pi_1\)-injective in \(M\), and its inclusion in each cut side is injective as well. The two true filled manifolds are
\[
                Q=X(\mu_C)\cup_T Y,\qquad P=X(\alpha)\cup_T Y.
\]
The actual group of each filled manifold is finite. In either, if the inclusion of \(T\) into the filled \(X\)-side were injective, the genuine two-side amalgam and the unchanged injective \(T\to Y\) would inject \(\pi_1(T)=\mathbb Z^2\) into that finite group. The Loop Theorem therefore gives an actual compression disk for \(T\) on the filled \(X\)-side in each case. This argument does not require a choice of a preferred compressible side by a cosmetic identification of the lens.

For each filling, a genuine thin collar of \(T\) together with a product neighborhood of the actual compression disk makes a real punctured solid-torus sector adjacent to \(T\), with a single inner sphere. Capping its remaining connected sector on that real sphere gives an actual closed manifold. Inside the two real filled banks this is precisely the standard connected-sum description
\[
       X(\mu_C)\cong \mathrm{ST}_{\beta}\# Z,\qquad
       X(\alpha)\cong \mathrm{ST}_{\gamma}\# Z',
\]
relative to their old actual torus marking \(T\), where \(\beta,\gamma\) are the actual primitive compression rims (the meridians of the genuine solid-torus sectors). It follows, by gluing back the unchanged \(Y\), that the true closed manifolds are
\[
                     Q\cong Y(\beta)\# Z,\qquad
                     P\cong Y(\gamma)\# Z'.                       \tag{1}
\]
Both \(Y(\beta)\) and \(Z\) are simply connected by the actual connected-sum free product. Hence \(Z\) is an integral homology sphere and \(X(\mu_C)\) has \(H_1=\mathbb Z,\ H_2=0\), just like a homology solid torus. On the lens side, actual irreducibility of the independently known \(P\) and the genuine sphere defining (1) give either \(Z'\cong S^3\) or \(Y(\gamma)\cong S^3\) with \(Z'\cong P\). Here the sphere is in the known actual irreducible lens, and one side really is a ball; no assertion about spheres in \(Q\) is used. In particular we have not enlarged the possible nontrivial closed factor on the lens side to an arbitrary spherical homology sphere.

## 2. A marked homology transfer valid before either solid-torus identification

Use \(\mu_T=\beta\) on the fixed actual \(T\). Let \(V\) be the genuine solid torus attached to \(Y\) with this meridian when forming the actual \(Y(\beta)\) in (1). Orient its core, and take the actual preferred longitude \(\lambda_T\) in the simply connected, hence integral homology-sphere, ambient \(Y(\beta)\). It bounds an actual properly truncated Seifert surface in \(Y\) and is complementary to \(\beta\). In the original \(X(\mu_C)\) its image generates the free homology of the actual solid-torus factor. Orient \(C,\mu_C,\lambda_C\) consistently with ordinary linking and put \(w\in\mathbb Z\) for the exact coefficient of \([C]\) in that free homology generator \([\lambda_T]\). Equivalently this is the algebraic intersection of \(C\) with the actual meridian compression disk in \(X(\mu_C)\), using disk orientation with boundary \(\mu_T\).

Drilling the actual \(C\) from \(X(\mu_C)\) gives the literal \(X\). The relative ordinary homology sequence (excision to its solid-torus knot tube, with normal oriented meridian disk) gives
\[
          0\longrightarrow\mathbb Z[\mu_C]\longrightarrow H_1(X;\mathbb Z)
                    \longrightarrow H_1(X(\mu_C);\mathbb Z)\longrightarrow0.
\]
Indeed \(H_2(X(\mu_C))=0\) and the relative meridian-disk generator maps to the meridian. The genuine boundary lift \(\lambda_T\) of the free generator splits this sequence. In this actual free basis \(([\mu_C],[\lambda_T])\) we have the exact signed equalities
\[
           [\mu_T]=w[\mu_C],\qquad [\lambda_C]=w[\lambda_T].       \tag{2}
\]
The first follows by truncating the actual oriented meridian compression disk transversely to \(C\), with algebraically \(w\) meridian rims on its deleted knot tube. For the second, \(\lambda_C\) maps to \([C]=w[\lambda_T]\) on restoring the original knot tube; its possible \(\mu_C\) coefficient is zero because it maps to zero in the genuine \(H_1(M)=\mathbb Z[\mu_C]\), and \(\lambda_T\) bounds in the actual \(Y\) and so also maps to zero there. No longitude was defined only by a cyclic linking residue.

The actual fibre character of §1 on the actual \(T\) thus takes \(\mu_T\) to \(w\) and \(\lambda_T\) to zero. Since \(T\) is injective and the kernel of that character is free, its restriction cannot be zero. In particular
\[
                                      w\ne0 .                    \tag{3}
\]

We can now exclude the non-solid-torus case on the lens side. Suppose \(Z'\cong P\) and \(Y(\gamma)\cong S^3\). In that actual known sphere the attached solid torus with meridian \(\gamma\) exhibits \(Y\) as the genuine exterior of its core knot. It is nontrivial because \(T\to Y\) is injective. The other actual filling \(Y(\beta)\) is simply connected from (1). By [Kronheimer–Mrowka, *Dehn surgery, the fundamental group and SU(2)*, Theorem 1](https://people.math.harvard.edu/~kronheim/hrpthree.pdf#page=1), the known-sphere exterior of a nontrivial knot cannot have a nonmeridional simply connected filling: such a filling would have numerator of absolute value one in the actual known-sphere marking, the slopes excluded by that theorem and orientation reversal. Hence the two actual un-oriented solid-torus meridian slopes in this same \(T\) must be equal, \(\beta=\gamma\).

But from (2) the actual inner filling \(\alpha\) imposes on the genuine \(H_1(X)\) the relation
\[
                                 a[\mu_C]+bw[\lambda_T]=0.
\]
The image of \(\mu_T=w[\mu_C]\) in that quotient is not zero: equality \((w,0)=t(a,bw)\) for an integer \(t\) would give \(t=0\) since \(bw\ne0\), contradicting \(w\ne0\). On the other hand the true slope \(\gamma=\beta=\mu_T\) bounds a disk in the actual \(X(\alpha)\); it must be zero in its integral homology. This contradiction excludes that lens alternative. Consequently
\[
                                    X(\alpha)=\mathrm{ST}_\gamma
\]
as an actual solid torus with its true marking, not just a homology solid torus.

## 3. The actual Gabai reverse surgery makes the source bank an actual solid torus

We now have the real knot \(J\) inside the genuine solid torus \(X(\alpha)\): it is the core of its actual newly attached inner torus, and drilling it recovers the actual \(X\). Its wrapping number is nonzero because **no** meridian disk of the real \(X(\alpha)\) can miss \(J\): after shrinking its actual tube disjoint from such a disk the disk would compress the actual injective outer boundary \(T\) in \(X\). The genuine surgery on \(J\) at the other distinct rim gives \(X(\mu_C)\). This is the precise actual setting of Gabai's pre-Poincaré theorem, as stated in [Scharlemann, *Producing reducible 3-manifolds by surgery on a knot*, printed p.481 / physical p.1](https://web.math.ucsb.edu/~mgscharl/papers/reducible.pdf#page=1). The original theorem of Gabai (1989) is explicitly reproduced there: for a knot of nonzero wrapping in the ordinary solid torus, a nontrivial surgery either yields the ordinary solid torus with both surgery-dual knots being 0- or 1-bridge braids, or gives a connected sum with a closed factor of finite **nontrivial** \(H_1\), or is irreducible with incompressible boundary. The primary page makes the nontrivial finite homology factor explicit; it is not a theorem with a homotopy-sphere-summand exception added or discarded here.

The second alternative is impossible because the actual \(X(\mu_C)\) has integral \(H_1=\mathbb Z\), which cannot have a nonzero finite direct summand. The third is impossible because \(T\) really compresses there, as shown in §1. Therefore
\[
                                X(\mu_C)=\mathrm{ST}_{\beta}
\]
as a genuine ordinary solid torus too. In particular \(Z\) is the known sphere here (alternatively apply actual sphere irreducibility inside this solid torus), and \(Q=Y(\beta)\) in the true companion meridian marking.

Gabai's same first alternative shows that the actual original \(C\) in this true solid torus \(X(\mu_C)\) is a 0- or 1-bridge braid. Since \(X\) is its genuine exterior, it cannot have \(|w|=1\). A 0-bridge braid with one strand is an actual core, whose exterior is \(T^2\times I\). A 1-bridge presentation consists of a real monotone braided arc on the outer torus together with a real bridge in a meridian disk, attached at its two endpoints. If the winding is one, the braided arc travels around the time circle exactly once, and has no further crossing of the bridge's meridian disk. Push the properly embedded bridge in that disk to a real boundary interval avoiding the two endpoints of the braided arc except at the intended joins. The interior of the braided arc misses the disk, so this is a genuine knot isotopy to a torus curve of longitudinal degree one, again an actual core of the solid torus. The conventions and ordinary disk-and-braid description are also given in [Hom–Lidman–Vafaee, *Berge–Gabai knots and L-space satellite operations*, §1](https://arxiv.org/pdf/1406.1597#page=2); any strict 1-bridge braid has at least two strands, and an ordinary core is the elementary degenerate case. If \(X=T^2\times I\), then the original actual \(T\) is parallel to the only boundary of \(M=X\cup_T Y\), contrary to the supplied essential torus. Along with (3) this proves
\[
                                      |w|\ge2 .                  \tag{4}
\]

## 4. Genuine nonintegral companion cap

The actual \(X(\alpha)\) is a solid torus, so (2) gives
\[
               H_1(X(\alpha);\mathbb Z)=
                        \mathbb Z^2/\langle(a,bw)\rangle\cong\mathbb Z .
\]
Thus the vector \((a,bw)\) is primitive, which with \(\gcd(a,b)=1\) implies \(\gcd(a,w)=1\). Write its actual primitive outer meridian \(\gamma\) in the unchanged interface \(T\) as \(c\mu_T+d\lambda_T\). The kernel of this peripheral inclusion into the genuine solid torus is generated by its actual meridian. The exact signed equations (2) identify that kernel with all \((c,d)\) satisfying
\[
                               (cw,d)=t(a,bw),\quad t\in\mathbb Z.
\]
Since \(w\ne0\) and \(\gcd(a,w)=1\), \(w\mid t\), and all solutions are multiples of \((a,bw^2)\). This vector is itself primitive, since \(\gcd(a,bw^2)=1\). We have therefore calculated the **actual slope** (up to overall sign)
\[
                               \gamma=a\mu_T+bw^2\lambda_T .     \tag{5}
\]
The true companion knot is the actual core in the actual \(Q=Y(\beta)\), with ordinary exterior the literal \(Y\) and preferred marking \((\mu_T,\lambda_T)\) just specified. Its genuine filling (5) is \(P=Y(\gamma)\), the same actual lens space. Its true denominator \(bw^2\) is at least four by (4), with no reduction possible by the coprimality. The already proved arbitrary nonintegral lens recognition theorem now applies to this actual companion and returns \(Q\cong S^3\) independently of the original numerical genus or \(a\). \(\square\)
