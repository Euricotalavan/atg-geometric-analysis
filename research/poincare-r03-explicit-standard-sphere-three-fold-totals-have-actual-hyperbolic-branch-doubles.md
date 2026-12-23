# Explicit standard-sphere three-fold totals have actual hyperbolic branch doubles

There are explicit infinitely many genuine simple irregular three-fold knot covers \(p_m:S^3\to S^3\) for which the true double \(X_m\) of the target sphere branched over the same knot is closed hyperbolic. Thus even an already standard, simply connected total does not force its supplied branch double to be finite or graph. The hyperbolicity here is on the auxiliary marked double and uses geometric Dehn filling; the standardness of the three-sheet total comes from an actual genus-one gluing, not from any closed recognition theorem.

## 1. Preserve an actual annular cover and its unit twist

In the ordinary disk open book of the target \(S^3\), put three genuine marked points on a page. Give their based disk meridians the ordered colors \((a,b,a)\), where \(a,b\) are distinct transpositions in \(S_3\). Write \(x=\sigma_1\), \(y=\sigma_2\) for the positive consecutive half twists, using the right Hurwitz action \((u,v)\cdot\sigma_i=(v,vuv)\) on transpositions. Word letters act in time order on the colors. Put
\[
 \tau=yxy^{-1},\qquad \kappa=x^3y^3,\qquad
 \beta_m=\kappa^{3m}x^3\tau,\qquad m\ge1.
\]
Each of \(x^3,y^3\) fixes these exact colors because the Hurwitz switch cycles the three ordered distinct-color phases. The first \(y\) in \(\tau\) gives \((a,a,aba)\), so the intervening \(x\) preserves the colors and the final \(y^{-1}\) returns them. Each factor therefore lifts with the actual sheet marking at the page boundary. The permutation of \(\kappa\) is a 3-cycle and \(\kappa^{3m}\) has identity permutation. The permutation of \(x^3\) is the first adjacent transposition and that of \(\tau\) exchanges points 1 and 3, so the permutation of \(\beta_m\) is again a 3-cycle. Its true closed braid \(J_m\) is one knot.

The marked simple three-fold page is connected because \(a,b\) generate a transitive action. Its Euler characteristic is \(3-3=0\) by the three genuine simple branch points, hence it is an annulus. For either of the two original adjacent distinct-color pairs, the actual preimage of the small supporting two-point disk is a connected disk: the two local transpositions act transitively and its Euler characteristic is \(3-2=1\). Thus the boundary-marked lift of \(x^3\) or \(y^3\) is supported on that genuine disk and is isotopic rel boundary to the identity of the annulus.

For the middle \(x\) of \(\tau\) the two colors are equal. The actual support lifts to the usual two-point double annulus and a singleton disk. The lift fixing the annulus boundaries of one half twist there is exactly one Dehn twist, up to the common sign convention. For a direct small model the involution on the two-point annulus is \((\theta,t)\mapsto(-\theta,-t)\) for \(t\in[-1,1]\). The generator \((\theta,t)\mapsto(\theta+\pi(t+1),t)\) commutes with this involution and descends to a disk braid exchanging the actual two branch points. Conversely the disk two-point braid group is \(\mathbb Z\), and the boundary-pointwise lift on its double annulus is a homomorphism into \(\mathbb Z\). The displayed generator is in its image, so the image of a single half-twist generator is exactly a unit. In the full three-sheet page the two banks of this small annulus meet the two components over the complement of its small supporting disk, since the outside transposition \(aba\) pairs one of the annulus sheets with the singleton, leaving the other annulus sheet fixed. Both components meet the actual outer page boundary. Hence the small annulus has an essential core in the full page. Transport back by the lift of \(y^{-1}\) retains this exact unit annular twist.

The closed braid glues these actual page maps over the time direction. The lifted time monodromy fixes the sheets on the boundary, so on each actual binding torus it extends unbranched across the cap by the corresponding covering of the binding circle times the identity meridian disk. This constructs \(p_m\), not just a coloring of a presentation. Its page monodromy is the unit annular twist, since the other factors above are all isotopic rel page boundary to the identity. The page double gives a genuine genus-one Heegaard chart: the two real transverse co-cores of the annular book give one meridian on each side, and the unit core twist makes their capped rimming curves meet once. Equivalently the two solid tori of the annular \(k\)-twist book are marked with meridian determinant \(|k|\). For \(k=\pm1\) their true gluing is standard \(S^3\).

