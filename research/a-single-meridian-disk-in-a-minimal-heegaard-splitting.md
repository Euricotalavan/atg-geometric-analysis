# A single meridian disk in a minimal Heegaard splitting

Let $Q$ be a closed orientable irreducible 3-manifold of Heegaard genus $G>0$ with no closed connected orientable $\pi_1$-injective surface of positive genus. In particular the surface hypothesis holds for the project's hypothetical irreducible simply connected nonstandard source. A knot is **local** if contained in an embedded ball.

**Theorem.** Let $V$ be either handlebody of a minimal Heegaard splitting of $Q$. If a knot $K$ in the interior of $V$ meets a properly embedded disk $D$ of $V$ transversely in **one point**, it is nonlocal in $Q$.

There is no condition on the rest of the knot in $V$ cut along $D$. In particular it can have complicated knotting there. One need not push $K$ onto the Heegaard surface or provide a second disk. The single geometric hit is important. The proof does not substitute a primitive free-group class for it.

**Page consequence.** In a minimal ordinary page double, take the handlebody given by any proper closed interval of pages of positive length. Let a disk be swept by a proper arc transported through this interval, with binding collars rounded. No knot in that handlebody meeting this disk just once can be made local by changing its tangles arbitrarily in balls of that handlebody disjoint from the disk. Here the changed object is still a knot and the hit is retained. The pages need not be planar for this assertion.

The application to [a change of tangle on an actual braid axis](splitting-spheres-and-a-change-of-tangle-on-the-original-axis.md) uses the page consequence with a tree on a splitting sphere. Compare the [two-sided primitive page-circle argument](atg_r843_every_actual_ball_supported_planar_page_multicurve_has_an_exact_rim_component_rank_budget_and_a_literal_sphere_product_summand_register_after_surface_framed_surgery.md) and the [marked cap budgets, §3](poincare-r03-seat4-R835-an-actual-two-sided-marked-sphere-comparison-allocates-the-source-prime-to-one-bank-and-controls-every-mixed-cap-completion.md).

## 1. Two facts about capping boundary components

For a finite collection of compact connected orientable pieces, give each closed boundary component an arbitrary handlebody cap of the matching genus, using a ball at a sphere. Say the collection has budget $b$ if the sum of Heegaard genera of the closed results is at most $b$ **for every independent choice of caps**. A single handlebody of genus $g$ has budget $g$.

The budget survives attaching a two-handle on a boundary component or cutting along a proper disk, keeping all resulting pieces. For an attachment, use the new caps and the actual two-handle tube between its two scar disks to reconstruct a permitted old cap. This is a handlebody obtained by adding a one-handle either within a single cap or between two caps. The resulting closed manifold is unchanged. For a cut, rebuild the old cap by the same one-handle prescription. The old capped piece is recovered from the new capped pieces by removing two ball neighborhoods of the matched scars and joining their sphere boundaries by a tube. This takes a connected sum of two components or adds $S^2\times S^1$ in one. Genus additivity gives the assertion. This proof allows a rim inessential on the closed boundary, with every spherical scar retained.

The second fact is that a compact connected orientable piece $C$ with some boundary of positive genus has **some** such capping with nonzero first homology over $\mathbb F_2$. Write $r>0$ for the sum of its boundary genera. The kernel of
$$
        H_1(\partial C;\mathbb F_2)\longrightarrow H_1(C;\mathbb F_2)
$$
has dimension $r$ by duality, so the target has dimension at least $r$ too. Pick a nonzero vector in the kernel. On each boundary component choose the handlebody meridian space to contain the projection of that vector. This is possible since each nonzero mod-two vector on a surface lifts to a primitive integral class represented by a nonseparating simple curve, which one can take as a meridian. The direct sum of the chosen meridian spaces has dimension $r$ but its image has dimension at most $r-1$. By Mayer–Vietoris capping quotients by this image. This proves the fact even with many boundary components.

## 2. One interface, observed before and after filling

Suppose for a contradiction that $K$ is local. Write $U$ for the opposite handlebody and $E$ for the exterior of $K$ in $Q$. The meridian has infinite order in $H_1(E;\mathbb Z)$ since $K$ lies in a ball. The disk $D$ is nonseparating by the single hit. In $V$ drilled at $K$ the punctured $D$ is an annulus from $\partial U$ to the meridian of $K$.

Give a thin product neighborhood of this annulus to $U$. In $E$ this just extends a collar over the annulus at $\partial U$. The enlarged piece $X$ is still a genus-$G$ handlebody. It meets the torus $\partial E$ in a meridional annulus $A_X$. The remaining piece $Y$ meets the torus in the complementary annulus $A_Y$. The common interface $F$ is the old Heegaard surface cut along $\partial D$, with collars, so is connected of genus $G-1$ with two meridional boundaries. In particular the boundary of $X$ is $F$ joined to $A_X$.

Now refill $K$ by its meridian. Two disks continuing $\partial F$ in the filling tube divide it into two balls, one adjoining each annulus. The piece $Y$ with its adjoining ball, written $Y^+$, is exactly $V$ cut along $D$, hence a handlebody of genus $G-1$. The other side $X^+$ is $U$ with the disk tube added as a two-handle. The common closed surface in $Q$ is $F$ capped by these two disks.

