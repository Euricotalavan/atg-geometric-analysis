# The actual local four-point threefold cover has a three-map Hurwitz register and a cross-strand pseudobranch twist obstruction

**R579 — actual full-colour two-arc ball only.** Supply the genuine simple threefold branched ball \(E\to N\) of [the local four-point ramified cap-kernel theorem](poincare-r03-the-actual-local-four-point-threefold-cover-has-a-pseudoanosov-cap-kernel-preserving-ramified-normalization.md): the base contains two trivial, mutually unlinked proper branch arcs with distinct actual transpositions, its full preimage \(E\) is one ball, and the sphere covering has four labeled branch values, four labeled ramification points \(R\), and four labeled pseudobranch points \(P\). Each label associates the genuine \(R\)-point and \(P\)-point to its common branch value. The true two ramified arcs and true two pseudobranch arcs in \(E\) connect the identical two pairs of labels, because both actual core maps have longitudinal degree one over their respective branch arcs.

We compute the genuine pure lift-and-forget homomorphisms for **both** \(R\) and \(P\) from the exact same local Hurwitz parameter surface. In addition to the ramified map of the preceding theorem, the pseudobranch map is an unbranched index-four covering of the pure four-point parameter surface. In particular:

* Any nonidentity pure downstairs mapping class with actual lift isotopic to the identity after forgetting \(P\) is pseudo-Anosov, and its actual \(P\)-only lift (forgetting \(R\)) is also pseudo-Anosov. It cannot be an ordinary nonzero power of a single pure twist on the pseudobranch four-point sphere.
* More generally suppose the actual \(R\)-only lift need not be trivial, but preserves the true ramified trivial-tangle meridian slope. If the \(P\)-only lift is a nonzero power of a twist about an essential two-and-two curve, then that curve must partition the labels into the **original** two pseudobranch arc pairs. In particular it cannot be a twist about a curve enclosing endpoints from different original pseudobranch arcs.

The second assertion rules out a specified pure cross-strand pseudobranch full twist **as an actual marked boundary mapping class** while retaining the ramified tangle in this genuine full-colour ball. It is not a claim about all physical crossing changes, equivalence modulo pseudobranch disk-set stabilizers, nonpure maps, stabilization, or arbitrary sequences of global covering modifications.

## 1. Actual pseudobranch cross-ratio and the three maps

Use exactly the actual labeled rational normal form and its genuine topological continuation from [the preceding theorem, §1](poincare-r03-the-actual-local-four-point-threefold-cover-has-a-pseudoanosov-cap-kernel-preserving-ramified-normalization.md). In source coordinates, the ramified points over the branch values \(0,1,\infty,\mu\) are respectively \(0,1,\infty,\lambda\), with
\[
 a=\frac{2-3b}{1-2b},\quad
 f_b(z)=(2b-1)\frac{z^2(z-a)}{z-b},\quad
 \lambda=\frac{b(2-3b)}{1-2b},\quad
 \mu=\frac{b(2-3b)^3}{1-2b}.
\]
Here \(U=\mathbb P^1-\{0,1/3,1/2,2/3,1,\infty\}\) is the actual connected parameter surface and \(V=\mathbb P^1-\{0,1,\infty\}\). The previously proved marked continuation identifies \(\mu_*:\pi_1(U)\hookrightarrow\pi_1(V)\) with the actual pure liftable subgroup, and \(\lambda_*\) with its actual \(R\)-only lift. These are based at the prescribed genuine map parameter, with the same path-composition conventions.

The unramified points over the same labels \(0,1,\infty,\mu\) have actual coordinates
\[
             a,\qquad s=\frac{b}{1-2b},\qquad b,\qquad t=2-3b.
\]
The first and third follow from the simple zero and simple pole of \(f_b\). For label 1, clearing its denominator gives a cubic with double root 1; comparison of the quadratic coefficient, or direct factorization, gives its third root \(s=a-2=b/(1-2b)\). For label \(\mu\), clearing the denominator gives the cubic with double root \(\lambda\); the coefficient of the quadratic term is again \(-a\), so the third root is \(t=a-2\lambda=a(1-2b)=2-3b\). Since the four actual branch values are distinct on \(U\), these four unramified points are distinct and each is separate from the ramified point above the same value.

Normalize the pseudobranch source coordinate by the genuine Möbius transformation taking its labels \(0,1,\infty\) at \(a,s,b\) to \(0,1,\infty\). The fourth point then has actual cross-ratio
\[
 \nu(b)=\frac{t-a}{t-b}\frac{s-b}{s-a}
       =\frac{b^3(2-3b)}{(1-2b)^3}.
 \tag{1}
\]
This also gives the actual \(P\)-only marked continuation, not just an algebraic point configuration. For a parameter path \(b(u)\), the genuine lifted isotopy of the preceding theorem carries each unramified point to the unique unramified point with the same moving value label. Composing this isotopy with the continuously varying normalizing Möbius transformations in (1), starting with the inverse of the initial transformation, fixes the three \(P\)-labels \(0,1,\infty\) and moves the fourth exactly along \(\nu(b(u))\). For a parameter loop the normalization returns to its original value. The identical four-point point-pushing identification used for \(R\) therefore identifies this actual pure \(P\)-only lift with \(\nu_*:\pi_1(U)\to\pi_1(V)\), at its genuine normalized pseudobranch basepoint.

