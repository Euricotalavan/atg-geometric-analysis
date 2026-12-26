# A genuine hyperbolic link exterior with a unique finite cap has a smooth marked affine isometry extension

**R570.** Let \(L\) be a supplied smooth link in an oriented integral homology sphere \(Q\), with actual compact exterior \(E\) whose interior is complete finite-volume hyperbolic. Suppose the one simultaneous full marked Dehn filling of \(E\) with finite fundamental group is the original meridional tuple \(\boldsymbol\mu\). Then the actual full finite isometry group of the exterior acts smoothly on that actual filled pair \((Q,L)\); this action is faithful and restricts to the actual isometries on a common truncated exterior. In true preferred peripheral coordinates an isometry from cusp \(i\) to cusp \(j\) acts on the corresponding cap by a single explicit smooth affine rule. In particular the cap-local fixed sets of any actual orientation-reversing involution are the four rows below. Nothing here supplies an involution or another nonidentity isometry.

## 1. Actual geometric truncation and forced peripheral marks

For an isometry \(a\), permute and transport the actual full filling slopes along its marked cusp maps. Any actual torus homeomorphism carrying a primitive meridian to a primitive meridian extends across the corresponding attached solid torus; hence this transported full tuple again has a recipient homeomorphic to the original \(Q\), and in particular has finite group. By uniqueness it is the original tuple. Thus every isometry preserves the true meridian slopes with the cusp permutation. It also preserves the preferred longitude slopes: for any component leave its cusp open and refill all the other components meridionally. This is the actual one-component exterior in \(Q\), and its actual peripheral \(H_1\)-kernel is precisely the preferred longitude group. The isometry induces a diffeomorphism of these single-component exteriors after choosing tube extensions, so carries that integral kernel to its actual counterpart. These two arguments distinguish the true geometric marks from an arbitrary basis of the horotorus. No simultaneous group action over the filled tori has yet been used.

The complete finite-volume hyperbolic exterior isometry group is finite. Take one small horotorus for each cusp orbit and all its translates by this group. A cusp stabilizer preserves the chosen horotorus: a cusp isometry rescales its horospherical height by a positive constant, and finite order makes this multiplier one. Taking the representatives small enough makes the resulting true horocusps pairwise disjoint. On their flat boundaries in genuine coordinates \((r,t)\in(\mathbb R/\mathbb Z)^2\), whose basis is the actual meridian and preferred longitude, an isometry taking one to another is affine,
\[
                (r,t)\longmapsto(\epsilon r+u,\ \delta t+v),
       \qquad \epsilon,\delta\in\{\pm1\},\quad u,v\in\mathbb R/\mathbb Z .
\]
Indeed a flat torus isometry lifts to a Euclidean isometry of its plane; the linear lattice map is diagonal in these two true marks by the preceding step. Coordinates can be chosen with the same boundary orientation convention on all ports. The actual maps are independent of radial coordinate in the equivariant normal collars of these horotori.

## 2. Simultaneous smooth extension over the true cap

Give each cap coordinates \((z,w)\in D^2\times S^1\) with boundary \(z=e^{2\pi ir}\), \(w=e^{2\pi it}\) in precisely the chosen true peripheral basis. Such coordinates are compatible with the actual recipient: the boundary marking matches its primitive actual disk slope, and a torus diffeomorphism carrying that slope extends over a solid torus. Explicitly factor it into its affine integral lattice representative and a torus diffeomorphism isotopic to the identity. A meridian-preserving affine representative \((r,t)\mapsto(\epsilon r+kt+u,\delta t+v)\) extends by multiplying the signed disk coordinate by \(e^{2\pi i u}w^k\); the identity-isotopic part extends via a smooth collar isotopy. Thus the union in these coordinates is the actual pair, with its original link represented by the physical cap cores.

Define \(z^{[\epsilon]}=z\) for \(\epsilon=+1\) and \(z^{[\epsilon]}=\bar z\) for \(\epsilon=-1\), including at \(z=0\). For the diagonal affine matrix of §1 give each isometry from one cap to another the extension
\[
            (z,w)\longmapsto
         (e^{2\pi iu} z^{[\epsilon]},\,e^{2\pi iv} w^\delta).
\]
The rule never inverts the disk radius. It is smooth at the core and in a product collar; it matches the actual exterior map smoothly across the common horotorus since both sides preserve the same chosen signed collar depth. Composition in both circle variables gives exactly the affine multiplication rule (the first variable's translation is \(u_a+\epsilon_a u_b\), the second is \(v_a+\delta_a v_b\)); the disk rule gives this same multiplication including at its origin. Thus the extensions act coherently on all cap orbits, not just up to boundary isotopy. They preserve the actual cores and are faithful because they are the supplied isometries on the whole common truncated exterior. Their orientation signs are the original ones, with boundary sign \(\epsilon\delta\) at each cusp. For the [late paired core-link family](poincare-r03-the-actual-late-paired-moving-core-link-has-no-finite-group-filling-except-the-original-meridional-cap.md), this hypothesis applies exactly when the supplied old cap has finite group and the actual late exterior is hyperbolic.

## 3. Actual negative involution fixed-set register

Let \(a\) be an actual orientation-reversing isometry of order two, and use its coherent extension. Two exchanged caps contain no fixed points. On any setwise invariant cap, \(\epsilon\delta=-1\), and the order-two condition separately applies in the two circle factors. Directly from the smooth rule:
\[
\begin{array}{c|c|l}
(\epsilon,\delta)&\text{forced shift and choice}&\text{actual fixed set in the cap}\\ \hline
(-,+)&v=0&\text{one annulus, containing the whole cap core}\\
(-,+)&v=1/2&\varnothing\\
(+,-)&u=0&\text{two meridian disks}\\
(+,-)&u=1/2&\text{two isolated core points with derivative }-I
\end{array}
\]
The reflection in the other variable may have an arbitrary translated axis. For example the \((+,-)\) core map always has two fixed values of \(w\); for \(u=1/2\), a fixed \(z\) must be zero and the disk derivative is \(-I\), giving the last row. The half shifts of the \(+1\) direction are independent of the chosen affine origin, and reversing that mark does not change whether the shift is zero or a half.

For completeness, the full involution on this actual integral homology sphere has either two isolated points or a single fixed 2-sphere. Its fixed set is nonempty by Lefschetz. A smooth involution is linear at fixed points in an averaged metric; orientation reversal in dimension three gives local fixed dimension zero or two. The [Smith fixed-set theorem for a mod-two homology sphere](https://doi.org/10.2307/1968950) makes the nonempty fixed set a mod-two homology sphere, so no isolated point can coexist with a two-dimensional component, and the two-dimensional alternative is a connected closed surface with \(H_1(-;\mathbb F_2)=0\), hence an actual sphere. In particular the last row or an actual isolated exterior fixed point ensures the isolated regime. A cap of either positive-dimensional row ensures the sphere regime. An invariant component in the second row is a genuine knot on which the action is free; *if* the actual full action is in the isolated regime it meets the hypotheses of both marked seam constructions. No cusp permutation or homology condition alone produces such an actual involution. \(\square\)
