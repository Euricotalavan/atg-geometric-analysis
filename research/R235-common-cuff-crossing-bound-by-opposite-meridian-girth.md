# Actual opposite-meridian girth bounds one marked common-kernel coordinate

Let \(M=A\cup_\Sigma B\) be an actual strongly irreducible genus-\(g\ge2\) Heegaard splitting with the usual two maps \(\alpha,\beta\) and common kernel \(K\ne1\). Fix a nonseparating \(A\)-meridian \(d\). Put
\[
 \mu_B(d)=\min_{\text{actual essential }B\text{-meridians }v} i(d,v),
 \qquad
 \nu_K(d)=\min_{k\in K\setminus1} i(d,k)
\]
with true geometric intersections on the same marked surface. Then
\[
              \mu_B(d)\ \le\ \nu_K(d)\ \le\ 2\mu_B(d)-2,
              \qquad \nu_K(d)\ \text{is even}.
\]
In fact \(\mu_B(d)=\min_{\beta(k)=1,\ k\ne1}i(d,k)\). This does not identify the first common-kernel coordinate in every instance. It does give an exact useful scope check for the [four-crossing endpoint-overlap certificate](R235-four-crossing-certificate-from-marked-vertex-overlap.md).

## 1. Singular-disk comparison with a true meridian

Use the relative version of the usual tower simplification as in [C. Jerdonek, *The Girth of a Heegaard Splitting*, Lemma 4.2, PDF pp. 20–22](https://arxiv.org/pdf/math/0506558#page=20): if a possibly singular disk in a handlebody has essential boundary on its boundary surface, it yields a true embedded essential disk with no more boundary intersections with a specified simple closed curve on that surface. This is the disk lemma from the primary dissertation, not its separate conjecture comparing two closed curves of the same handlebody class. Its tower proof places all counted intersections away from the singular boundary sites, lifts the disk, extracts an essential projected simple curve from its lifted boundary trace, and descends by resolving double curves in neighborhoods of the old self-intersections without increasing the marked count. In the present application the marked curve in that lemma is the actual \(d\).

For any essential \(\beta\)-null class, take its geometric-minimum representative against \(d\), for instance the hyperbolic geodesic (after a harmless transverse perturbation at any repeated parameter incidences on \(d\), keeping each crossing). If its image shared \(d\), it would be a power of \(d\); the latter cannot be killed by \(\beta\) in this strongly irreducible setting, since that would make \(d\) a common meridian by torsion-freeness and Dehn's lemma. Extend the representative by a null disk map in \(B\), pushing the interior into the interior of \(B\). This is exactly an essential-boundary singular disk, whose intersections with the fixed boundary mark \(d\) are its transverse boundary occurrences. The tower lemma gives a true \(B\)-meridian \(v\) with \(i(d,v)\) no greater. Thus every nontrivial \(\beta\)-null class has geometric count at least \(\mu_B(d)\), and equality for their minimum follows because a minimizing actual meridian itself is among them. This proves the common-kernel lower bound without identifying any preferred null-disk trace.

## 2. A marked terminal cuff pinch gives a sharper real upper witness

Strong irreducibility makes \(\mu_B(d)\ge2\): disjoint boundaries already give weak reduction, while one transverse intersection gives the essential common commutator boundary of their actual once-holed torus neighborhood. Choose a minimizing \(B\)-meridian \(v\) with the genuine cyclically reduced slit HNN representative \(v=W t^\epsilon h\), with \(n=\mu_B(d)>0\) stable letters and \(h\in L=\pi_1(\Sigma\setminus d)\). Choose a nontrivial element \(c\) of the actual associated cuff for the terminal \(t^\epsilon\), so \(t^\epsilon c t^{-\epsilon}=c'\in L\) is one of the genuine peripheral conjugacies. Let \(e=h^{-1} c h\in L\). It is a conjugate of a power of the actual \(A\)-meridian, hence \(\alpha(e)=1\), while \(\beta(v)=1\). The commutator \(k=[v,e]\) is in \(K\), and the genuine terminal pinch gives
\[
                   k=W c' W^{-1}e^{-1},
\]
a representative with at most \(2n-2\) cuff crossings. It is nontrivial: in a hyperbolic surface group commuting nontrivial elements lie in one cyclic group. If \(v\) commuted with \(e\), their common powers would have proportional translation lengths in the actual dual tree of \(d\), whereas \(v\) has length \(n>0\) and \(e\in L\) is elliptic of length zero. Equivalently a shared nontrivial root would force both to be elliptic. The exponent of the corresponding free generator of \(A\) is zero on \(K\) (extend \(d\) to a complete \(A\)-system), so both signs occur equally often in a geometric crossing sequence. This proves evenness and the sharpened upper bound.

In particular \(\mu_B(d)=2\) implies \(\nu_K(d)=2\), and conversely the lower bound and strong irreducibility imply \(\nu_K(d)=2\) only if \(\mu_B(d)=2\). Thus the [two-crossing Stallings test](R228-two-crossing-gate-by-finite-stallings-overlap.md) also recognizes this opposite-meridian girth slab. If \(\mu_B(d)=3\), the construction gives \(\nu_K(d)=4\) by the lower bound and evenness. In this case \(W\) in the pinch formula is a real reduced two-edge path. The nontrivial element \(\Phi(e)=(1,\beta(e))\) fixes both endpoint vertices: use the associated cuff identity and \(\beta(v)=1\), so \(\beta(W)\beta(c')\beta(W)^{-1}=\beta(e)\), with \(\alpha(e)=\alpha(c')=1\). The [four-crossing endpoint-overlap test](R235-four-crossing-certificate-from-marked-vertex-overlap.md) consequently succeeds for \(W\) when based with these endpoints. These are constructive existence statements on the stated slabs, not a claim such a meridian exists in every splitting.

## 3. High-distance floor and scope

If \(d_{\mathcal C}(d,D_B)\ge3\), every actual pair \(d,v\) fills the closed surface, since otherwise a simple essential curve disjoint from both would give distance at most two. For an explicit Euler estimate, the pair has positive geometric intersection \(n\). Its connected regular neighborhood has Euler characteristic \(-n\), from the true graph with \(n\) vertices and \(2n\) edges. All its boundary curves are inessential by the distance assumption, and each bounds a disk on the outside of that neighborhood: the connected neighborhood with essential curves cannot lie on the disk side of any of its boundaries. Its complements are therefore disks. Thus \(2-2g=-n+F\), \(F\ge1\), and \(n\ge2g-1\). The inequality above and evenness give
\[
                         \nu_K(d)\ge 2g.
\]
Consequently no actual four-crossing class, and in particular no successful four-crossing endpoint certificate, exists in this distance branch for \(g\ge3\). This strengthens the earlier high-distance floor in higher genus, but does not furnish an upper bound depending on genus alone. The two-sided estimate depends on the true opposite meridian intersection \(\mu_B(d)\). No recognition of the original closed manifold, or asymptotic metric control beyond the actual marked intersections, enters these statements.