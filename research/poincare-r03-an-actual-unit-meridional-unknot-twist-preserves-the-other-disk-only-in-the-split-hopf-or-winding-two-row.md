# An actual unit-meridional unknot twist preserves the other disk only in the split, Hopf, or winding-two row

**R575 — actual arbitrary wrapping, precise preferred surgery signs.** Supply a genuine closed oriented irreducible integral homology sphere \(Q\), and two genuine disjoint knots \(B,C\) each bounding an actual embedded disk. The disk of \(C\) may have any number of actual transverse contacts with \(B\). Keep the actual meridian \(\mu_C\), zero-linking preferred longitude \(\lambda_C\), and oriented integer full-twist filling \(\mu_C+k\lambda_C\); its actual ambient manifold is again \(Q\). Let \(B_k\) denote the actual image of \(B\), and \(w=|\operatorname{lk}_Q(B,C)|\), which need not be the geometric wrapping. Then the exact possibilities for a nonzero integer \(k\) to preserve the disk-bounding condition of \(B_k\) are as follows.

* If \(w=0\), a nonzero preserving power exists exactly when the actual pair is split by a sphere bounding a genuine ball containing exactly one component. In that case every integer power preserves disk-bounding.
* If \(w=1\), a nonzero preserving power exists exactly when \(B,C\) form an actual local Hopf pair: both lie in an actual ball and the capped known sphere pair has \(C\) a genuine core of the solid torus exterior of \(B\). Then every integer power preserves disk-bounding.
* If \(w=2\), a nonzero preserving power exists exactly when the actual pair is contained in a genuine ball and, in its capped known sphere, \(C\) is a torus braid of true companion slope \(a\mu_A+2\lambda_A\), \(|a|=1\), in the actual unknot \(B\)'s solid torus exterior with core \(A\); \(\lambda_A\) is the actual zero-linking longitude in this local sphere. There is then only one nonzero preserving power, \(k=a\).
* If \(w\ge3\), no nonzero integer power preserves disk-bounding.

The statement is about the actual single-circle surgery and the actual two disk-bounding knots. It does not concern a sequence with non-disk-bounding intermediate knots, the rest of a branch link, or arbitrary prescribed surgery numerators.

## 1. The genuine local ball reduction

If \(Q\) is not the independently known \(S^3\), the [actual direct twist obstruction](poincare-r03-a-genuine-nonzero-full-twist-preserving-the-ramified-disk-over-a-nonstandard-source-forces-a-local-or-split-pair.md) supplies a genuine local ball containing both \(B,C\), or a genuine splitting sphere with one component on its ball side, whenever \(k\ne0\) and \(B_k\) bounds a disk. That theorem did not restrict the number of intersections with the disk of \(C\): its actual Scharlemann argument uses the before/after compressible boundary and the true unit meridional surgery coefficient, so it applies here unchanged. A split pair has linking zero. When \(Q\) is supplied as the known sphere, both actual knots already lie in a genuine ball (choose a small ball about a point missing both and take its complement), so we have the local ball option directly in that case.