The rational map \(\nu\) has degree four. Its inverse images of \(0,1,\infty\) are precisely the six deleted points, and their local positive degrees, together with those of the two previous maps, are:
\[
\begin{array}{c|c|ccc}
 b&\text{common label in }V &\deg_b\mu&\deg_b\lambda&\deg_b\nu\\\hline
 0&0&1&1&3\\
 2/3&0&3&1&1\\
 1/3&1&3&1&1\\
 1&1&1&1&3\\
 1/2&\infty&1&1&3\\
 \infty&\infty&3&1&1
\end{array}
 \tag{2}
\]
For the middle label use \(b^3(2-3b)-(1-2b)^3=-(b-1)^3(3b-1)\). The three displayed triple points of \(\nu\) exhaust its total ramification \(2\cdot4-2=6\) by Riemann-Hurwitz on the two genuine Riemann spheres. Thus \(\nu:U\to V\) is connected unbranched of degree four, and its induced map \(\nu_*\) is injective with index-four image.

There is an exact further relation. The degree-two \(\lambda\)-map has deck involution on its genuine parameter sphere
\[
 \tau(b)=\frac{2-3b}{3(1-2b)},\qquad
 \lambda\circ\tau=\lambda,\qquad \nu=\mu\circ\tau .
 \tag{3}
\]
Indeed the two \(b\)-roots at fixed \(\lambda\) have product \(\lambda/3\), giving the displayed second root, and direct substitution gives (3). The involution exchanges the two punctures over each label in (2), and preserves \(U\). It interchanges the degree-one and degree-three puncture lifts of the two unbranched four-sheet maps. The equalities of rational functions
\[
          \mu\nu=\lambda^4,\qquad
          (1-\mu)(1-\nu)=(1-\lambda)^4
 \tag{4}
\]
follow by direct multiplication; for the second, use the factorizations at label 1 of the three rational functions. Consequently for any actual parameter loop the oriented winding numbers about 0 and about 1 satisfy
\[
            [\mu_*]+[\nu_*]=4[\lambda_*]\quad
                       \text{in }H_1(V;\mathbb Z)\cong\mathbb Z^2 .
\]
This is a relation on the two abelianized loop coordinates, not an equality of nonabelian mapping-class homomorphisms. The markings are the same physical branch labels throughout.

## 2. Exact peripheral obstruction to a ramification-retaining cross-strand boundary twist

Call an actual nontrivial loop class peripheral if it is conjugate to a nonzero power of a loop around one deleted point. By the genuine unbranched finite coverings \(\mu,\nu:U\to V\), for any nonidentity parameter loop class \(g\) the following are equivalent: \(g\) is peripheral in \(U\), \(\mu_*(g)\) is peripheral in \(V\), and \(\nu_*(g)\) is peripheral in \(V\). In either direction, an actual annular puncture cover lifts a peripheral power to a peripheral power whenever that lift is closed, as in the preceding theorem. Moreover (2) shows that all three images of such a \(g\), including \(\lambda_*(g)\), are nonzero peripheral powers at the same label \(0,1\), or \(\infty\). The \(\lambda\)-degree at that puncture is one, so forgetting \(P\) cannot kill any such loop. Conjugating paths may change the actual curve within its pure mapping-class orbit but cannot change its partition of the four labels.

A pure four-point sphere group is torsion-free and every nonidentity reducible class is a nonzero power of an essential-curve twist, equivalently a conjugate peripheral class in this point-pushing identification, by the exact Farb-Margalit four-point description used in the preceding theorem. Thus if \(g\ne1\) and \(\lambda_*(g)=1\), both \(\mu_*(g)\) and \(\nu_*(g)\) are nonidentity and nonperipheral. They are both pseudo-Anosov, proving the first assertion.

For the second assertion, let \(s_R\) denote the actual true ramified rational tangle meridian slope. Its four-point separating rim partitions the labels into the actual two old ramified arc pairs. For example it is witnessed by the genuine separating disk for the two trivial ramified arcs in \(E\); in the actual full double branch of this trivial tangle, a solid torus, the slope is the true primitive meridian. A boundary homeomorphism preserving the actual ramified trivial tangle necessarily preserves this actual slope, by the genuine meridian of the lifted solid torus. We only need the weaker supplied condition that \(\lambda_*(g)\) preserves \(s_R\).

Suppose \(\nu_*(g)\) is a nonzero twist power on an essential \(P\)-curve \(c_P\). It is peripheral, so \(g\) is peripheral by the unbranched \(\nu\)-cover. Then \(\lambda_*(g)\) is also a nonzero twist power on an essential \(R\)-curve \(c_R\) with the same label partition as \(c_P\), by (2) and the preceding peripheral argument. A nonzero twist power on the four-point sphere fixes only its own essential slope, since every different essential curve intersects it and is moved by a nonzero twist; equivalently this is the parabolic slope action on the genuine twofold branch torus. As \(\lambda_*(g)\) preserves \(s_R\), one must have \(c_R=s_R\) as an unoriented slope. Its partition is therefore the original ramified arc-pair partition. This equals the original pseudobranch arc-pair partition since the genuine ramified and pseudobranch arcs both cover the same old two base arcs longitudinally. Consequently the partition of \(c_P\) is the original pair partition. In particular a \(c_P\) enclosing one endpoint from each original pseudobranch arc cannot occur under this supplied boundary-twist condition. We have not proved that \(c_P\) equals the actual pseudobranch meridian slope, only that the partition is the same.

This is a marked local obstruction with the genuine two-arc full-colour sphere cover, in contrast to the distinct actual question of a physical change of pseudobranch tangle up to all maps preserving its disk set; a boundary class preserving the ramified slope need not be trivial after forgetting \(P\). No such tangle-level equivalence, reduction of a general immersion or recognition of an arbitrary source follows. \(\square\)