We keep two bounds at the same time:
$$
 \begin{array}{ll}
     X\text{ pieces in }E       &\text{have budget }G,\\
     Y^+\text{ pieces in }Q     &\text{have budget }G-1 .
 \end{array}                                                       \tag{1}
$$
In particular these are bounds on two different collections. We make no genus assumption on $Y$ before filling.

## 3. Compress in the exterior

As long as the interface admits a compression into an adjacent piece in $E$, perform it by transferring the actual disk tube to the opposite piece. Keep all components, including spheres. Use the corresponding transfer in $Q$ away from the two fixed filling balls. A transfer cuts one piece along a disk and attaches a two-handle to the other. Thus both bounds (1) hold for all descendants by §1, including when a rim becomes inessential after the two meridional caps are added. The ball adjoining $A_Y$ stays on its one descendant, without joining two different pieces.

Precisely one component of the interface always has boundary. Its two meridional circles cannot split between distinct components since a single meridian is not zero in first homology of $E$. In particular the side of $X$ carrying $A_X$ always has a **positive-genus closed boundary component in $E$**. It is the surface with two holes joined by that annulus.

The procedure terminates. A nonseparating compression reduces total interface genus. A separating essential compression of a closed surface creates two positive-genus surfaces. On the bounded component every separating compression cuts off a closed surface of positive genus after capping the cut. In particular if a separating cut leaves both boundary circles on a genus-zero side and the old genus on the closed side, the old bounded component has now become an annulus. Use the ordered pair of total genus and genus of the component with boundary, followed by the negative number of closed positive-genus components, in lexicographic order. The last count is bounded by the initial total genus. A compression giving one boundary to each side was already excluded.

At termination each nonspherical interface injects on fundamental groups into both incident pieces, by the loop theorem with the interface as boundary subsurface. The disk rims here are essential **on the interface** and can avoid its boundary. Sphere groups inject trivially. By van Kampen and the normal form for a graph of groups each such interface therefore injects into $E$.

## 4. Locate the source and use the remaining positive boundary

Take a sphere in the interior of $E$ bounding a ball in $Q$ containing $K$, and minimize its intersections with the terminal interface among all such spheres. There is such a sphere by locality. Any intersection circle bounds a disk on its interface component by the injection just proved, or since that component is a sphere. Taking an innermost such disk on the interface, surger the chosen sphere along it in $E$. This gives two spheres with fewer intersections after a small push.

At least one of the two still bounds a ball containing $K$. Indeed, in irreducible $Q$ distinct from the sphere each sphere has a unique ball side. If both new balls missed $K$, then for disjoint balls their union with the reverse connecting tube would give a ball missing $K$. For nested balls the reconstructed sphere lies within the larger ball after a small collar adjustment, and again bounds a ball there. The tube runs on the side between the two spheres, with no passage through either sphere. Both cases contradict the original ball choice. This proves disjointness at the minimum.

On the side of the minimizing sphere away from $K$ we have punctured $Q$. The interface component with boundary lies on the other side. No closed positive-genus interface lies in punctured $Q$, since its injection into $E$ would factor through injection into the punctured source, and capping a sphere does not change the group. Only spherical interfaces occur on this side.

Cut that punctured source along those spheres and ball-cap all scars, including the chosen sphere. Exactly one resulting closed piece is $Q$, by irreducibility and prime uniqueness. This copy is a summand of a capped terminal piece. To see the assertion for arbitrary caps, if its piece is incident to the chosen sphere, the rest attached across that sphere contributes by connected sum only. All other boundary components of its part in punctured $Q$ are already sphere ports, hence always capped by balls. The two filling balls in §2 are on the $K$ side. Thus this summand persists either in a $Y^+$ capping or in an $X$ capping, with the choice of side fixed before any handlebody caps are chosen.

The $Y^+$ budget in (1) excludes the first possibility. Hence the $X$ family always retains a $Q$ summand. By §3 one member of that family still has positive-genus boundary. To make its capping cost an additional genus, first separate out the $Q$ summand along a sphere if they occur in the same member. The remaining part after a ball cap there still has that positive boundary. Apply the second fact of §1 to this remaining part, or to the positive-boundary member itself when different. This makes a closed summand of positive genus in addition to $Q$. The resulting sum of genera is at least $G+1$, violating (1). This proves the theorem.

## 5. Consequences and scope

The page assertion follows because either closed angular interval between two distinct pages gives a handlebody in the corresponding minimal Heegaard splitting. A transported arc supplies a disk in it. A graph on the boundary can be pushed slightly inside before applying the assertion, with a transverse hit on a disk boundary becoming an ordinary interior intersection.

More generally the proof used only budget $G$ for the exterior side $U$ and budget strictly below $G$ for $V$ cut along the one-hit disk. It works with those two assumptions in place of a Heegaard splitting, for compact connected sides of a connected separating surface. The disk must have nonseparating rim for the stated initial interface and cut-bank description. The theorem makes no claim about a disk with several hits of algebraic sum one.
