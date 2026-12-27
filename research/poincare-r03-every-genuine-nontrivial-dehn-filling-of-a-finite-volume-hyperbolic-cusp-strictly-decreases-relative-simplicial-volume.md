# Every genuine nontrivial Dehn filling of a finite-volume hyperbolic cusp strictly decreases relative simplicial volume

**R619 — portable strict relative norm, including exceptional ordinary fillings.** Let \(M\) be a compact connected oriented three-manifold with torus boundary whose interior has a genuine complete finite-volume hyperbolic metric. Fill a nonempty set of its actual boundary tori along supplied primitive slopes to obtain the true compact oriented three-manifold \(N\) (possibly with some unfilled torus boundaries). Then
\[
                          \|N,\partial N\|<\|M,\partial M\|.
\]
The ordinary \(N\) itself need not be hyperbolic, irreducible, or boundary-incompressible. More generally when such an operation on an original collection of true torus boundary components of a compact oriented manifold fills a nonempty set of boundary components of one actual finite-volume hyperbolic JSJ piece, the relative simplicial volume of the whole manifold decreases strictly, provided the original decomposition tori are \(\pi_1\)-injective and all original boundary components are tori. No uniform positive size for the decrease is asserted.

## Proof using the actual cone completion and a manifold cover

First fill one actual boundary torus. Write its prescribed primitive slope as \(a\mu+b\lambda\) in any actual oriented lattice basis. The genuine generalized surgery parameter \(n(a,b)\) has the same underlying solid-torus meridian \(a\mu+b\lambda\), with cone angle \(2\pi/n\) along the actual attached core. Indeed the generalized local solid torus is \((D^2/C_n)\times S^1\), attached along the **primitive** actual boundary rim; only the new core has changed local isotropy. See Thurston's [original Notes, generalized surgery coefficients](https://library2.msri.org/nonmsri/gt3m/PDF/Thurston-gt3m.pdf#page=68), and the explicit marked formulation of his theorem in Neumann's [Thm. 17.1, printed p. 18](https://www.math.columbia.edu/department/neumann/preprints/budfinal.pdf#page=18). Keep every other actual cusp's parameter complete. For all sufficiently large integers \(n\), the true completion is an orientable finite-volume hyperbolic orbifold \(\mathcal H_n\) whose ordinary underlying topological space is the interior of this very filled manifold, and
\[
                         \operatorname{vol}(\mathcal H_n)
                              <\operatorname{vol}(\operatorname{int}M).
\]
The strict volume conclusion here concerns the orbifold cone filling, not the ordinary exceptional filling. The physical small-angle construction is also in Hodgson–Kerckhoff [Remark 5.13, printed p. 412](https://annals.math.princeton.edu/wp-content/uploads/annals-v162-n1-p06.pdf#page=46): the normalized length bound applies to \(n\) times the actual primitive slope length. Equivalently the strict sign is the Schläfli formula along the small positive-angle filling path, with nonzero core length and the complete-cusp volume limit.

The actual complete orbifold is a quotient of \(\mathbb H^3\) by its finitely generated linear lattice. By Selberg's lemma it has an actual finite-index torsion-free subgroup (take its normal core if desired). Thus it has a finite degree-\(d\) hyperbolic manifold cover with volume \(d\,\operatorname{vol}(\mathcal H_n)\). Truncate at compatible horotori of the actual unfilled cusps and their true preimages, obtaining a compact oriented torus-boundary manifold \(P\); with no unfilled cusp no truncation is needed. Composition of the true orbifold covering with passage to the underlying space gives a map of compact oriented pairs
\[
                         (P,\partial P)\longrightarrow (N,\partial N)
\]
of degree \(d\): over any ordinary regular interior point there are exactly \(d\) orientation-positive sheets. Around the actual filled core it is locally a branched cover; those singular fibres do not change the degree at an ordinary point. The compatible cusp collars ensure this is a map of pairs, not an informal map on fundamental groups.

The Gromov–Thurston relative norm/volume formula for the actual finite-volume hyperbolic manifold cover and functoriality of the ordinary real relative fundamental-class norm give
\[
 \|N,\partial N\|\ \le\ \frac{\|P,\partial P\|}{d}
     =\frac{\operatorname{vol}(\mathcal H_n)}{v_3}
     <\frac{\operatorname{vol}(\operatorname{int} M)}{v_3}
     =\|M,\partial M\|,
\]
where \(v_3\) is the regular ideal tetrahedron volume. Thus no ordinary hyperbolic metric, or manifold classification, for \(N\) is used.

If several actual cusps are filled, perform the argument for just one of them first, and add the rest afterward. Each subsequent topological solid-torus filling weakly decreases relative simplicial volume by the inequality in Bucher–Burger–Frigerio–Iozzi–Pagliantini–Pozzetti [Theorem 1.3, published p. 5](https://people.math.ethz.ch/~burger/pub/2014_Isometric_embeddings.pdf#page=5): every boundary here is amenable and the actual new solid torus has relative norm zero by its longitudinal degree-two self-cover. Thus the already obtained strict decrease persists, without any geometric claim for intermediate ordinary fills. Finally, for a decomposition of a larger manifold along the stipulated true injecting tori, the compatible case of the same theorem gives exact additivity before filling, and its unconditional amenable-boundary inequality gives the sum as an upper bound after filling and regluing the true pieces. At least one actual hyperbolic piece strictly decreases by the argument just proved; the other affected pieces weakly decrease by solid-torus gluing. This is strict on the total norm even if some of the original interfaces cease to inject after the filling. \(\square\)