For the local ball option use the actual sphere-cut spanning disk argument of [the genuine direct two-strand normalization test, §1](poincare-r03-the-actual-normalized-direct-two-strand-full-twist-has-a-split-class-or-one-local-torus-braid-switch.md#1-capping-the-genuine-local-pair-and-reducing-to-a-known-solid-torus), which concerns each individual disk, independently of how often the two knots intersect the other's disk. Thus both knots are ordinary unknots in the genuine capped ball, which is an independently known sphere; the true \(C\) preferred longitude agrees with its original mark because its actual disk can be chosen in this ball. A \(1/k\) surgery on this actual unknot \(C\) leaves the capped sphere a known sphere by the ordinary genus-one gluing, hence the actual replacing ball itself is again an ordinary ball. The actual \(B_k\) bounds a disk in \(Q_k\) precisely when it bounds a disk in this corresponding capped sphere: choose a disk on the correct side of the actual ball boundary by innermost circle surgeries. Its exterior in that known sphere is then a genuine solid torus (and conversely, a solid-torus exterior of \(B_k\) in the known sphere makes the knot an unknot by the actual meridian-intersection-one genus-one gluing).

We therefore work, in the local pair case, with a supplied actual ordinary solid torus \(V=S^3_{\rm loc}-\operatorname{int}\nu B\) in the capped known sphere, containing the actual unknot \(C\). We seek its ordinary **nonmeridional solid-torus filling** with genuine slope \(\mu_C+k\lambda_C\). The actual winding of \(C\) in \(V\) has absolute value \(w\), and all the meridian-longitude markings refer to this actual capped sphere.

The case \(w=0\), independently of the number of twist-disk contacts, is handled by the same actual wrapping argument of the two-strand normalization test, §2. If the actual geometrical wrapping in \(V\) were nonzero, the genuine solid-torus surgery theorem of Gabai (quoted in [Scharlemann, printed p.481, physical p.1](https://web.math.ucsb.edu/~mgscharl/papers/reducible.pdf#page=1)) makes \(C\) a genuine 0- or 1-bridge braid; with the nonzero wrapping premise such a braid has nonzero winding. Hence winding zero forces wrapping zero, so an actual meridian disk of \(V\) misses \(C\). Cutting on it places \(C\) in an actual ball separated from \(B\); isotope the resulting splitting sphere off the outside cap exactly as in that theorem, yielding the true split pair in \(Q\). Conversely in a split pair irreducibility of the supplied \(Q\) gives a splitting ball containing one knot. By innermost sphere-circle disk surgeries the actual \(C\) has a local disk in a ball missing \(B\), even if the actual splitting ball encloses \(B\) rather than \(C\). Its \(1/k\) surgery inside the disjoint ordinary ball is a genuine ball replacement fixing \(B\) outside; the disk property persists for every \(k\). This establishes the first row, without equating winding and wrapping in any unsupplied case.

## 2. Strict 1-bridge braid exceptional slopes cannot have a unit meridional coefficient

Suppose \(w>0\). The actual wrapping is nonzero since every meridian disk of \(V\) has algebraic intersection of absolute value \(w\) with \(C\). Gabai's solid-torus surgery theorem then makes the actual \(C\) either a torus braid, or a strict 1-bridge braid. For the strict braid parameters and their exact framing use [Hom–Lidman–Vafaee, *Berge–Gabai knots and L-space satellite operations*, printed p.3746/physical p.2, definition and footnote 2](https://msp.org/agt/2014/14-6/agt-v14-n6-p21-s.pdf#page=2). In their genuine solid-torus coordinates the braid word is
\[
    (\sigma_b\cdots\sigma_1)(\sigma_{w-1}\cdots\sigma_1)^t,
       \qquad 1\le b\le w-2,\quad t=t_0+qw,\quad
       1\le t_0\le w-1,\quad t\ne0.
\]
Here \(q\) is an integer twist parameter unrelated to the original ambient \(Q\). Their statement excludes \(t_0=w-1\) when \(b>0\), since that would give a link with at least two components, not the supplied knot. Consequently \(t=-1\) is excluded; \(t\) is either at least one or at most minus two. In particular \(w\ge3\) for a genuine strict-width braid. Their footnote 2 expressly retains arbitrary \(q\) so the construction works up to isotopy of the knot in the solid torus, not just an unmarked homeomorphism that destroys the preferred framing. The arbitrary signed powers of the word are essential for the following marked test.

Use their true section 2.1 framing and [Lemma 2.1, printed p.3751 / physical p.7](https://msp.org/agt/2014/14-6/agt-v14-n6-p21-s.pdf#page=7). Their actual standard embedding of \(V\) in the known sphere has its longitude \(\ell\) zero in the outside solid torus, just as the actual preferred longitude of the core of our \(V\). They use \((\mu,\Lambda)\) on the inner knot torus where the physical peripheral annulus construction gives \(\Lambda\) homologous in the exterior to \(w\ell+tm\), and the actual outer meridian \(m\) is homologous to \(w\mu\). Thus their \(\lambda=\Lambda-wt\mu\) is the ordinary zero-linking preferred longitude in the standard capped sphere. It is exactly the physical preferred slope retained at the real \(C\) here, up to simultaneous orientation choices. Their footnote 3 specifies the convention \(\mu\cdot\lambda=1\), matching our oriented meridian-longitude convention.

Lemma 2.1 says that a genuine nonmeridional filling \(d\mu+s\Lambda\), \(s>0\), yielding a solid torus in the strict 1-bridge case must have
\[
             s=1,\qquad d\in\{b,b+1\},\qquad \gcd(w,d)=1 .
\]
In their actual preferred marking this is precisely
\[
                            (tw+d)\mu+\lambda .
\]
Their Proposition 2.2 and preceding marked discussion explicitly track the additional solid-torus meridional twists by \(t\mapsto t+w\), so there is no implicit reduction of \(t\) to \(t_0\) while keeping the preferred longitude. For our given actual slope \(\mu_C+k\lambda_C\), equality as an unoriented primitive slope to one above requires \(|k|=1\) and \(|tw+d|=1\). But for all the allowed integers \(1\le d\le w-1\):
\[
 \begin{array}{ll}
  t\ge1&\Longrightarrow tw+d\ge w+1,\\
  t\le-2&\Longrightarrow tw+d\le -2w+(w-1)=-w-1.
 \end{array}
\]
These exhaust the allowed signed \(t\) for a strict braid; the excluded \(t=-1\) cannot produce the supplied connected knot, and the case \(t=0\) is not in the displayed braid parameter roster. Neither inequality allows the required unit coefficient. Thus **no strict 1-bridge braid in this actual local solid torus admits the genuine unit-meridional nonmeridional filling**. This step did not have to infer the ordinary unknot property from a genus estimate; it used the exact preferred exceptional-slope theorem.

## 3. Actual torus braid, ordinary unknot, and exact filling test

The torus-braid alternative means the actual \(C\) is isotopic in the true \(V\) to a primitive curve on the boundary of a genuine tube of its core \(A\). Choose the orientation giving positive actual longitudinal winding, so its class is
\[
                         a\mu_A+w\lambda_A ,
\]
where \(\lambda_A\) is the actual zero-linking longitude of this genuine unknotted core in the local known sphere. This marking is not a reparametrization by an arbitrary meridional twist. The primitivity condition gives \(\gcd(a,w)=1\).

For \(w=1\), such an actual boundary curve of longitudinal winding one is isotopic to the ordinary core of \(V\): use the usual meridional twisting homeomorphism of the tube, and then the actual radial isotopy of a longitude to its core; being a core does not depend on a chosen meridional framing. The original actual pair is therefore a Hopf pair in its genuine capped sphere. Its exterior inside \(V\) is \(T^2\times I\). Filling its inner boundary along any primitive slope makes a genuine solid torus (it is an actual attached solid torus with an outer boundary collar). In particular every \(\mu_C+k\lambda_C\) filling has this property, proving necessity and sufficiency of the Hopf row.

For \(w\ge2\), we additionally retain that the actual \(C\) is an ordinary unknot in this capped known sphere. The torus braid is the ordinary torus knot with coefficients \(a,w\). If \(|a|\ge2\), its actual torus-knot amalgam group surjects onto the nonabelian free product \(C_{|a|}*C_w\), obtained by killing the common regular fibre in its standard two-solid-torus annulus presentation. This contradicts the ordinary unknot group \(\mathbb Z\). The case \(a=0\) violates primitivity at \(w\ge2\). Therefore \(|a|=1\).

The genuine complement of this actual torus braid in \(V\) is a cable space over an annulus with one exceptional fibre of order \(w\). Its inner regular fibre slope is \(aw\mu_C+\lambda_C\) in the actual preferred framing of \(C\): the signed linking between the primitive torus curve and its real parallel push-off is \(aw\) by the nested-companion-torus calculation in the direct twist obstruction, §2. Hence the actual meridian \(\mu_C+k\lambda_C\) has fibre distance
\[
                               d=|1-aw k|.
\]
Since \(w\ge2\), \(a=\pm1\), and \(k\) is integral, this is nonzero for every integer \(k\). The actual Seifert cap extends the real fibration, giving a disk base with original exceptional order \(w\) and new order \(d\) (regular if \(d=1\)). If \(d>1\), killing its true regular fibre gives \(C_w*C_d\), so the filled manifold is not a solid torus; if \(d=1\), the actual fibred solid torus with only one exceptional fibre is an ordinary solid torus. Therefore the actual cap preserves the local knot disk if and only if \(d=1\). For \(k\ne0\), this is equivalent to \(aw k=2\), so necessarily \(w=2\), \(k=a\), and this exact row does give a genuine solid torus. Its local \(B_k\) spanning disk returns to the filled ball by §1. No nonzero power is possible for \(w\ge3\).

All topological recognitions took place in independently known local balls or their known-sphere caps, or used the earlier actual surgery theorem with genuine compressions. The proof makes no identification of an arbitrary irreducible homology sphere from its group, and leaves unrestricted chains of covering modifications outside its scope. \(\square\)