## 2. The actual double has a long geometric binding filling

The regular two-fold page over the same disk with its three marked points has one boundary component of degree two and Euler characteristic \(-1\), so it is a once-holed torus. The two basic half twists act upstairs as ordinary twists on a single pair of essential curves intersecting once, by the same small double-annulus construction on their adjacent two-point disks. Use a sign/basis in which the standard homology matrices are
\[
 X=\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad
 Y=\begin{pmatrix}1&0\\-1&1\end{pmatrix}.
\]
This is the ordinary lift of the braid group, fixing the actual boundary. In particular the action of \(\beta_m\) is \(K^{3m}D\), with
\[
 K=X^3Y^3=\begin{pmatrix}-8&3\\-3&1\end{pmatrix},
 \qquad
 D=X^3YXY^{-1}=\begin{pmatrix}-1&1\\-1&0\end{pmatrix}.
\]
The traces \(t_n=\operatorname{tr}(K^nD)\) satisfy \(t_0=-1,t_1=2,t_2=-13\) and \(t_{n+2}=-7t_{n+1}-t_n\) by Cayley–Hamilton. Starting at \(n=1\), the signs alternate and the absolute values strictly increase; once \(|t_{n+1}|>|t_n|\), the next absolute value is \(7|t_{n+1}|-|t_n|>6|t_{n+1}|\). Thus each true \(3m\) torus monodromy and each corresponding three-braid is pseudo-Anosov: the linear capped torus mark is hyperbolic, or equivalently its image in the four-marked-sphere modular group is hyperbolic.

Let \(c\) be the fractional Dehn twist coefficient at the real disk boundary, normalized so the positive central braid \(z=(xy)^3\) has \(c(z)=1\). In the braid group there is the exact identity
\[
               \kappa=z\,x(xy^{-1})^2x^{-1}.
\]
Indeed the displayed words have the same \(SL_2(\mathbb Z)\) matrix by direct multiplication and both have exponent sum six. The kernel of this homology representation is generated by \(z^2\): the standard presentation \(B_3=\langle u,v\mid u^2=v^3\rangle\) with \(u=xyx,v=xy\) gives the \(C_2*C_3\) presentation after modding out by \(z\); these are precisely the corresponding modular generators in \(PSL_2(\mathbb Z)\), and \(z\) maps to \(-I\) before projectivizing. Since \(z^2\) has exponent sum twelve, this proves the marked identity. Conjugation by \(xyx\) exchanges \(x,y\), so \(xy^{-1}\) is conjugate to its inverse and has \(c=0\). Homogeneity and the exact boundary-twist shift therefore give \(c(\kappa)=1\). The bounded defect of \(c\) (see [Schmalian, §4, p. 5](https://arxiv.org/pdf/2411.08966#page=5)) yields
\[
                 c(\beta_m)=3m+O(1).
\]
The double page is fully ramified at every marked point. [Ito–Kawamuro, Theorem 4.2 and Corollary 4.6, PDF pp. 10–11 and 17](https://arxiv.org/pdf/1807.04398#page=10) give the boundary coefficient of its actual lift as \(c(\beta_m)/2\), since the one boundary has degree two. This division is on the regular double, not on the irregular three-fold annulus.

The actual open book of \(X_m=\Sigma_2(J_m)\) fills the corresponding once-holed-torus mapping torus along the time meridian \(\{q\}\times S^1\) on its actual binding torus. By [Schmalian, Theorem 3, PDF pp. 11–12](https://arxiv.org/pdf/2411.08966#page=11), sufficiently large absolute boundary fractional Dehn twist coefficient for this fixed topological page makes that exact filling hyperbolic. This theorem proves its conclusion by the cusp-skew estimate and quantitative hyperbolic Dehn filling on the genuine pseudo-Anosov mapping torus. We use that geometric route rather than invoking ordinary closed geometrization to pass from irreducibility and atoroidality. It applies here for every sufficiently large \(m\). Finally the ordinary homology presentation of the page open book gives
\[
          |H_1(X_m;\mathbb Z)|=|\det(K^{3m}D-I)|=|2-t_{3m}|.
\]
Indeed filling kills the mapping-torus time class and adds no further page homology relation, leaving exactly the coinvariants of \(H_1\) of the page. These orders are unbounded, so the actual hyperbolic doubles and the supplied branch knots contain infinitely many distinct types. The existence of these controls does not imply that the graph, finite, or hyperbolic case is forced for an arbitrary prescribed Heegaard splitting.
